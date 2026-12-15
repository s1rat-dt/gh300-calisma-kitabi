(() => {
  const B = window.BOOK;
  const $ = (s) => document.querySelector(s);
  const app = $("#app");
  const KEY = "gh300-v1";
  const S = Object.assign({ read: {}, quiz: {}, cards: {}, wrong: [], exams: [], theme: null, fs: 17 }, JSON.parse(localStorage.getItem(KEY) || "{}"));
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const qid = (q) => B.questions.indexOf(q);
  const ch = (id) => B.chapters.find((c) => c.id === id);

  // Tema & yazı boyutu
  const applyPrefs = () => {
    const dark = S.theme ? S.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.querySelector('meta[name=theme-color]').content = dark ? "#0d1117" : "#ffffff";
    document.documentElement.style.setProperty("--fs", S.fs + "px");
  };
  $("#themeBtn").onclick = () => { S.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; save(); applyPrefs(); };
  $("#fontBtn").onclick = () => { const sizes = [15, 17, 19, 21]; S.fs = sizes[(sizes.indexOf(S.fs) + 1) % sizes.length]; save(); applyPrefs(); };
  applyPrefs();

  const readPct = (c) => Math.round(((S.read[c.id] || []).length / c.sections.length) * 100);
  const bar = (p) => `<div class="bar"><i style="width:${p}%"></i></div>`;

  // ---------- Sayfalar ----------
  function home() {
    const total = B.chapters.reduce((n, c) => n + c.sections.length, 0);
    const done = B.chapters.reduce((n, c) => n + (S.read[c.id] || []).length, 0);
    app.innerHTML = `
      <h1>${esc(B.title)}</h1>
      <p class="muted">Resmi GH-300 "skills measured" başlıklarına göre hazırlandı. Geçme notu <b>700/1000</b>. Sınav İngilizce, açıklamalar Türkçe.</p>
      <div class="card"><div class="row"><b>Genel ilerleme</b><span class="badge">${done}/${total} bölüm</span></div>${bar(Math.round((done / total) * 100))}</div>
      ${S.wrong.length ? `<a class="card" href="#/review"><div class="row"><h3>🔁 Yanlışlarımı tekrar et</h3><span class="badge">${S.wrong.length} soru</span></div></a>` : ""}
      ${B.chapters.map((c, i) => {
        const best = S.quiz[c.id];
        return `<a class="card" href="#/ch/${c.id}">
          <div class="row"><h3>${c.icon} ${i + 1}. ${esc(c.title)}</h3><span class="badge">${c.weight}</span></div>
          <small>${esc(c.en)}${best != null ? ` · Quiz: %${best}` : ""}</small>${bar(readPct(c))}</a>`;
      }).join("")}
      <p class="muted" style="font-size:.8em">İçerik ${esc(B.updated)} itibarıyla günceldir. Plan, kota ve saklama süreleri değişebilir. Kesin bilgi için docs.github.com'a bak.</p>`;
  }

  function chapter(id) {
    const c = ch(id); if (!c) return home();
    const read = S.read[id] || [];
    const idx = B.chapters.indexOf(c);
    const next = B.chapters[idx + 1];
    app.innerHTML = `
      <a href="#/">← Kitap</a>
      <h1>${c.icon} ${esc(c.title)}</h1>
      <p class="muted">${esc(c.en)} · <b>${c.weight}</b></p>
      ${c.sections.map((s, i) => `
        <details data-i="${i}" class="${read.includes(i) ? "done" : ""}" ${i === 0 && !read.length ? "open" : ""}>
          <summary>${esc(s.h)}</summary>
          <div class="body">${s.body}
            <button class="btn block ${read.includes(i) ? "" : "primary"}" data-mark="${i}">${read.includes(i) ? "✓ Okundu (geri al)" : "Okudum ✓"}</button>
          </div>
        </details>`).join("")}
      <a class="btn block primary" href="#/quiz/${id}" style="text-align:center;text-decoration:none">📝 Bölüm quizi (${B.questions.filter((q) => q.d === id).length} soru)</a>
      ${next ? `<a class="btn block" href="#/ch/${next.id}" style="text-align:center;text-decoration:none">Sonraki: ${next.icon} ${esc(next.title)} →</a>` : ""}`;
    app.querySelectorAll("[data-mark]").forEach((b) => b.onclick = () => {
      const i = +b.dataset.mark; const r = new Set(S.read[id] || []);
      if (r.has(i)) r.delete(i); else r.add(i);
      S.read[id] = [...r]; save();
      const d = b.closest("details"); const wasRead = !r.has(i);
      d.classList.toggle("done", !wasRead);
      b.className = "btn block " + (wasRead ? "primary" : ""); b.textContent = wasRead ? "Okudum ✓" : "✓ Okundu (geri al)";
      if (!wasRead) { d.open = false; const n = d.nextElementSibling; if (n && n.tagName === "DETAILS") { n.open = true; n.scrollIntoView({ behavior: "smooth", block: "start" }); } }
    });
  }

  // Soru oturumu: mode = "practice" (anında geri bildirim) | "exam" (sonda sonuç)
  let session = null, timerId = null;
  function startSession(qs, mode, title, opts = {}) {
    clearInterval(timerId);
    session = { qs: qs.map((q) => ({ q, order: shuffle(q.o.map((_, i) => i)) })), i: 0, ans: [], mode, title, back: opts.back || "#/", chId: opts.chId, end: opts.minutes ? Date.now() + opts.minutes * 60000 : null };
    if (session.end) timerId = setInterval(tick, 1000);
    renderQ();
  }
  function tick() {
    const el = $("#timer"); if (!session || !session.end) return clearInterval(timerId);
    const left = Math.max(0, session.end - Date.now());
    if (el) el.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, "0")}`;
    if (!left) finish();
  }
  function renderQ() {
    const s = session, item = s.qs[s.i], q = item.q, answered = s.ans[s.i] != null && s.mode === "practice";
    app.innerHTML = `
      <div class="row"><a href="${s.back}">✕ Çık</a><span class="badge">${s.i + 1}/${s.qs.length}</span>${s.end ? `<span class="timer" id="timer"></span>` : ""}</div>
      ${bar(Math.round((s.i / s.qs.length) * 100))}
      <p class="muted" style="margin-top:10px">${esc(s.title)} · ${ch(q.d).icon} ${esc(ch(q.d).title)}</p>
      <div class="q">${esc(q.q)}</div>
      ${item.order.map((oi) => {
        let cls = "opt";
        if (answered) { if (oi === q.a) cls += " ok"; else if (oi === s.ans[s.i]) cls += " bad"; }
        else if (s.ans[s.i] === oi) cls += " sel";
        return `<button class="${cls}" data-o="${oi}">${esc(q.o[oi])}</button>`;
      }).join("")}
      ${answered ? `<div class="expl">${s.ans[s.i] === q.a ? "✅ Doğru!" : "❌ Yanlış."} ${esc(q.e)}</div>` : ""}
      <div class="row" style="margin-top:12px">
        <button class="btn" id="prev" ${s.i === 0 ? "disabled" : ""}>← Önceki</button>
        <button class="btn primary" id="next">${s.i === s.qs.length - 1 ? "Bitir" : "Sonraki →"}</button>
      </div>`;
    if (s.end) tick();
    app.querySelectorAll("[data-o]").forEach((b) => b.onclick = () => {
      if (answered) return;
      s.ans[s.i] = +b.dataset.o;
      if (s.mode === "practice") trackWrong(q, s.ans[s.i] === q.a);
      renderQ();
    });
    $("#prev").onclick = () => { s.i--; renderQ(); };
    $("#next").onclick = () => { if (s.i === s.qs.length - 1) finish(); else { s.i++; renderQ(); window.scrollTo(0, 0); } };
  }
  function trackWrong(q, ok) {
    const id = qid(q); const w = new Set(S.wrong);
    ok ? w.delete(id) : w.add(id); S.wrong = [...w]; save();
  }
  function finish() {
    clearInterval(timerId);
    const s = session; if (!s) return;
    const correct = s.qs.filter((it, i) => s.ans[i] === it.q.a).length;
    const pct = Math.round((correct / s.qs.length) * 100);
    const scaled = Math.round((correct / s.qs.length) * 1000);
    if (s.mode === "exam") {
      s.qs.forEach((it, i) => trackWrong(it.q, s.ans[i] === it.q.a));
      S.exams.push({ date: new Date().toISOString(), pct, scaled }); save();
    }
    if (s.chId) { S.quiz[s.chId] = Math.max(S.quiz[s.chId] || 0, pct); save(); }
    const byD = {};
    s.qs.forEach((it, i) => { const d = (byD[it.q.d] ||= [0, 0]); d[1]++; if (s.ans[i] === it.q.a) d[0]++; });
    const wrongs = s.qs.map((it, i) => ({ ...it, a: s.ans[i] })).filter((it) => it.a !== it.q.a);
    app.innerHTML = `
      <h1>${esc(s.title)}: Sonuç</h1>
      <div class="big">${s.mode === "exam" ? scaled + "/1000" : "%" + pct}</div>
      <p style="text-align:center">${correct}/${s.qs.length} doğru · ${s.mode === "exam" ? (scaled >= 700 ? "🎉 Geçtin (≥700)!" : "Geçme notu 700. Biraz daha çalış 💪") : pct >= 80 ? "🎉 Harika!" : "Tekrar dene 💪"}</p>
      ${Object.keys(byD).length > 1 ? Object.entries(byD).map(([d, [ok, n]]) => `<div class="card"><div class="row"><span>${ch(d).icon} ${esc(ch(d).title)}</span><b>${ok}/${n}</b></div>${bar(Math.round((ok / n) * 100))}</div>`).join("") : ""}
      ${wrongs.length ? `<h2>Yanlışlar</h2>` + wrongs.map((it) => `<div class="card"><div class="q">${esc(it.q.q)}</div>
        ${it.a != null ? `<div>❌ ${esc(it.q.o[it.a])}</div>` : `<div class="muted">— boş —</div>`}<div>✅ <b>${esc(it.q.o[it.q.a])}</b></div><div class="expl">${esc(it.q.e)}</div></div>`).join("") : ""}
      <a class="btn block primary" href="${s.back}" style="text-align:center;text-decoration:none">Devam</a>`;
    session = null; window.scrollTo(0, 0);
  }

  function quiz(id) {
    const c = ch(id); if (!c) return home();
    startSession(shuffle(B.questions.filter((q) => q.d === id)), "practice", `${c.title} quizi`, { back: `#/ch/${id}`, chId: id });
  }

  function review() {
    const qs = S.wrong.map((i) => B.questions[i]).filter(Boolean);
    if (!qs.length) { app.innerHTML = `<h1>🔁 Tekrar</h1><p>Yanlış soru kalmadı 🎉</p><a href="#/">← Kitap</a>`; return; }
    startSession(shuffle(qs), "practice", "Yanlışları tekrar", { back: "#/" });
  }

  function examIntro() {
    const last = S.exams.slice(-1)[0];
    app.innerHTML = `
      <h1>⏱️ Deneme sınavı</h1>
      <p>Gerçek sınav yaklaşık 100 dakika ve 60 civarı soru içerir. Burada domain ağırlıklarına göre dağıtılmış <b>30 soruluk, 50 dakikalık</b> bir mini sınav var. Cevaplar sınav bitince gösterilir.</p>
      ${last ? `<p class="muted">Son deneme: <b>${last.scaled}/1000</b></p>` : ""}
      <button class="btn block primary" id="go">Sınavı başlat</button>
      <button class="btn block" id="all">Tüm soru havuzu (${B.questions.length} soru, 100 dk)</button>`;
    $("#go").onclick = () => {
      const plan = { d1: 5, d2: 9, d3: 4, d4: 4, d5: 4, d6: 4 };
      const qs = Object.entries(plan).flatMap(([d, n]) => shuffle(B.questions.filter((q) => q.d === d)).slice(0, n));
      startSession(shuffle(qs), "exam", "Deneme sınavı", { back: "#/exam", minutes: 50 }); location.hash = "#/examrun";
    };
    $("#all").onclick = () => { startSession(shuffle(B.questions), "exam", "Tam deneme", { back: "#/exam", minutes: 100 }); location.hash = "#/examrun"; }
  }

  // Flashcard: Leitner kutuları (0 = yeni/bilinmiyor, 3+ = öğrenildi)
  let deck = [], di = 0;
  function cards(reset) {
    if (reset || !deck.length) {
      deck = shuffle(B.flashcards.map((_, i) => i)).sort((a, b) => (S.cards[a] || 0) - (S.cards[b] || 0));
      di = 0;
    }
    const learned = B.flashcards.filter((_, i) => (S.cards[i] || 0) >= 3).length;
    if (di >= deck.length) {
      app.innerHTML = `<h1>🃏 Tur bitti!</h1><p>${learned}/${B.flashcards.length} kart öğrenildi.</p><button class="btn block primary" id="again">Yeni tur</button>`;
      $("#again").onclick = () => cards(true); return;
    }
    const i = deck[di], c = B.flashcards[i], box = S.cards[i] || 0;
    app.innerHTML = `
      <div class="row"><b>🃏 Flashcards</b><span class="badge">${di + 1}/${deck.length} · öğrenilen ${learned}</span></div>
      <div class="flash-wrap"><div class="flash" id="fc">
        <div class="front">${esc(c.f)}</div><div class="back">${esc(c.b)}</div></div></div>
      <p class="muted" style="text-align:center;font-size:.85em">Dokun: çevir · Sağa kaydır: biliyorum · Sola kaydır: tekrar<br>Seviye: ${"●".repeat(Math.min(box, 3))}${"○".repeat(3 - Math.min(box, 3))}</p>
      <div class="row"><button class="btn" id="no" style="flex:1">🔁 Tekrar</button><button class="btn primary" id="yes" style="flex:1">✅ Biliyorum</button></div>`;
    const fc = $("#fc");
    const answer = (ok) => { S.cards[i] = ok ? box + 1 : 0; save(); if (!ok) deck.push(i); di++; cards(); };
    let x0 = null, moved = false;
    fc.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; moved = false; }, { passive: true });
    fc.addEventListener("touchmove", (e) => { const dx = e.touches[0].clientX - x0; if (Math.abs(dx) > 10) { moved = true; fc.style.transform = `translateX(${dx}px) rotate(${dx / 20}deg)` + (fc.classList.contains("flip") ? " rotateY(180deg)" : ""); } }, { passive: true });
    fc.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - x0; fc.style.transform = "";
      if (moved && Math.abs(dx) > 80) answer(dx > 0);
    });
    fc.onclick = () => { if (!moved) fc.classList.toggle("flip"); };
    $("#yes").onclick = () => answer(true);
    $("#no").onclick = () => answer(false);
  }

  function stats() {
    const learned = B.flashcards.filter((_, i) => (S.cards[i] || 0) >= 3).length;
    app.innerHTML = `
      <h1>📈 İlerleme</h1>
      ${B.chapters.map((c) => `<div class="card"><div class="row"><span>${c.icon} ${esc(c.title)}</span><span class="badge">Okuma %${readPct(c)} · Quiz ${S.quiz[c.id] != null ? "%" + S.quiz[c.id] : "—"}</span></div>${bar(readPct(c))}</div>`).join("")}
      <div class="card"><div class="row"><span>🃏 Flashcards</span><b>${learned}/${B.flashcards.length}</b></div>${bar(Math.round((learned / B.flashcards.length) * 100))}</div>
      <h2>Deneme geçmişi</h2>
      ${S.exams.length ? S.exams.slice().reverse().map((e) => `<div class="card row"><span>${new Date(e.date).toLocaleString("tr-TR")}</span><b style="color:var(--${e.scaled >= 700 ? "ok" : "bad"})">${e.scaled}</b></div>`).join("") : `<p class="muted">Henüz deneme yok.</p>`}
      <button class="btn block" id="reset" style="margin-top:24px">İlerlemeyi sıfırla</button>`;
    $("#reset").onclick = () => { if (confirm("Tüm ilerleme silinsin mi?")) { Object.assign(S, { read: {}, quiz: {}, cards: {}, wrong: [], exams: [] }); save(); stats(); } };
  }

  // ---------- Router ----------
  function route() {
    const h = location.hash.slice(1) || "/";
    const [, p, arg] = h.split("/");
    if (session && p !== "quiz" && p !== "review" && p !== "examrun") { clearInterval(timerId); session = null; }
    document.querySelectorAll(".tabs a").forEach((a) => a.classList.toggle("on", a.dataset.tab === ({ cards: "cards", exam: "exam", examrun: "exam", stats: "stats" }[p] || "home")));
    window.scrollTo(0, 0);
    if (p === "ch") chapter(arg);
    else if (p === "quiz") quiz(arg);
    else if (p === "review") review();
    else if (p === "cards") cards();
    else if (p === "exam") examIntro();
    else if (p === "examrun") session ? renderQ() : examIntro();
    else if (p === "stats") stats();
    else home();
  }
  addEventListener("hashchange", route);
  route();

  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
})();
