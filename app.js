(() => {
  const B = window.BOOK;
  const $ = (s) => document.querySelector(s);
  const app = $("#app"), dock = $("#dock");
  const KEY = "gh300-v1";
  const DAY = 864e5;
  const INTERVALS = [0, 1, 3, 7, 16, 35]; // gün; Leitner kutusu → bir sonraki tekrar
  const WEIGHT = { d1: 17.5, d2: 27.5, d3: 12.5, d4: 12.5, d5: 12.5, d6: 12.5 };
  // Practice Assessment sonucuna göre ek odak çarpanı (d5 en zayıf, sonra d6, d2)
  const FOCUS = { d5: 1.8, d6: 1.5, d2: 1.15 };

  const S = Object.assign({ read: {}, quiz: {}, cards: {}, qs: {}, stat: {}, wrong: [], exams: [], streak: { last: null, n: 0 }, theme: null, fs: 17, rate: 1 }, JSON.parse(localStorage.getItem(KEY) || "{}"));
  // v1 → v2: kart kutuları sayı olarak tutuluyordu
  for (const k in S.cards) if (typeof S.cards[k] === "number") S.cards[k] = { b: S.cards[k], due: 0 };
  const save = () => localStorage.setItem(KEY, JSON.stringify(S));

  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ch = (id) => B.chapters.find((c) => c.id === id);
  const today = () => new Date().toISOString().slice(0, 10);
  const isMulti = (q) => Array.isArray(q.a);
  const isCorrect = (q, ans) => isMulti(q) ? Array.isArray(ans) && ans.length === q.a.length && q.a.every((x) => ans.includes(x)) : ans === q.a;
  const isAnswered = (q, ans) => isMulti(q) ? Array.isArray(ans) && ans.length > 0 : ans != null;
  const bar = (p) => `<div class="bar"><i style="width:${p}%"></i></div>`;
  const readPct = (c) => Math.round(((S.read[c.id] || []).length / c.sections.length) * 100);

  // ---------- Aralıklı tekrar (spaced repetition) ----------
  const srs = (store, key, ok) => {
    const r = store[key] || { b: 0, due: 0 };
    r.b = ok ? Math.min(r.b + 1, INTERVALS.length - 1) : 0;
    r.due = Date.now() + INTERVALS[r.b] * DAY;
    store[key] = r;
  };
  const dueKeys = (store, n) => Object.keys(store).filter((k) => store[k].due <= Date.now()).sort((a, b) => store[a].due - store[b].due).slice(0, n).map(Number);
  const learnedCards = () => B.flashcards.filter((_, i) => (S.cards[i]?.b || 0) >= 3).length;

  function recordQ(q, ok) {
    const id = B.questions.indexOf(q);
    srs(S.qs, id, ok);
    const st = (S.stat[q.d] ||= [0, 0]); st[1]++; if (ok) st[0]++;
    const w = new Set(S.wrong); ok ? w.delete(id) : w.add(id); S.wrong = [...w];
    save();
  }
  function bumpStreak() {
    const t = today(); if (S.streak.last === t) return;
    const y = new Date(Date.now() - DAY).toISOString().slice(0, 10);
    S.streak = { last: t, n: S.streak.last === y ? S.streak.n + 1 : 1 }; save();
  }

  // Zayıflık skoru: sınav ağırlığı × hata oranı (hiç çözülmemiş konu %50 sayılır)
  const acc = (d) => { const s = S.stat[d]; return s && s[1] ? s[0] / s[1] : null; };
  const weakest = () => B.chapters.map((c) => ({ c, score: WEIGHT[c.id] * (FOCUS[c.id] || 1) * (1 - (acc(c.id) ?? 0.5)) })).sort((a, b) => b.score - a.score)[0].c;

  // ---------- Tema & yazı ----------
  const applyPrefs = () => {
    const dark = S.theme ? S.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.querySelector("meta[name=theme-color]").content = dark ? "#0d1117" : "#ffffff";
    document.documentElement.style.setProperty("--fs", S.fs + "px");
  };
  $("#themeBtn").onclick = () => { S.theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; save(); applyPrefs(); };
  $("#fontBtn").onclick = () => { const z = [15, 17, 19, 21]; S.fs = z[(z.indexOf(S.fs) + 1) % z.length]; save(); applyPrefs(); };
  applyPrefs();

  const setDock = (html) => { dock.innerHTML = html; document.body.classList.toggle("docked", !!html); };

  // ---------- Sesli özet (önceden üretilmiş MP3, çevrimdışı önbellekli) ----------
  const AUDIO_CACHE = "gh300-audio";
  const player = new Audio(); player.preload = "auto";
  const tts = { on: false, ch: null, url: null };
  const audioUrl = (id) => `audio/${id}.mp3?v=${(window.AUDIO_IDX || {})[id] || ""}`;
  async function audioBlob(id) {
    const url = audioUrl(id);
    try {
      const c = await caches.open(AUDIO_CACHE);
      let r = await c.match(url);
      if (!r) { r = await fetch(url); if (!r.ok) throw new Error(r.status); await c.put(url, r.clone()); }
      return await r.blob();
    } catch (e) { const r = await fetch(url); if (!r.ok) throw e; return r.blob(); }
  }
  // Eski sürümlerden kalan ses dosyalarını önbellekten temizle
  window.caches?.open(AUDIO_CACHE).then(async (c) => { const ok = new Set(B.chapters.map((x) => new URL(audioUrl(x.id), location.href).href)); for (const r of await c.keys()) if (!ok.has(r.url)) c.delete(r); }).catch(() => {});
  const fmt = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
  async function ttsStart(c) {
    if (tts.on && tts.ch === c) return player.play();
    tts.on = true; tts.ch = c; renderTTSDock();
    try {
      const blob = await audioBlob(c.id);
      if (!tts.on || tts.ch !== c) return;
      if (tts.url) URL.revokeObjectURL(tts.url);
      tts.url = URL.createObjectURL(blob);
      player.src = tts.url;
      await new Promise((r) => { player.onloadedmetadata = r; setTimeout(r, 1500); });
      const pos = (S.apos || {})[c.id] || 0;
      if (pos && pos < player.duration - 5) player.currentTime = pos;
      player.playbackRate = S.rate;
      await player.play();
      setMedia(c);
    } catch (e) { toast("Ses yüklenemedi (çevrimdışıysan önce indir)"); ttsStop(); }
  }
  function savePos() { if (tts.ch && player.src) { S.apos = S.apos || {}; S.apos[tts.ch.id] = player.ended ? 0 : player.currentTime; save(); } }
  player.onended = () => { savePos(); ttsStop(); };
  player.onplay = player.onpause = () => { savePos(); renderTTSDock(); };
  player.ontimeupdate = () => { const t = $("#ttsTime"); if (t) t.textContent = `${fmt(player.currentTime)} / ${fmt(player.duration || 0)}`; };
  const skip = (d) => { player.currentTime = Math.max(0, Math.min((player.duration || 0) - 0.5, player.currentTime + d)); };
  function setMedia(c) {
    if (!("mediaSession" in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: c.icon + " " + c.title, artist: "GH-300 sesli özet", artwork: [{ src: "icon-512.png", sizes: "512x512", type: "image/png" }] });
    navigator.mediaSession.setActionHandler("seekbackward", () => skip(-15));
    navigator.mediaSession.setActionHandler("seekforward", () => skip(15));
  }
  function ttsStop() { if (tts.on) savePos(); tts.on = false; player.pause(); renderTTSDock(); }
  function renderTTSDock() {
    if (!location.hash.startsWith("#/ch/")) return;
    const c = ch(location.hash.split("/")[2]);
    if (!tts.on) { const pos = (S.apos || {})[c.id]; return setDock(`<button class="btn" id="ttsPlay">🎧 ${pos ? "Devam et" : "Sesli özet"}</button><a class="btn primary" href="#/quiz/${c.id}">📝 Quiz</a>`); }
    setDock(`<button class="btn" id="ttsBack">⏪15</button><button class="btn" id="ttsPause">${player.paused ? "▶️" : "⏸"}<small id="ttsTime" style="display:block;font-size:.65em"></small></button><button class="btn" id="ttsRate">${S.rate}×</button><button class="btn" id="ttsFwd">15⏩</button><button class="btn" id="ttsStop">⏹</button>`);
    player.ontimeupdate();
  }
  dock.addEventListener("click", (e) => {
    const id = e.target.closest("button")?.id; if (!id || !id.startsWith("tts")) return;
    const c = ch(location.hash.split("/")[2]);
    if (id === "ttsPlay") ttsStart(c);
    if (id === "ttsStop") ttsStop();
    if (id === "ttsPause") player.paused ? player.play() : player.pause();
    if (id === "ttsRate") { const r = [1, 1.2, 1.4, 0.9]; S.rate = r[(r.indexOf(S.rate) + 1) % r.length]; player.playbackRate = S.rate; save(); renderTTSDock(); }
    if (id === "ttsBack") skip(-15);
    if (id === "ttsFwd") skip(15);
  });
  async function downloadAllAudio(btn) {
    let n = 0;
    for (const c of B.chapters) { try { await audioBlob(c.id); } catch (e) { toast("İndirme yarıda kaldı"); return; } btn.textContent = `⬇️ ${++n}/${B.chapters.length}`; }
    btn.textContent = "✅ Tüm sesler çevrimdışı hazır";
  }
  function toast(msg) { const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2800); }

  // ---------- Sayfalar ----------
  function buildDaily() {
    const cardsDue = dueKeys(S.cards, 6);
    const newCards = shuffle(B.flashcards.map((_, i) => i).filter((i) => !S.cards[i])).slice(0, Math.max(0, 6 - cardsDue.length));
    const qDue = dueKeys(S.qs, 6).map((i) => B.questions[i]);
    const w = weakest();
    let fresh = shuffle(B.questions.filter((q, i) => q.d === w.id && !S.qs[i]));
    if (fresh.length < 4) fresh = fresh.concat(shuffle(B.questions.filter((q, i) => !S.qs[i] && q.d !== w.id)));
    fresh = fresh.slice(0, Math.max(3, 8 - qDue.length));
    // Odak konulardan (d5, d6) her gün en az birer yeni soru
    for (const d of ["d5", "d6"]) if (!fresh.some((q) => q.d === d)) { const f = shuffle(B.questions.filter((q, i) => q.d === d && !S.qs[i] && !fresh.includes(q)))[0]; if (f) fresh.push(f); }
    const qs = [...qDue, ...fresh].map((q) => ({ t: "q", q }));
    const cs = [...cardsDue, ...newCards].map((i) => ({ t: "c", i }));
    // kart / soru dönüşümlü
    const out = []; while (qs.length || cs.length) { if (cs.length) out.push(cs.shift()); if (qs.length) out.push(qs.shift()); if (qs.length) out.push(qs.shift()); }
    return out;
  }

  // Zayıf konu oturumu: önce yanlışlar, sonra çözülmemişler, sonra SRS'te zayıf olanlar
  const FOCUS_PLAN = { d5: 6, d6: 5, d2: 4 };
  function buildFocus() {
    const idx = (d) => B.questions.map((q, i) => [q, i]).filter(([q]) => q.d === d);
    const rank = ([, i]) => (S.wrong.includes(i) ? 0 : !S.qs[i] ? 1 : 2) + Math.random() * 0.9;
    return shuffle(Object.entries(FOCUS_PLAN).flatMap(([d, k]) => idx(d).sort((a, b) => rank(a) - rank(b)).slice(0, k).map(([q]) => ({ q }))));
  }

  function home() {
    const total = B.chapters.reduce((n, c) => n + c.sections.length, 0);
    const done = B.chapters.reduce((n, c) => n + (S.read[c.id] || []).length, 0);
    const due = dueKeys(S.cards, 999).length + dueKeys(S.qs, 999).length;
    const w = weakest();
    const streak = S.streak.last === today() || S.streak.last === new Date(Date.now() - DAY).toISOString().slice(0, 10) ? S.streak.n : 0;
    app.innerHTML = `
      <h1>${esc(B.title)}</h1>
      <button class="hero" id="daily">
        <div class="row"><b>▶️ Bugünkü metro oturumu</b><span>${streak ? "🔥 " + streak + " gün" : ""}</span></div>
        <small>~10 dk · ${due ? due + " tekrar zamanı gelmiş öğe" : "yeni sorular"} + zayıf konundan sorular</small>
      </button>
      <button class="card" id="focus" style="width:100%;text-align:left"><div class="row"><span>🎯 <b>Zayıf konular</b> · Verimlilik, Gizlilik, Özellikler</span><span class="badge">15 soru</span></div><small class="muted">Practice Assessment sonucuna göre: önce yanlışların, sonra hiç çözmediklerin</small></button>
      <a class="card" href="#/ch/${w.id}"><div class="row"><span>🎯 Önerilen konu: <b>${w.icon} ${esc(w.title)}</b></span><span class="badge">${acc(w.id) == null ? "henüz çözülmedi" : "%" + Math.round(acc(w.id) * 100)}</span></div></a>
      ${S.wrong.length ? `<a class="card" href="#/review"><div class="row"><span>🔁 Yanlışlarımı tekrar et</span><span class="badge">${S.wrong.length} soru</span></div></a>` : ""}
      <div class="card"><div class="row"><b>Okuma ilerlemesi</b><span class="badge">${done}/${total} bölüm</span></div>${bar(Math.round((done / total) * 100))}</div>
      ${B.chapters.map((c, i) => `<a class="card" href="#/ch/${c.id}">
          <div class="row"><h3>${c.icon} ${i + 1}. ${esc(c.title)}</h3><span class="badge">${c.weight}</span></div>
          <small>${esc(c.en)}${S.quiz[c.id] != null ? ` · Quiz: %${S.quiz[c.id]}` : ""}</small>${bar(readPct(c))}</a>`).join("")}
      <p class="muted" style="font-size:.8em">Resmi GH-300 başlıklarına göre hazırlandı (${esc(B.updated)}). Geçme notu 700/1000. Plan, kota ve saklama süreleri değişebilir. Kesin bilgi için docs.github.com. Ayrıca Microsoft Learn'deki ücretsiz <b>GH-300 Practice Assessment</b>'ı da çöz.</p>`;
    $("#daily").onclick = () => { const items = buildDaily(); startSession(items, "practice", "Metro oturumu", { back: "#/", daily: true }); };
    $("#focus").onclick = () => startSession(buildFocus(), "practice", "Zayıf konular", { back: "#/" });
  }

  function chapter(id) {
    const c = ch(id); if (!c) return home();
    const read = S.read[id] || [];
    const next = B.chapters[B.chapters.indexOf(c) + 1];
    app.innerHTML = `
      <a href="#/">← Kitap</a>
      <h1>${c.icon} ${esc(c.title)}</h1>
      <p class="muted">${esc(c.en)} · <b>${c.weight}</b></p>
      ${B.narration?.[c.id] ? `<details class="sum"><summary>🎧 Sesli özet metni</summary><div class="body">${B.narration[c.id].split("\n\n").map((p) => `<p>${esc(p)}</p>`).join("")}</div></details>` : ""}
      ${c.summary ? `<details class="sum" open><summary>⚡ 1 dakikada</summary><div class="body"><ul>${c.summary.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div></details>` : ""}
      ${c.sections.map((s, i) => `
        <details data-i="${i}" class="${read.includes(i) ? "done" : ""}">
          <summary>${esc(s.h)}</summary>
          <div class="body">${s.body}
            <div class="row" style="margin-top:8px">
              <button class="btn ${read.includes(i) ? "" : "primary"}" data-mark="${i}" style="flex:1">${read.includes(i) ? "✓ Okundu (geri al)" : "Okudum ✓"}</button>
            </div>
          </div>
        </details>`).join("")}
      ${c.traps ? `<details class="trap"><summary>🪤 Sınav tuzakları</summary><div class="body"><ul>${c.traps.map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div></details>` : ""}
      ${next ? `<a class="btn block" href="#/ch/${next.id}" style="text-align:center;text-decoration:none">Sonraki: ${next.icon} ${esc(next.title)} →</a>` : ""}`;
    app.querySelectorAll("[data-mark]").forEach((b) => b.onclick = () => {
      const i = +b.dataset.mark; const r = new Set(S.read[id] || []);
      const nowRead = !r.has(i); nowRead ? r.add(i) : r.delete(i);
      S.read[id] = [...r]; save();
      const d = b.closest("details"); d.classList.toggle("done", nowRead);
      b.className = "btn " + (nowRead ? "" : "primary"); b.textContent = nowRead ? "✓ Okundu (geri al)" : "Okudum ✓";
      if (nowRead) { d.open = false; const n = d.nextElementSibling; if (n?.dataset.i) { n.open = true; n.scrollIntoView({ behavior: "smooth", block: "start" }); } }
    });
    renderTTSDock();
  }

  // ---------- Oturum motoru: soru ('q') ve kart ('c') öğeleri ----------
  // mode = "practice" (anında geri bildirim) | "exam" (sonda sonuç)
  let session = null, timerId = null;
  function startSession(items, mode, title, opts = {}) {
    clearInterval(timerId);
    items = items.map((it) => it.q ? { ...it, t: "q", order: shuffle(it.q.o.map((_, i) => i)) } : it);
    session = { items, i: 0, ans: [], checked: [], mode, title, back: opts.back || "#/", chId: opts.chId, daily: opts.daily, end: opts.minutes ? Date.now() + opts.minutes * 60000 : null };
    if (session.end) timerId = setInterval(tick, 1000);
    if (location.hash !== "#/run") location.replace("#/run"); else render();
  }
  function tick() {
    if (!session?.end) return clearInterval(timerId);
    const left = Math.max(0, session.end - Date.now()); const el = $("#timer");
    if (el) el.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, "0")}`;
    if (!left) finish();
  }
  const goNext = () => { const s = session; if (s.i === s.items.length - 1) finish(); else { s.i++; render(); window.scrollTo(0, 0); } };
  const goPrev = () => { if (session.i > 0) { session.i--; render(); } };

  function render() {
    const s = session; if (!s) return home();
    const it = s.items[s.i];
    const head = `<div class="row"><a href="${s.back}">✕ Çık</a><span class="badge">${s.i + 1}/${s.items.length}</span>${s.end ? `<span class="timer" id="timer"></span>` : ""}</div>${bar(Math.round((s.i / s.items.length) * 100))}`;
    if (it.t === "c") return renderCard(head, it);
    const q = it.q, ans = s.ans[s.i], multi = isMulti(q);
    const reveal = s.mode === "practice" && s.checked[s.i];
    app.innerHTML = `${head}
      <p class="muted" style="margin-top:10px">${esc(s.title)} · ${ch(q.d).icon} ${esc(ch(q.d).title)}</p>
      <div class="q">${esc(q.q)}</div>
      ${multi ? `<p class="muted" style="margin-top:-6px">☑️ Birden fazla seçim (${q.a.length})</p>` : ""}
      ${it.order.map((oi) => {
        const right = multi ? q.a.includes(oi) : oi === q.a;
        const picked = multi ? (ans || []).includes(oi) : ans === oi;
        let cls = "opt";
        if (reveal) { if (right) cls += " ok"; else if (picked) cls += " bad"; }
        else if (picked) cls += " sel";
        return `<button class="${cls}" data-o="${oi}">${multi ? (picked ? "☑ " : "☐ ") : ""}${esc(q.o[oi])}</button>`;
      }).join("")}
      ${reveal ? `<div class="expl">${isCorrect(q, ans) ? "✅ Doğru!" : "❌ Yanlış."} ${esc(q.e)}</div>` : ""}`;
    if (s.end) tick();
    app.querySelectorAll("[data-o]").forEach((b) => b.onclick = () => {
      if (reveal) return;
      const oi = +b.dataset.o;
      if (multi) { const set = new Set(ans || []); set.has(oi) ? set.delete(oi) : set.add(oi); s.ans[s.i] = [...set]; }
      else { s.ans[s.i] = oi; if (s.mode === "practice") return check(); }
      render();
    });
    const last = s.i === s.items.length - 1;
    const needCheck = s.mode === "practice" && multi && !reveal;
    setDock(`<button class="btn" id="dPrev" ${s.i === 0 ? "disabled" : ""}>←</button>` +
      (needCheck ? `<button class="btn primary" id="dCheck" ${isAnswered(q, ans) ? "" : "disabled"}>Kontrol et</button>`
        : `<button class="btn primary" id="dNext">${last ? "Bitir" : "Sonraki →"}</button>`));
    $("#dPrev").onclick = goPrev;
    if ($("#dCheck")) $("#dCheck").onclick = check;
    if ($("#dNext")) $("#dNext").onclick = goNext;
  }
  function check() {
    const s = session, q = s.items[s.i].q;
    s.checked[s.i] = true; recordQ(q, isCorrect(q, s.ans[s.i])); render();
  }
  function renderCard(head, it) {
    const s = session, c = B.flashcards[it.i];
    app.innerHTML = `${head}
      <p class="muted" style="margin-top:10px">${esc(s.title)} · 🃏 Kart</p>
      <div class="flash-wrap"><div class="flash" id="fc"><div class="front">${esc(c.f)}</div><div class="back">${esc(c.b)}</div></div></div>
      <p class="muted" style="text-align:center;font-size:.85em">Dokun: çevir · Sağa kaydır: biliyorum · Sola kaydır: tekrar</p>`;
    const answer = (ok) => { srs(S.cards, it.i, ok); save(); s.ans[s.i] = ok; goNext(); };
    bindCard($("#fc"), answer);
    setDock(`<button class="btn" id="no">🔁 Tekrar</button><button class="btn primary" id="yes">✅ Biliyorum</button>`);
    $("#no").onclick = () => answer(false); $("#yes").onclick = () => answer(true);
  }
  function bindCard(fc, answer) {
    let x0 = null, moved = false;
    fc.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; moved = false; }, { passive: true });
    fc.addEventListener("touchmove", (e) => { const dx = e.touches[0].clientX - x0; if (Math.abs(dx) > 10) { moved = true; fc.style.transform = `translateX(${dx}px) rotate(${dx / 20}deg)` + (fc.classList.contains("flip") ? " rotateY(180deg)" : ""); } }, { passive: true });
    fc.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - x0; fc.style.transform = ""; if (moved && Math.abs(dx) > 80) answer(dx > 0); });
    fc.onclick = () => { if (!moved) fc.classList.toggle("flip"); };
  }
  // Soru ekranında yatay kaydırma: sola = sonraki, sağa = önceki
  let sx = null, sy = null;
  app.addEventListener("touchstart", (e) => { if (e.target.closest(".flash")) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  app.addEventListener("touchend", (e) => {
    if (sx == null || !session || session.items[session.i].t !== "q") return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx)) return;
    const s = session, q = s.items[s.i].q;
    if (dx < 0) { if (s.mode === "exam" || s.checked[s.i] || (!isMulti(q) && isAnswered(q, s.ans[s.i]))) goNext(); }
    else goPrev();
  });

  function finish() {
    clearInterval(timerId);
    const s = session; if (!s) return;
    const qItems = s.items.map((it, i) => ({ ...it, a: s.ans[i] })).filter((it) => it.t === "q");
    const correct = qItems.filter((it) => isCorrect(it.q, it.a)).length;
    const n = qItems.length || 1;
    const pct = Math.round((correct / n) * 100), scaled = Math.round((correct / n) * 1000);
    if (s.mode === "exam") { qItems.forEach((it) => recordQ(it.q, isCorrect(it.q, it.a))); S.exams.push({ date: new Date().toISOString(), pct, scaled }); }
    if (s.chId) S.quiz[s.chId] = Math.max(S.quiz[s.chId] || 0, pct);
    bumpStreak(); save();
    const byD = {};
    qItems.forEach((it) => { const d = (byD[it.q.d] ||= [0, 0]); d[1]++; if (isCorrect(it.q, it.a)) d[0]++; });
    const wrongs = qItems.filter((it) => !isCorrect(it.q, it.a));
    const cardsDone = s.items.filter((it) => it.t === "c").length;
    const fmt = (q, a) => a == null || (Array.isArray(a) && !a.length) ? `<span class="muted">— boş —</span>` : [].concat(a).map((x) => esc(q.o[x])).join(" + ");
    session = null;
    app.innerHTML = `
      <h1>${esc(s.title)}: Sonuç</h1>
      <div class="big">${s.mode === "exam" ? scaled + "/1000" : "%" + pct}</div>
      <p style="text-align:center">${correct}/${qItems.length} soru doğru${cardsDone ? ` · ${cardsDone} kart` : ""}<br>${s.mode === "exam" ? (scaled >= 700 ? "🎉 Geçtin (≥700)!" : "Geçme notu 700. Biraz daha çalış 💪") : pct >= 80 ? "🎉 Harika!" : "Devam 💪"}${s.daily ? `<br>🔥 Seri: ${S.streak.n} gün` : ""}</p>
      ${Object.keys(byD).length > 1 ? Object.entries(byD).map(([d, [ok, k]]) => `<div class="card"><div class="row"><span>${ch(d).icon} ${esc(ch(d).title)}</span><b>${ok}/${k}</b></div>${bar(Math.round((ok / k) * 100))}</div>`).join("") : ""}
      ${wrongs.length ? `<h2>Yanlışlar</h2>` + wrongs.map((it) => `<div class="card"><div class="q">${esc(it.q.q)}</div><div>❌ ${fmt(it.q, it.a)}</div><div>✅ <b>${fmt(it.q, it.q.a)}</b></div><div class="expl">${esc(it.q.e)}</div></div>`).join("") : ""}`;
    setDock(`<a class="btn primary" href="${s.back}">Devam</a>`);
    window.scrollTo(0, 0);
  }

  function quiz(id) {
    const c = ch(id); if (!c) return home();
    startSession(shuffle(B.questions.filter((q) => q.d === id)).map((q) => ({ q })), "practice", `${c.title} quizi`, { back: `#/ch/${id}`, chId: id });
  }
  function review() {
    const qs = S.wrong.map((i) => B.questions[i]).filter(Boolean);
    if (!qs.length) { app.innerHTML = `<h1>🔁 Tekrar</h1><p>Yanlış soru kalmadı 🎉</p><a href="#/">← Kitap</a>`; return; }
    startSession(shuffle(qs).map((q) => ({ q })), "practice", "Yanlışları tekrar", { back: "#/" });
  }
  const weighted = (plan) => Object.entries(plan).flatMap(([d, k]) => shuffle(B.questions.filter((q) => q.d === d)).slice(0, k)).map((q) => ({ q }));
  function examIntro() {
    const last = S.exams.slice(-1)[0];
    app.innerHTML = `
      <h1>⏱️ Deneme sınavı</h1>
      <p>Sorular konu ağırlıklarına göre dağıtılır, ancak zayıf olduğun Verimlilik (d5) ve Gizlilik (d6) konularından daha fazla soru gelir. Cevaplar sınav bitince gösterilir. Soru ekranında sola kaydırarak sonraki soruya geçebilirsin.</p>
      ${last ? `<p class="muted">Son deneme: <b>${last.scaled}/1000</b></p>` : ""}
      <button class="btn block primary" id="mini">Mini deneme: 30 soru · 50 dk</button>
      <button class="btn block" id="full">Tam deneme: 60 soru · 100 dk</button>
      <p class="muted" style="font-size:.85em">Havuzda ${B.questions.length} soru var (${B.questions.filter(isMulti).length} tanesi çoklu seçimli).</p>`;
    $("#mini").onclick = () => startSession(shuffle(weighted({ d1: 4, d2: 8, d3: 3, d4: 3, d5: 7, d6: 5 })), "exam", "Mini deneme", { back: "#/exam", minutes: 50 });
    $("#full").onclick = () => startSession(shuffle(weighted({ d1: 9, d2: 16, d3: 6, d4: 6, d5: 13, d6: 10 })), "exam", "Tam deneme", { back: "#/exam", minutes: 100 });
  }
  function cards() {
    const due = dueKeys(S.cards, 999);
    const unseen = B.flashcards.map((_, i) => i).filter((i) => !S.cards[i]);
    app.innerHTML = `
      <h1>🃏 Flashcards</h1>
      <div class="card"><div class="row"><span>Öğrenilen (seviye 3+)</span><b>${learnedCards()}/${B.flashcards.length}</b></div>${bar(Math.round((learnedCards() / B.flashcards.length) * 100))}</div>
      <button class="btn block primary" id="due" ${due.length + unseen.length ? "" : "disabled"}>Tekrar zamanı gelenler + yeniler (${Math.min(due.length + unseen.length, 20)})</button>
      <button class="btn block" id="all">Tüm kartlar (${B.flashcards.length})</button>
      <p class="muted" style="font-size:.85em">"Biliyorum" dediğin kart 1, 3, 7, 16 ve 35 gün sonra tekrar gelir. "Tekrar" dediğin kart aynı gün yine gelir.</p>`;
    $("#due").onclick = () => startSession([...due, ...shuffle(unseen)].slice(0, 20).map((i) => ({ t: "c", i })), "practice", "Kartlar", { back: "#/cards" });
    $("#all").onclick = () => startSession(shuffle(B.flashcards.map((_, i) => ({ t: "c", i }))), "practice", "Tüm kartlar", { back: "#/cards" });
  }
  function stats() {
    const w = weakest();
    app.innerHTML = `
      <h1>📈 İlerleme</h1>
      <h2>Konu başarısı</h2>
      <p class="muted" style="font-size:.85em">Tüm çözdüğün sorulara göre hesaplanır. Ağırlık ve başarı birlikte değerlendirilir.</p>
      ${B.chapters.map((c) => { const a = acc(c.id), st = S.stat[c.id]; return `<a class="card" href="#/quiz/${c.id}"><div class="row"><span>${c.icon} ${esc(c.title)} ${c.id === w.id ? "🎯" : ""}</span><span class="badge">${a == null ? "—" : `%${Math.round(a * 100)} · ${st[1]} cevap`}</span></div>${bar(a == null ? 0 : Math.round(a * 100))}<small>Okuma %${readPct(c)} · ağırlık ${c.weight}</small></a>`; }).join("")}
      <div class="tip">🎯 Şu an odaklanman gereken konu: <b>${w.icon} ${esc(w.title)}</b>. Kartına dokunarak quizini başlatabilirsin.</div>
      <div class="card"><div class="row"><span>🃏 Flashcards</span><b>${learnedCards()}/${B.flashcards.length}</b></div>${bar(Math.round((learnedCards() / B.flashcards.length) * 100))}</div>
      <div class="card"><div class="row"><span>🔥 Seri</span><b>${S.streak.n} gün</b></div></div>
      <button class="btn block" id="dlAudio">⬇️ Sesli özetleri çevrimdışı indir (~13 MB)</button>
      <h2>Deneme geçmişi</h2>
      ${S.exams.length ? S.exams.slice().reverse().map((e) => `<div class="card row"><span>${new Date(e.date).toLocaleString("tr-TR")}</span><b style="color:var(--${e.scaled >= 700 ? "ok" : "bad"})">${e.scaled}</b></div>`).join("") : `<p class="muted">Henüz deneme yok.</p>`}
      <button class="btn block" id="reset" style="margin-top:24px">İlerlemeyi sıfırla</button>`;
    $("#dlAudio").onclick = (e) => downloadAllAudio(e.currentTarget);
    $("#reset").onclick = () => { if (confirm("Tüm ilerleme silinsin mi?")) { Object.assign(S, { read: {}, quiz: {}, cards: {}, qs: {}, stat: {}, wrong: [], exams: [], streak: { last: null, n: 0 } }); save(); stats(); } };
  }

  // ---------- Router ----------
  function route() {
    const [, p, arg] = (location.hash.slice(1) || "/").split("/");
    if (p !== "ch" || arg !== tts.ch?.id) ttsStop();
    document.body.classList.toggle("insession", p === "run");
    if (session && p !== "run") { clearInterval(timerId); session = null; }
    setDock("");
    document.querySelectorAll(".tabs a").forEach((a) => a.classList.toggle("on", a.dataset.tab === ({ cards: "cards", exam: "exam", stats: "stats" }[p] || "home")));
    window.scrollTo(0, 0);
    if (p === "ch") chapter(arg);
    else if (p === "quiz") quiz(arg);
    else if (p === "review") review();
    else if (p === "run") render();
    else if (p === "cards") cards();
    else if (p === "exam") examIntro();
    else if (p === "stats") stats();
    else home();
  }
  addEventListener("hashchange", route);
  route();

  if ("serviceWorker" in navigator) {
    // Yeni sürüm devreye girince sayfayı bir kez yenile, eski dosyalar ekranda kalmasın
    const hadSW = !!navigator.serviceWorker.controller; let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadSW && !reloaded) { reloaded = true; location.reload(); } });
    navigator.serviceWorker.register("sw.js");
  }
})();
