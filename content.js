// GH-300 içerik verisi — resmi "Skills measured as of August 7, 2026" başlıklarına göre.
window.BOOK = {
  title: "GH-300 GitHub Copilot Çalışma Kitabı",
  updated: "Aralık 2026",
  chapters: [
    {
      id: "d1",
      icon: "🛡️",
      title: "Responsible AI",
      en: "Use GitHub Copilot responsibly",
      weight: "15–20%",
      sections: [
        {
          h: "Generative AI'ın riskleri ve limitleri",
          body: `
<p>Copilot bir <b>Large Language Model (LLM)</b> üzerine kuruludur. LLM'ler "doğruyu bilmez", bir sonraki <b>token</b>'ı olasılığa göre tahmin eder. Sınavda sık geçen riskler:</p>
<ul>
<li><b>Hallucination</b>: Var olmayan API, kütüphane ya da parametre uydurması.</li>
<li><b>Bias</b>: Eğitim verisindeki önyargıların (örn. isim, cinsiyet, bölge) çıktıya taşınması.</li>
<li><b>Security vulnerabilities</b>: Güvensiz pattern'ler (SQL injection, hardcoded secret, zayıf kripto).</li>
<li><b>Outdated knowledge</b>: Model eğitim verisi bir <b>knowledge cutoff</b> tarihinde biter. Deprecated API önerebilir.</li>
<li><b>IP / licensing</b>: Public kodla eşleşen öneriler lisans riski taşıyabilir.</li>
<li><b>Overreliance</b>: Geliştiricinin çıktıyı sorgulamadan kabul etmesi.</li>
<li><b>Non-determinism</b>: Aynı prompt farklı cevaplar üretebilir.</li>
</ul>`
        },
        {
          h: "Microsoft Responsible AI prensipleri",
          body: `
<p>Sınavda 6 prensibi tanıman beklenir:</p>
<ol>
<li><b>Fairness</b>: Herkese adil davranmak.</li>
<li><b>Reliability &amp; Safety</b>: Güvenilir ve güvenli çalışmak.</li>
<li><b>Privacy &amp; Security</b>: Veriyi korumak.</li>
<li><b>Inclusiveness</b>: Herkesi kapsamak ve erişilebilir olmak.</li>
<li><b>Transparency</b>: Sistemin nasıl çalıştığını anlaşılır kılmak.</li>
<li><b>Accountability</b>: İnsanların sorumlu kalması.</li>
</ol>
<div class="tip">💡 <b>Hafıza ipucu:</b> "<b>F-R-P-I-T-A</b>". Accountability her zaman <b>insanda</b> kalır, AI'da değil.</div>`
        },
        {
          h: "Zararlar ve mitigation stratejileri",
          body: `
<table>
<tr><th>Zarar / Harm</th><th>Mitigation</th></tr>
<tr><td>Güvensiz kod</td><td>Code review, SAST (code scanning), testler</td></tr>
<tr><td>Lisans riski</td><td><b>Public code filter</b> (block) veya <b>code referencing</b></td></tr>
<tr><td>Hassas veri sızması</td><td><b>Content exclusions</b>, secret'ları koddan çıkarmak</td></tr>
<tr><td>Bias</td><td>Çeşitli test verisi, review, kapsayıcı dil</td></tr>
<tr><td>Overreliance</td><td>"Human in the loop", öneriyi anlayarak kabul etmek</td></tr>
</table>`
        },
        {
          h: "AI çıktısını doğrulamak (validate)",
          body: `
<p>Copilot bir <b>"AI pair programmer"</b>dır, pilot sensin. Her öneri için:</p>
<ul>
<li>Kodu <b>oku ve anla</b>. Anlamadığın kodu commit etme.</li>
<li><b>Test et</b>: unit, integration, edge case.</li>
<li><b>Güvenlik</b> açısından incele. Linter ve code scanning çalıştır.</li>
<li><b>Lisans/IP</b> açısından kontrol et (code referencing log'u).</li>
<li>Normal <b>code review</b> sürecinden geçir. AI kodu da diğer kodlar gibi muamele görür.</li>
</ul>
<div class="tip">🎯 Sınav kalıbı: "Copilot'un ürettiği kod için sorumluluk kimde?" → <b>Geliştiricide / kullanıcıda</b>.</div>`
        }
      ]
    },
    {
      id: "d2",
      icon: "🧰",
      title: "Copilot Özellikleri",
      en: "Use GitHub Copilot features",
      weight: "25–30%",
      sections: [
        {
          h: "Planlar (Plans)",
          body: `
<table>
<tr><th>Plan</th><th>Hedef</th><th>Öne çıkanlar</th></tr>
<tr><td><b>Free</b></td><td>Bireysel</td><td>Aylık sınırlı completion ve chat</td></tr>
<tr><td><b>Pro</b></td><td>Bireysel</td><td>Sınırsız completion, premium request kotası, coding agent</td></tr>
<tr><td><b>Pro+</b></td><td>Bireysel</td><td>Daha fazla premium request, tüm modeller, <b>Spark</b></td></tr>
<tr><td><b>Business</b></td><td>Organizasyon</td><td>Policy yönetimi, <b>content exclusions</b>, audit log, IP indemnity</td></tr>
<tr><td><b>Enterprise</b></td><td>Enterprise</td><td>Business + daha fazla premium request, Spaces/knowledge, enterprise-level policy</td></tr>
</table>
<div class="tip">💡 <b>Content exclusion</b> ve merkezi <b>policy</b> yönetimi <b>Business/Enterprise</b> özelliğidir. Fiyat ve kotalar değişebildiği için güncel rakamları docs'tan kontrol et.</div>
<p><b>Premium requests</b>: Chat, agent mode, coding agent, code review ve premium modeller bu kotadan harcar. Her modelin bir <b>multiplier</b> değeri vardır.</p>`
        },
        {
          h: "IDE'de Copilot: Etkinleştirme ve tetikleme",
          body: `
<p>Desteklenen IDE'ler: <b>VS Code, Visual Studio, JetBrains IDEs, Xcode, Eclipse, Vim/Neovim</b>. VS Code'da <b>GitHub Copilot</b> ve <b>Copilot Chat</b> extension'ları kurulur ve GitHub hesabıyla giriş yapılır.</p>
<p><b>Tetikleme yolları:</b></p>
<ul>
<li><b>Inline suggestions</b> (ghost text): Yazarken gri öneri gelir. Ayrıca <b>Next Edit Suggestions (NES)</b> bir sonraki düzenlemeni tahmin eder.</li>
<li><b>Comment-driven</b>: Bir yorum satırı yazarsın, Copilot kodu önerir.</li>
<li><b>Inline Chat</b>: <code>Ctrl/Cmd+I</code></li>
<li><b>Chat view</b>: <code>Ctrl+Alt+I</code> (mac: <code>Ctrl+Cmd+I</code>)</li>
<li><b>Agent mode</b>, <b>CLI</b></li>
</ul>
<table>
<tr><th>Kısayol (VS Code)</th><th>İşlev</th></tr>
<tr><td><code>Tab</code></td><td>Öneriyi kabul et</td></tr>
<tr><td><code>Esc</code></td><td>Reddet</td></tr>
<tr><td><code>Alt+]</code> / <code>Alt+[</code></td><td>Sonraki / önceki öneri</td></tr>
<tr><td><code>Ctrl/Cmd+→</code></td><td>Sadece sonraki kelimeyi kabul et</td></tr>
<tr><td><code>Ctrl+Enter</code></td><td>Birden çok öneriyi panelde gör</td></tr>
</table>`
        },
        {
          h: "Copilot Chat: participants, slash commands, variables",
          body: `
<p><b>Chat participants</b> (<code>@</code>) belirli bir alanın uzmanıdır:</p>
<ul>
<li><code>@workspace</code>: Tüm proje/workspace hakkında soru</li>
<li><code>@vscode</code>: VS Code ayarları ve komutları</li>
<li><code>@terminal</code>: Terminal ve shell</li>
<li><code>@github</code>: GitHub'a özel beceriler (issue, PR, web search)</li>
</ul>
<p><b>Slash commands</b> (<code>/</code>):</p>
<ul>
<li><code>/explain</code> kodu açıklar, <code>/fix</code> hatayı düzeltir, <code>/tests</code> test üretir, <code>/doc</code> dokümantasyon ekler</li>
<li><code>/new</code> yeni proje iskeleti, <code>/clear</code> sohbeti temizler, <code>/help</code> yardım</li>
</ul>
<p><b>Chat variables / context</b> (<code>#</code>): <code>#file</code>, <code>#selection</code>, <code>#codebase</code>, <code>#editor</code>, <code>#terminalLastCommand</code>, <code>#fetch</code>/<code>#web</code>, <code>#problems</code>, <code>#changes</code>.</p>
<p><b>Feedback:</b> 👍/👎 ile cevabı değerlendirebilir, cevabı yeniden ürettirebilir ve <b>model</b> seçebilirsin.</p>
<p><b>Limitler:</b> Context window sınırlıdır. Çok uzun sohbetlerde eski bilgi düşebilir. Konu değiştiğinde yeni thread aç.</p>`
        },
        {
          h: "Ask / Edit / Agent modları ve MCP",
          body: `
<ul>
<li><b>Ask mode</b>: Soru-cevap. Dosyaları değiştirmez.</li>
<li><b>Edit mode (Copilot Edits)</b>: Senin seçtiğin <b>working set</b> dosyalarda çok dosyalı değişiklik önerir. Sen <b>Keep/Undo</b> ile onaylarsın.</li>
<li><b>Agent mode</b>: Otonom çalışır. Hangi dosyaların gerektiğine kendisi karar verir, <b>terminal komutları</b> çalıştırır (onayla), hataları görüp <b>iterate</b> eder, <b>tools</b> kullanır.</li>
<li><b>Plan mode</b>: Kod yazmadan önce adım adım bir plan çıkarır.</li>
</ul>
<p><b>MCP (Model Context Protocol)</b>: AI modellerini dış araç ve veri kaynaklarına bağlayan <b>açık standart</b>. Bir MCP server <b>tools</b>, <b>resources</b> ve <b>prompts</b> sunar. VS Code'da <code>.vscode/mcp.json</code> ile yapılandırılır. Örnek: <b>GitHub MCP server</b> issue ve PR işlemlerini yapar. Org yöneticileri MCP kullanımını <b>policy</b> ile kısıtlayabilir.</p>
<p><b>Agent Sessions &amp; Sub-agents</b>: Uzun işleri ayrı oturumlarda yönetirsin. <b>Sub-agent</b>'lara görev delege etmek, ana sohbetin <b>context window</b>'unu temiz tutar. Alt görev kendi izole context'inde çalışır ve sadece sonucu döner.</p>`
        },
        {
          h: "Copilot coding agent ve code review",
          body: `
<p><b>Copilot coding agent</b>: GitHub'da bir <b>issue'yu Copilot'a assign</b> edersin (ya da Agents panelinden görev verirsin). Copilot <b>GitHub Actions</b> tabanlı geçici bir ortamda çalışır, <code>copilot/</code> önekli bir branch açar ve bir <b>draft PR</b> oluşturur. PR yorumlarıyla onu yönlendirebilirsin. Ortamı <code>.github/workflows/copilot-setup-steps.yml</code> ile hazırlarsın.</p>
<p><b>Copilot code review</b>: PR'da reviewer olarak <b>Copilot</b>'u seçersin. Önemli noktalar:</p>
<ul>
<li>Sadece <b>"Comment"</b> türünde review bırakır. <b>Approve</b> veya <b>Request changes</b> yapmaz.</li>
<li>Zorunlu onay (required approvals) sayısına <b>dahil edilmez</b>.</li>
<li>Önerilen düzeltmeleri tek tıkla uygulayabilirsin.</li>
<li><b>Ruleset</b> ile otomatik review açılabilir.</li>
<li>Review standartları <b>instructions files</b> ile özelleştirilir.</li>
</ul>
<p><b>PR summaries</b>: PR açıklamasında Copilot simgesiyle değişikliklerin özetini ürettirirsin.</p>`
        },
        {
          h: "Custom instructions, prompt files, Spaces, Spark",
          body: `
<table>
<tr><th>Dosya</th><th>Amaç</th></tr>
<tr><td><code>.github/copilot-instructions.md</code></td><td>Repo geneli talimatlar. Chat, agent ve code review'e otomatik eklenir.</td></tr>
<tr><td><code>.github/instructions/*.instructions.md</code></td><td>Path-specific talimatlar. Frontmatter'da <code>applyTo: "**/*.ts"</code> gibi bir glob tanımlanır.</td></tr>
<tr><td><code>AGENTS.md</code></td><td>Agent'lar için talimatlar</td></tr>
<tr><td><code>.github/prompts/*.prompt.md</code></td><td><b>Prompt files</b>: Tekrar kullanılabilir prompt. Chat'te <code>/isim</code> ile çağrılır.</td></tr>
<tr><td><code>.github/agents/*.agent.md</code></td><td>Custom agent tanımı</td></tr>
</table>
<p><b>Copilot Spaces</b>: Repo, dosya, issue, PR ve notları bir araya getirip Copilot'un cevaplarını bu bağlama <b>ground</b> eden ve paylaşılabilen bilgi alanları.</p>
<p><b>GitHub Spark</b>: Doğal dille <b>micro app</b> (full-stack mini uygulama) oluşturup yayınlama aracı. Pro+ ve Enterprise planlarında bulunur.</p>`
        },
        {
          h: "GitHub Copilot CLI",
          body: `
<p><b>Copilot CLI</b>, terminalde çalışan bir agent'tır. Dosya okur ve düzenler, komut çalıştırır, GitHub ile entegre çalışır ve MCP destekler.</p>
<p><b>Kurulum:</b> <code>npm install -g @github/copilot</code> (Node.js 22+ gerekir). Alternatif olarak Homebrew veya WinGet kullanılabilir. Ardından <code>copilot</code> komutunu çalıştırıp <code>/login</code> ile giriş yaparsın.</p>
<ul>
<li><b>Interactive mode</b>: <code>copilot</code>. Klasöre güven (trust) onayı ister.</li>
<li><b>Programmatic mode</b>: <code>copilot -p "README özetle" --allow-tool 'shell(git)'</code></li>
<li>Tool izinleri: <code>--allow-tool</code>, <code>--deny-tool</code>, <code>--allow-all-tools</code></li>
<li>Oturumlar: <code>--continue</code> son oturuma, <code>--resume</code> seçtiğin bir oturuma döner. İçeride <code>/session</code>, <code>/usage</code> komutları var.</li>
<li>Kullanışlı komutlar: <code>/model</code>, <code>/mcp</code>, <code>/add-dir</code>, <code>/clear</code>, <code>/delegate</code> (işi coding agent'a devreder), <code>/agent</code>, <code>/help</code></li>
<li><code>@dosya</code> ile dosyayı context'e eklersin. <code>!komut</code> ile doğrudan shell komutu çalıştırırsın.</li>
</ul>
<div class="tip">📜 Eski <b>gh copilot</b> extension'ı (<code>gh copilot suggest</code> / <code>gh copilot explain</code>) yeni Copilot CLI lehine kullanımdan kaldırıldı. Eski sorularda hâlâ görebilirsin: <i>suggest</i> komut önerir, <i>explain</i> bir komutu açıklar.</div>
<p>Kullanım örnekleri: script üretmek (bash/PowerShell), dosyaları toplu yeniden adlandırmak, log analizi, git işlemleri.</p>`
        },
        {
          h: "Organizasyon ayarları, audit log, REST API",
          body: `
<p><b>Policy yönetimi</b>: Enterprise owner bir policy'yi <b>enforce</b> edebilir veya kararı org'lara bırakabilir ("let organizations decide"). Org owner şunları yönetir:</p>
<ul>
<li>Seat atama (tüm üyeler / seçili kullanıcı ve takımlar)</li>
<li><b>Suggestions matching public code</b>: Allowed / Blocked</li>
<li>Copilot'un github.com, IDE, CLI, mobile'da kullanılabilirliği, <b>coding agent</b>, <b>code review</b>, <b>MCP</b>, model erişimi</li>
<li>Content exclusions</li>
</ul>
<p><b>Audit log</b>: Seat ekleme/iptal, ayar ve policy değişiklikleri, content exclusion değişiklikleri kaydedilir. <b>Prompt ve öneri içerikleri audit log'da yer almaz.</b></p>
<p><b>REST API ile seat yönetimi:</b></p>
<ul>
<li><code>GET /orgs/{org}/copilot/billing</code>: Ayarlar ve seat özeti</li>
<li><code>GET /orgs/{org}/copilot/billing/seats</code>: Tüm seat'ler ve son aktivite</li>
<li><code>POST /orgs/{org}/copilot/billing/selected_users</code>: Kullanıcılara seat ekle</li>
<li><code>DELETE /orgs/{org}/copilot/billing/selected_users</code>: Seat kaldır (<b>pending cancellation</b>, fatura döneminin sonunda düşer)</li>
<li><code>.../selected_teams</code>: Takım bazında ekle/kaldır</li>
<li><code>GET /orgs/{org}/members/{username}/copilot</code>: Kullanıcının seat detayı</li>
<li><b>Metrics API</b>: Kullanım ve kabul oranı metrikleri</li>
</ul>`
        }
      ]
    },
    {
      id: "d3",
      icon: "🏗️",
      title: "Veri & Mimari",
      en: "Understand GitHub Copilot data and architecture",
      weight: "10–15%",
      sections: [
        {
          h: "Bir önerinin yaşam döngüsü",
          body: `
<div class="flow">
<span>1. Context gathering (IDE)</span>
<span>2. Prompt building</span>
<span>3. HTTPS ile Copilot proxy'ye</span>
<span>4. Proxy filtreleri (pre-processing)</span>
<span>5. LLM yanıt üretir</span>
<span>6. Post-processing filtreleri</span>
<span>7. Öneri IDE'de gösterilir</span>
</div>
<p><b>Context gathering</b>: İmlecin öncesi/sonrası (prefix/suffix), açık dosya, <b>açık sekmeler (neighboring tabs)</b>, import'lar, dil ve dosya yolu, chat'te seçili kod ve referanslar.</p>`
        },
        {
          h: "Proxy filtreleme ve post-processing",
          body: `
<p>Prompt modele gitmeden önce <b>Copilot proxy</b> (GitHub'ın Azure üzerindeki servisi) devreye girer:</p>
<ul>
<li><b>Toxicity / hate / offensive</b> içerik filtresi</li>
<li><b>Relevance</b> kontrolü (kodlama ile ilgili mi?)</li>
<li><b>Prompt injection</b> ve kötüye kullanım tespiti</li>
</ul>
<p>Model cevap verdikten sonra <b>post-processing</b> uygulanır:</p>
<ul>
<li>Tekrar <b>toxicity</b> filtresi</li>
<li><b>Code quality / security</b> kontrolleri (örn. hardcoded credential, SQL injection pattern'leri)</li>
<li><b>Public code filter / duplication detection</b>: ~150 karakterlik eşleşme public GitHub koduyla karşılaştırılır. Policy "Blocked" ise öneri gösterilmez.</li>
<li>Kişisel veri (e-posta, IP gibi) maskeleme</li>
</ul>`
        },
        {
          h: "Veri kullanımı, saklama ve paylaşım",
          body: `
<ul>
<li>Veri <b>transit sırasında şifrelenir (TLS)</b>.</li>
<li><b>Business/Enterprise</b>: Kod ve prompt'lar <b>model eğitimi için kullanılmaz</b>.</li>
<li><b>IDE'de code completions</b>: Prompt ve öneriler öneri üretildikten sonra <b>saklanmaz</b>.</li>
<li>IDE dışı erişimlerde (github.com, mobile, CLI vb.) prompt ve öneriler yaklaşık <b>28 gün</b> saklanır.</li>
<li><b>User engagement data</b> (kabul/ret, hata, kullanım metrikleri) daha uzun süre (≈2 yıl) tutulabilir.</li>
<li>Free/Pro kullanıcıları verilerinin ürün iyileştirme için kullanılmasını ayarlardan kapatabilir.</li>
</ul>
<div class="tip">⚠️ Saklama süreleri politikaya göre güncellenebilir. Kavramı bil: <b>IDE completion = saklanmaz, Business/Enterprise = eğitimde kullanılmaz</b>.</div>`
        },
        {
          h: "LLM ve Copilot limitleri",
          body: `
<ul>
<li><b>Context window</b> sınırlıdır. Tüm repo her zaman görülmez.</li>
<li><b>Knowledge cutoff</b>: Yeni kütüphane ve sürümleri bilmeyebilir.</li>
<li><b>Hallucination</b> ve <b>non-determinism</b></li>
<li>Popüler dillerde (Python, JS/TS, Java, C#, Go...) daha iyi, nadir dillerde daha zayıf.</li>
<li>Matematiksel kesinlik veya büyük mimari kararlar için tek başına güvenilir değildir.</li>
<li>Copilot <b>kod çalıştırarak doğrulama yapmaz</b> (agent mode hariç). O zaman da sonuçları insan doğrulamalıdır.</li>
</ul>`
        }
      ]
    },
    {
      id: "d4",
      icon: "✍️",
      title: "Prompt Engineering",
      en: "Apply prompt engineering and context crafting",
      weight: "10–15%",
      sections: [
        {
          h: "Prompt yapısı ve context",
          body: `
<p>İyi bir prompt şunları içerir: <b>hedef</b> (ne istiyorsun), <b>context</b> (dil, framework, kısıtlar), <b>örnekler</b> ve <b>beklenen çıktı formatı</b>.</p>
<p>GitHub'ın <b>4S</b> önerisi:</p>
<ul>
<li><b>Single</b>: Tek bir göreve odaklan.</li>
<li><b>Specific</b>: Açık ve net ol.</li>
<li><b>Short</b>: Gereksiz uzatma.</li>
<li><b>Surround</b>: İlgili dosyaları açık tut, anlamlı isimler ve yorumlar kullan.</li>
</ul>`
        },
        {
          h: "Context nasıl belirlenir?",
          body: `
<ul>
<li><b>Inline completion</b>: Aktif dosya (imleç öncesi ve sonrası) ve <b>açık sekmeler</b>. Alakasız sekmeleri kapatmak kaliteyi artırır.</li>
<li><b>Chat</b>: Seçili kod, aktif dosya, <code>#file</code>/<code>#codebase</code> gibi referanslar, <code>@workspace</code>, sohbet geçmişi, custom instructions.</li>
<li><b>Agent mode</b>: Gerekli dosyaları ve araçları kendisi keşfeder.</li>
</ul>`
        },
        {
          h: "Zero-shot, few-shot ve diğer teknikler",
          body: `
<ul>
<li><b>Zero-shot</b>: Örnek vermeden doğrudan görev tanımlarsın. <i>"Bir e-posta doğrulama fonksiyonu yaz."</i></li>
<li><b>One-shot / Few-shot</b>: Bir veya birkaç <b>örnek</b> girdi/çıktı verip modelin pattern'i takip etmesini sağlarsın.</li>
<li><b>Chain-of-thought</b>: Problemi adımlara bölmesini istersin.</li>
<li><b>Role prompting</b>: <i>"Bir güvenlik uzmanı gibi incele."</i></li>
</ul>
<div class="tip">🎯 Belirli bir formatta tutarlı çıktı (örn. özel test isimlendirme) istiyorsan doğru cevap genelde <b>few-shot</b> olur.</div>`
        },
        {
          h: "Prompt process flow ve chat history",
          body: `
<p>Akış: <b>Kullanıcı prompt'u</b>, sonra <b>context toplama</b> (seçim, dosyalar, geçmiş, instructions), sonra <b>proxy filtreleri</b>, sonra <b>LLM</b>, sonra <b>post-processing</b>, son olarak <b>yanıt</b>.</p>
<ul>
<li>Chat, aynı thread içindeki <b>önceki mesajları</b> context olarak kullanır. Bu sayede takip soruları sorabilirsin.</li>
<li>Konu değişince <b>yeni sohbet</b> aç veya <code>/clear</code> kullan. Eski context yeni cevabı yanıltabilir.</li>
<li>Büyük görevleri <b>iteratif</b> olarak küçük adımlara böl ve her cevabı rafine et.</li>
</ul>`
        }
      ]
    },
    {
      id: "d5",
      icon: "🚀",
      title: "Verimlilik & Test",
      en: "Improve developer productivity with GitHub Copilot",
      weight: "10–15%",
      sections: [
        {
          h: "Kod üretme, refactor ve dokümantasyon",
          body: `
<ul>
<li><b>Boilerplate</b>, regex, SQL, config dosyaları üretmek</li>
<li><b>Refactoring</b>: Okunabilirlik, isimlendirme, fonksiyon ayırma (<code>/fix</code>, inline chat)</li>
<li><b>Documentation</b>: <code>/doc</code>, README, docstring, commit mesajı</li>
<li><b>Language translation</b>: Kodu başka bir dile çevirmek</li>
</ul>`
        },
        {
          h: "Öğrenme, context switching, legacy modernizasyon",
          body: `
<ul>
<li>Yeni bir kod tabanını <code>@workspace</code> ve <code>/explain</code> ile hızla anlamak</li>
<li>IDE'den çıkmadan soru sorarak <b>context switching</b>'i azaltmak</li>
<li><b>Sample / mock data</b> üretmek (JSON, SQL seed, test fixture)</li>
<li><b>Legacy modernization</b>: COBOL veya eski Java'yı modern dile ve framework'e taşımak, deprecated API'leri güncellemek</li>
</ul>`
        },
        {
          h: "Test üretme ve edge case'ler",
          body: `
<ul>
<li><code>/tests</code> ile <b>unit test</b> üretimi. Framework'ü (JUnit, pytest, Jest...) belirt.</li>
<li><b>Integration test</b> senaryoları ve mock'lar</li>
<li><b>Edge case</b> keşfi: null/boş girdi, sınır değerler, büyük veri, eşzamanlılık</li>
<li><b>Assertions</b> önerileri</li>
<li><code>/fixTestFailure</code> veya <code>/setupTests</code> (VS Code)</li>
</ul>
<div class="tip">💡 Copilot'a "hangi edge case'leri kaçırıyorum?" diye sormak sınavda doğru bir yaklaşım olarak geçer.</div>`
        },
        {
          h: "Güvenlik ve performans",
          body: `
<ul>
<li>Kodu seçip <i>"Bu kodda güvenlik açığı var mı?"</i> diye sor (SQL injection, XSS, input validation)</li>
<li>Performans optimizasyonu: algoritma karmaşıklığı, gereksiz döngüler, caching</li>
<li><b>Copilot Autofix</b>: Code scanning uyarıları için düzeltme önerir (<b>GitHub Advanced Security / Code Security</b> özelliğidir)</li>
</ul>`
        }
      ]
    },
    {
      id: "d6",
      icon: "🔒",
      title: "Privacy & Safeguards",
      en: "Configure privacy, content exclusions, and safeguards",
      weight: "10–15%",
      sections: [
        {
          h: "Content exclusions",
          body: `
<p><b>Business/Enterprise</b> özelliğidir. Belirli dosyaların Copilot tarafından <b>context olarak kullanılmasını</b> ve o dosyalarda <b>inline suggestion</b> verilmesini engeller.</p>
<p>Yapılandırma seviyeleri: <b>Repository</b>, <b>Organization</b> ve <b>Enterprise</b> settings → Copilot → Content exclusion.</p>
<pre>// Repository seviyesi
- "/src/secrets/**"
- "*.env"
- "**/config.json"

// Organization seviyesi
"*":
  - "**/.env"
octo-org/payments:
  - "/keys/**"</pre>
<ul>
<li>Değişikliklerin IDE'ye yansıması <b>30 dakika</b>ya kadar sürebilir. IDE'yi reload etmek hızlandırır.</li>
<li>Excluded dosyada Copilot simgesi <b>üstü çizili</b> görünür.</li>
<li><b>Limitler:</b> Bazı yüzeylerde (örn. Copilot CLI, coding agent, IDE'deki Edit/Agent mode) desteklenmeyebilir. IDE'nin sağladığı semantik bilgi (type info) dolaylı olarak kullanılabilir.</li>
<li><code>.copilotignore</code> diye bir dosya <b>yoktur</b>. Sınavda çeldirici olarak çıkabilir.</li>
</ul>`
        },
        {
          h: "Editor ayarları",
          body: `
<p>Belirli dillerde Copilot'u kapatmak için (VS Code <code>settings.json</code>):</p>
<pre>"github.copilot.enable": {
  "*": true,
  "markdown": false,
  "plaintext": false
}</pre>
<p>Status bar'daki Copilot simgesinden completions'ı global ya da dil bazında açıp kapatabilirsin.</p>`
        },
        {
          h: "Public code filter ve code referencing",
          body: `
<ul>
<li><b>Suggestions matching public code</b>: <b>Blocked</b> seçilirse yaklaşık 150 karakterlik public kod eşleşmesi içeren öneriler gösterilmez.</li>
<li><b>Allowed</b> seçilirse <b>code referencing</b> devreye girer. Eşleşen kodun kaynak repo ve <b>lisans</b> bilgisi gösterilir (VS Code'da "GitHub Copilot Log (Code References)" output'unda).</li>
<li>Bireysel planlarda kullanıcı kendi ayarından, Business/Enterprise'da <b>org/enterprise policy</b> ile belirlenir.</li>
</ul>`
        },
        {
          h: "Çıktının sahipliği ve IP indemnity",
          body: `
<ul>
<li>GitHub, Copilot önerileri üzerinde <b>sahiplik iddia etmez</b>. Kabul ettiğin kod senin sorumluluğundadır.</li>
<li>Business/Enterprise için <b>IP indemnity</b> (fikri mülkiyet tazmin taahhüdü) sağlanır. Koşullardan biri genelde <b>public code filter'ın açık (Blocked)</b> olmasıdır.</li>
<li>Öneriler benzersiz olmayabilir. Başkalarına da benzer öneriler gelebilir.</li>
</ul>`
        },
        {
          h: "Troubleshooting",
          body: `
<table>
<tr><th>Sorun</th><th>Kontrol</th></tr>
<tr><td>Hiç öneri gelmiyor</td><td>Giriş yapılmış mı, seat/abonelik aktif mi, dil disable mı, dosya excluded mı, status bar simgesi</td></tr>
<tr><td>Ağ hatası</td><td>Proxy/firewall, kurumsal SSL inspection, <code>http.proxy</code> ayarı, GitHub URL'lerinin allowlist'te olması</td></tr>
<tr><td>Exclusion çalışmıyor</td><td>30 dk bekle veya IDE'yi reload et, path/glob sözdizimini kontrol et, desteklenen yüzey mi kontrol et</td></tr>
<tr><td>Kalitesiz öneri</td><td>İlgili dosyaları aç, alakasızları kapat, daha açık yorum ve isimler kullan, örnek ver</td></tr>
<tr><td>Log gerekiyor</td><td>Output panel → "GitHub Copilot", <i>Collect Diagnostics</i> komutu</td></tr>
</table>`
        }
      ]
    }
  ],

  // q: soru, o: seçenekler, a: doğru index(ler), e: açıklama, d: domain
  questions: [
    // D1
    { d: "d1", q: "A developer accepts a Copilot suggestion that later introduces a security bug in production. Who is accountable?", o: ["GitHub", "The LLM provider", "The developer/organization that accepted the code", "Nobody, AI output is exempt"], a: 2, e: "Accountability insanda kalır. Copilot bir yardımcıdır. Kabul edilen kodun sorumluluğu geliştiriciye ve organizasyona aittir." },
    { d: "d1", q: "Copilot suggests a call to a library function that does not exist. This is an example of:", o: ["Bias", "Hallucination", "Prompt injection", "Overfitting"], a: 1, e: "Var olmayan API veya fonksiyon uydurmaya hallucination denir." },
    { d: "d1", q: "Which is NOT one of Microsoft's Responsible AI principles?", o: ["Fairness", "Transparency", "Profitability", "Accountability"], a: 2, e: "6 prensip: Fairness, Reliability & Safety, Privacy & Security, Inclusiveness, Transparency, Accountability." },
    { d: "d1", q: "What is the BEST way to mitigate the risk of insecure AI-generated code?", o: ["Disable Copilot", "Accept suggestions only in test files", "Review, test and run security scanning on generated code", "Use a larger model"], a: 2, e: "Human review, test ve SAST/code scanning en etkili mitigation adımlarıdır." },
    { d: "d1", q: "A developer blindly accepts all suggestions without reading them. Which risk does this describe?", o: ["Overreliance", "Data leakage", "Latency", "Toxicity"], a: 0, e: "AI'a sorgulamadan güvenmeye overreliance denir." },
    { d: "d1", q: "Why might Copilot suggest a deprecated API?", o: ["Content exclusions are enabled", "The model has a training data knowledge cutoff", "The public code filter is blocked", "Telemetry is disabled"], a: 1, e: "Model eğitim verisi belirli bir tarihte biter (knowledge cutoff)." },
    { d: "d1", q: "Which principle is about making it clear to users how an AI system works and its limitations?", o: ["Inclusiveness", "Transparency", "Fairness", "Reliability"], a: 1, e: "Transparency: Sistemin nasıl çalıştığı ve sınırları anlaşılır olmalıdır." },
    // D2
    { d: "d2", q: "Which chat participant should you use to ask a question about your entire project's codebase in VS Code?", o: ["@vscode", "@terminal", "@workspace", "@github"], a: 2, e: "@workspace tüm workspace ve kod tabanı hakkında soru sormak için kullanılır." },
    { d: "d2", q: "Which slash command generates unit tests for selected code?", o: ["/doc", "/tests", "/fix", "/explain"], a: 1, e: "/tests seçili kod için test üretir." },
    { d: "d2", q: "Which Copilot Chat mode can autonomously run terminal commands, detect errors and iterate?", o: ["Ask mode", "Edit mode", "Agent mode", "Inline completion"], a: 2, e: "Agent mode otonom çalışır, terminal komutlarını (onayla) çalıştırır ve hatalara göre iterate eder." },
    { d: "d2", q: "In Copilot Edits (Edit mode), which files are modified?", o: ["All files in the repo", "Only files in the working set you selected", "Only the README", "Only test files"], a: 1, e: "Edit mode, kullanıcının belirlediği working set üzerinde çalışır." },
    { d: "d2", q: "What is MCP?", o: ["Microsoft Copilot Policy", "Model Context Protocol – an open standard to connect AI models to external tools and data", "Multi Copilot Pipeline", "A VS Code theme"], a: 1, e: "MCP, LLM'leri tools, resources ve prompts sunan sunuculara bağlayan açık bir protokoldür." },
    { d: "d2", q: "Where do you configure MCP servers for a workspace in VS Code?", o: [".github/copilot-instructions.md", ".vscode/mcp.json", "package.json", ".copilotignore"], a: 1, e: "Workspace seviyesinde MCP sunucuları .vscode/mcp.json dosyasında tanımlanır." },
    { d: "d2", q: "Which statement about Copilot code review is TRUE?", o: ["It can approve PRs to satisfy branch protection", "It leaves 'Comment' reviews and does not count toward required approvals", "It only works in VS Code", "It requires Copilot Free"], a: 1, e: "Copilot code review sadece Comment türü review bırakır, approve veya request changes yapmaz." },
    { d: "d2", q: "Which file provides repository-wide custom instructions to Copilot?", o: [".github/copilot-instructions.md", "README.md", ".github/CODEOWNERS", ".vscode/settings.json"], a: 0, e: "Repo geneli talimatlar .github/copilot-instructions.md dosyasında tutulur." },
    { d: "d2", q: "How do you make instructions apply only to TypeScript files?", o: ["Add them to tsconfig.json", "Create .github/instructions/ts.instructions.md with applyTo: \"**/*.ts\"", "Name the file copilot-ts.md", "It isn't possible"], a: 1, e: "Path-specific instructions dosyalarında frontmatter'daki applyTo glob'u kullanılır." },
    { d: "d2", q: "You want a reusable prompt that the team can invoke with a slash command. What should you create?", o: [".github/prompts/name.prompt.md", "A GitHub Action", "A Codespace", "An issue template"], a: 0, e: "Prompt files (.prompt.md) chat'te /isim ile çağrılır." },
    { d: "d2", q: "What happens when you assign a GitHub issue to Copilot coding agent?", o: ["Copilot comments a summary only", "Copilot works in a GitHub Actions-powered environment and opens a draft pull request", "Copilot merges directly to main", "Copilot closes the issue"], a: 1, e: "Coding agent Actions tabanlı bir ortamda çalışır, copilot/ branch'i açar ve draft PR oluşturur." },
    { d: "d2", q: "Which file customizes the coding agent's development environment (e.g., installing dependencies)?", o: [".github/workflows/copilot-setup-steps.yml", ".devcontainer.json only", "AGENTS.md", "Dockerfile in root"], a: 0, e: "copilot-setup-steps.yml, coding agent ortamını hazırlayan özel workflow dosyasıdır." },
    { d: "d2", q: "What is the main benefit of delegating a task to a sub-agent?", o: ["It is free of premium requests", "It keeps the main conversation's context window focused by running in an isolated context", "It bypasses policies", "It runs offline"], a: 1, e: "Sub-agent izole bir context'te çalışır ve ana context'i temiz tutar." },
    { d: "d2", q: "How do you install the GitHub Copilot CLI with npm?", o: ["npm install -g @github/copilot", "npm install copilot-cli", "gh extension install copilot", "pip install copilot"], a: 0, e: "npm install -g @github/copilot komutu kullanılır (Node.js 22+ gerekir)." },
    { d: "d2", q: "Which Copilot CLI option runs a single prompt non-interactively?", o: ["--resume", "-p / --prompt", "/login", "--trust"], a: 1, e: "copilot -p \"...\" programmatic (non-interactive) moddur." },
    { d: "d2", q: "In Copilot CLI programmatic mode, how do you allow the agent to run git commands without asking?", o: ["--allow-tool 'shell(git)'", "--yes", "--force", "/approve git"], a: 0, e: "--allow-tool ile belirli araçlara izin verilir. --deny-tool ile engellenir." },
    { d: "d2", q: "Which REST endpoint lists all Copilot seat assignments for an organization?", o: ["GET /orgs/{org}/copilot/billing/seats", "GET /user/copilot", "GET /orgs/{org}/members", "GET /copilot/seats"], a: 0, e: "/orgs/{org}/copilot/billing/seats seat'leri ve son aktivite bilgisini listeler." },
    { d: "d2", q: "What happens immediately after removing a user's seat via DELETE /orgs/{org}/copilot/billing/selected_users?", o: ["Access ends instantly and is refunded", "The seat is marked pending cancellation until the end of the billing cycle", "Nothing, it must be done in the UI", "The user is removed from the org"], a: 1, e: "Seat 'pending cancellation' olur ve fatura döneminin sonunda kaldırılır." },
    { d: "d2", q: "Which information is NOT available in the audit log?", o: ["Seat added/cancelled", "Policy changes", "Content of user prompts and suggestions", "Content exclusion changes"], a: 2, e: "Prompt ve öneri içerikleri audit log'da yer almaz." },
    { d: "d2", q: "An enterprise owner wants every organization to block suggestions matching public code. What should they do?", o: ["Ask each developer", "Enforce the policy at the enterprise level", "Use .copilotignore", "Enable it per repository"], a: 1, e: "Enterprise seviyesinde enforce edilen policy tüm org'ları bağlar." },
    { d: "d2", q: "Which GitHub product lets you build and deploy micro apps from natural language?", o: ["Copilot Spaces", "GitHub Spark", "Codespaces", "Actions"], a: 1, e: "Spark, doğal dille micro app oluşturan araçtır." },
    { d: "d2", q: "What are Copilot Spaces used for?", o: ["Hosting websites", "Organizing curated context (repos, files, issues, notes) to ground Copilot answers and share with others", "Storing secrets", "Running CI"], a: 1, e: "Spaces, Copilot cevaplarını belirli bir bağlama dayandırmak için kullanılan bilgi alanlarıdır." },
    { d: "d2", q: "Which keyboard shortcut accepts an inline suggestion in VS Code?", o: ["Enter", "Tab", "Esc", "Ctrl+S"], a: 1, e: "Tab kabul eder, Esc reddeder." },
    { d: "d2", q: "Which chat variable adds your entire codebase as searchable context?", o: ["#selection", "#codebase", "#terminalLastCommand", "#editor"], a: 1, e: "#codebase ilgili kodu workspace genelinde arar ve context'e ekler." },
    // D3
    { d: "d3", q: "What is the correct order of the Copilot suggestion lifecycle?", o: ["LLM → context → proxy → IDE", "Context gathering → proxy pre-filters → LLM → post-processing → IDE", "Proxy → IDE → LLM → context", "IDE → LLM → GitHub repo → IDE"], a: 1, e: "Context toplanır, proxy filtrelerinden geçer, LLM üretir, post-processing uygulanır ve öneri IDE'ye döner." },
    { d: "d3", q: "Which data does Copilot use as context for inline code completions?", o: ["All repositories in the organization", "The current file, cursor position and open tabs (neighboring tabs)", "Only the README", "Your browser history"], a: 1, e: "Aktif dosya (prefix/suffix) ve açık sekmeler kullanılır." },
    { d: "d3", q: "For Copilot Business, are IDE code completion prompts and suggestions retained?", o: ["Yes, for 2 years", "No, they are discarded once the suggestion is returned", "Yes, forever for training", "Only on weekends"], a: 1, e: "IDE code completion prompt ve önerileri saklanmaz." },
    { d: "d3", q: "Is Copilot Business/Enterprise customer code used to train the underlying models?", o: ["Yes", "No", "Only public repos", "Only if content exclusions are off"], a: 1, e: "Business/Enterprise verisi model eğitiminde kullanılmaz." },
    { d: "d3", q: "Which filter checks suggestions against public code on GitHub (~150 characters)?", o: ["Toxicity filter", "Duplication detection / public code filter", "Relevance filter", "Rate limiter"], a: 1, e: "Public code filter (duplication detection) post-processing aşamasında çalışır." },
    { d: "d3", q: "Where do toxicity and prompt-injection checks happen before the model is called?", o: ["In the user's browser", "In the Copilot proxy service", "Inside the Git repository", "In GitHub Actions"], a: 1, e: "Proxy, prompt'u modele göndermeden önce filtreler." },
    { d: "d3", q: "Which is a limitation of LLMs used by Copilot?", o: ["Unlimited context window", "Fixed knowledge cutoff and limited context window", "Always deterministic output", "Guaranteed bug-free code"], a: 1, e: "LLM'lerin bilgisi belirli bir tarihte biter ve context window sınırlıdır." },
    { d: "d3", q: "How is data protected in transit between the IDE and Copilot service?", o: ["Not encrypted", "Encrypted with TLS/HTTPS", "Sent via email", "Only via VPN"], a: 1, e: "Veri transit sırasında TLS ile şifrelenir." },
    // D4
    { d: "d4", q: "You provide two example input/output pairs before asking Copilot to convert a third. This technique is:", o: ["Zero-shot", "Few-shot", "Role prompting", "Fine-tuning"], a: 1, e: "Örnek vermeye few-shot prompting denir." },
    { d: "d4", q: "Which is part of GitHub's '4S' prompt advice?", o: ["Slow", "Specific", "Secret", "Synchronous"], a: 1, e: "4S: Single, Specific, Short, Surround." },
    { d: "d4", q: "Inline suggestions are irrelevant. What is a quick improvement?", o: ["Close unrelated tabs and open relevant files", "Reinstall the OS", "Disable the public code filter", "Use shorter variable names like x1"], a: 0, e: "Açık sekmeler context'e girer. Alakasızları kapatıp ilgili dosyaları açmak kaliteyi artırır." },
    { d: "d4", q: "Chat answers are being influenced by an unrelated earlier discussion. What should you do?", o: ["Start a new chat thread or use /clear", "Restart the computer", "Switch to inline completion", "Add more emojis"], a: 0, e: "Sohbet geçmişi context'e girer. Konu değişince yeni thread aç." },
    { d: "d4", q: "Asking Copilot to 'think step by step and outline the plan before writing code' is an example of:", o: ["Chain-of-thought prompting", "Zero-shot", "Content exclusion", "Fine-tuning"], a: 0, e: "Adım adım düşünmesini istemek chain-of-thought tekniğidir." },
    { d: "d4", q: "Which prompt is most effective?", o: ["'Write code'", "'Write a Python function that validates an email using regex and returns a bool; include docstring and 3 pytest tests'", "'Fix it'", "'Make better'"], a: 1, e: "Spesifik hedef, dil, çıktı formatı ve kısıtlar içeren prompt en etkilisidir." },
    { d: "d4", q: "Giving Copilot no examples, only a direct instruction, is called:", o: ["Few-shot", "Zero-shot", "One-shot", "Multi-shot"], a: 1, e: "Örneksiz doğrudan görev tanımına zero-shot denir." },
    // D5
    { d: "d5", q: "Which slash command adds documentation comments to selected code?", o: ["/doc", "/new", "/tests", "/clear"], a: 0, e: "/doc dokümantasyon yorumları ekler." },
    { d: "d5", q: "How can Copilot help identify edge cases?", o: ["It can't", "Ask it which edge cases and boundary conditions your function should handle, then generate tests", "By disabling tests", "By running in production"], a: 1, e: "Copilot'a edge case listesini sorup bunlar için test ürettirebilirsin." },
    { d: "d5", q: "A team needs realistic fake JSON records for testing. Copilot can:", o: ["Not generate data", "Generate sample/mock data from a schema or example", "Only generate SQL", "Only copy production data"], a: 1, e: "Copilot schema veya örnekten sample data üretebilir." },
    { d: "d5", q: "Which best describes using Copilot for legacy modernization?", o: ["Translating/refactoring old code (e.g., COBOL) to modern languages with human review", "Deleting legacy code automatically", "Only commenting code", "It is prohibited"], a: 0, e: "Copilot eski kodu modern dile çevirmeye ve refactor etmeye yardımcı olur. İnsan review'ı yine şarttır." },
    { d: "d5", q: "Copilot Autofix for code scanning alerts is part of which product?", o: ["Copilot Free", "GitHub Advanced Security / Code Security", "GitHub Pages", "Dependabot only"], a: 1, e: "Autofix, code scanning (GitHub Advanced Security / Code Security) özelliğidir." },
    { d: "d5", q: "How does Copilot reduce context switching?", o: ["By answering questions and generating code inside the IDE", "By closing Slack", "By blocking browsers", "It increases context switching"], a: 0, e: "IDE içinde soru-cevap ve kod üretimi sayesinde araç değiştirme ihtiyacı azalır." },
    // D6
    { d: "d6", q: "Which Copilot plans support content exclusions?", o: ["Free and Pro", "Business and Enterprise", "Only Pro+", "All plans"], a: 1, e: "Content exclusion Business ve Enterprise özelliğidir." },
    { d: "d6", q: "You added a content exclusion but Copilot still suggests in that file. What's the most likely fix?", o: ["Wait up to 30 minutes or reload the IDE", "Delete the repo", "Use .copilotignore", "Disable TLS"], a: 0, e: "Exclusion değişiklikleri 30 dakikaya kadar gecikebilir. IDE reload etmek hızlandırır." },
    { d: "d6", q: "Which file name does NOT exist as a Copilot configuration?", o: [".github/copilot-instructions.md", ".copilotignore", ".vscode/mcp.json", ".github/prompts/x.prompt.md"], a: 1, e: ".copilotignore diye bir mekanizma yoktur. Exclusion GitHub settings üzerinden yapılır." },
    { d: "d6", q: "How do you disable Copilot completions for Markdown files only in VS Code?", o: ["\"github.copilot.enable\": { \"*\": true, \"markdown\": false }", "Delete markdown extension", "Use content exclusion '*.md' in package.json", "Not possible"], a: 0, e: "github.copilot.enable ayarı ile dil bazında kapatılabilir." },
    { d: "d6", q: "When 'Suggestions matching public code' is set to Allowed, what helps you check licensing?", o: ["Code referencing shows the matching source and license", "Audit log", "Dependabot", "Nothing"], a: 0, e: "Code referencing, eşleşen public kodun repo ve lisans bilgisini gösterir." },
    { d: "d6", q: "Who owns the code suggestions you accept from Copilot?", o: ["GitHub", "OpenAI", "GitHub does not claim ownership; you are responsible for it", "The original public author always"], a: 2, e: "GitHub öneriler üzerinde sahiplik iddia etmez. Sorumluluk kullanıcıdadır." },
    { d: "d6", q: "Which effect does a content exclusion have?", o: ["Copilot won't use the file as context and won't offer inline suggestions in it", "The file is deleted", "The file is encrypted on disk", "The file is hidden from git"], a: 0, e: "Excluded dosya context'te kullanılmaz ve o dosyada inline öneri gelmez." },
    { d: "d6", q: "Copilot shows no suggestions at all behind a corporate network. What should you check first?", o: ["Proxy/firewall settings and allowlisting of GitHub Copilot endpoints", "Monitor brightness", "Git username", "Public code filter"], a: 0, e: "Kurumsal ağlarda proxy, firewall ve SSL inspection sık görülen sebeplerdir." },
    { d: "d6", q: "In the IDE, how is a file excluded by content exclusion indicated?", o: ["Red file name", "Copilot icon shown with a diagonal line through it", "A popup every minute", "It isn't indicated"], a: 1, e: "Status bar'daki Copilot simgesi üstü çizili görünür." },
    { d: "d6", q: "At which levels can content exclusions be configured?", o: ["Repository, organization and enterprise", "Only user settings", "Only in the IDE", "Only via .gitignore"], a: 0, e: "Repo, org ve enterprise seviyelerinde yapılandırılabilir." }
  ],

  flashcards: [
    { f: "Hallucination", b: "Modelin var olmayan API, fonksiyon ya da bilgi uydurması" },
    { f: "Overreliance", b: "AI çıktısına sorgulamadan güvenmek" },
    { f: "Responsible AI 6 prensip", b: "Fairness, Reliability & Safety, Privacy & Security, Inclusiveness, Transparency, Accountability" },
    { f: "Accountability kimde?", b: "Her zaman insanda (geliştirici/organizasyon)" },
    { f: "Knowledge cutoff", b: "Model eğitim verisinin bittiği tarih. Yeni API'leri bilmeyebilir." },
    { f: "@workspace", b: "Tüm proje ve kod tabanı hakkında soru sormak için kullanılan chat participant" },
    { f: "@terminal", b: "Terminal ve shell komutlarıyla ilgili chat participant" },
    { f: "@vscode", b: "VS Code ayarları ve komutları hakkında chat participant" },
    { f: "/explain · /fix · /tests · /doc", b: "Açıkla · Düzelt · Test üret · Dokümantasyon ekle" },
    { f: "/clear", b: "Sohbeti temizler. Eski context'in yeni cevabı yanıltmasını önler." },
    { f: "#codebase", b: "Workspace genelinde ilgili kodu arayıp context'e ekleyen chat variable" },
    { f: "Ask vs Edit vs Agent", b: "Ask: soru-cevap · Edit: seçili working set'te düzenleme · Agent: otonom, terminal + tools + iterate" },
    { f: "MCP", b: "Model Context Protocol. LLM'i dış araç ve verilere bağlayan açık standart (tools, resources, prompts)." },
    { f: ".vscode/mcp.json", b: "Workspace MCP server yapılandırması" },
    { f: "Sub-agent", b: "İzole context'te alt görev çalıştırır, ana context window'u temiz tutar" },
    { f: "Copilot coding agent", b: "Issue'yu Copilot'a assign edersin. Actions ortamında çalışır, copilot/ branch'i ve draft PR açar." },
    { f: "copilot-setup-steps.yml", b: "Coding agent'ın ortamını (bağımlılıklar vb.) hazırlayan workflow dosyası" },
    { f: "Copilot code review", b: "Sadece 'Comment' review bırakır. Approve etmez, required approvals'a sayılmaz." },
    { f: ".github/copilot-instructions.md", b: "Repo geneli custom instructions" },
    { f: "*.instructions.md + applyTo", b: "Path-specific talimatlar. applyTo glob ile hangi dosyalara uygulanacağı belirlenir." },
    { f: "*.prompt.md", b: "Prompt files. .github/prompts altında tutulur, chat'te /isim ile çağrılır." },
    { f: "Copilot Spaces", b: "Repo, dosya, issue ve notlarla Copilot'u belirli bir context'e ground eden, paylaşılabilir alanlar" },
    { f: "GitHub Spark", b: "Doğal dille micro app oluşturma ve yayınlama aracı" },
    { f: "Copilot CLI kurulum", b: "npm install -g @github/copilot (Node 22+), sonra copilot ve /login" },
    { f: "copilot -p", b: "Programmatic (non-interactive) mod. --allow-tool / --deny-tool ile birlikte kullanılır." },
    { f: "--continue / --resume", b: "Son oturuma devam et / listeden bir oturum seç" },
    { f: "/delegate (CLI)", b: "İşi Copilot coding agent'a devreder (PR açılır)" },
    { f: "gh copilot suggest / explain", b: "Eski gh extension'ı (kaldırıldı). suggest komut önerir, explain bir komutu açıklar." },
    { f: "GET /orgs/{org}/copilot/billing/seats", b: "Org'daki tüm Copilot seat'lerini ve son aktiviteyi listeler" },
    { f: "Seat kaldırma", b: "DELETE .../selected_users ile kaldırılır. Fatura dönemi sonuna kadar pending cancellation olur." },
    { f: "Audit log'da OLMAYAN", b: "Prompt ve öneri içerikleri" },
    { f: "Enterprise policy", b: "Enforce edilirse tüm org'ları bağlar. Diğer seçenek: 'Let organizations decide'" },
    { f: "Suggestion lifecycle", b: "Context → Prompt → Proxy (pre-filter) → LLM → Post-processing → IDE" },
    { f: "Proxy pre-filters", b: "Toxicity, relevance, prompt injection" },
    { f: "Post-processing", b: "Toxicity, güvenlik kontrolleri, public code filter (~150 karakter), PII" },
    { f: "Inline completion context", b: "Aktif dosya (imleç öncesi/sonrası) + açık sekmeler (neighboring tabs)" },
    { f: "Data retention (IDE completion)", b: "Prompt ve öneri, öneri döndükten sonra saklanmaz" },
    { f: "Business/Enterprise eğitim", b: "Müşteri kodu model eğitiminde KULLANILMAZ" },
    { f: "4S", b: "Single, Specific, Short, Surround" },
    { f: "Zero-shot vs Few-shot", b: "Örneksiz doğrudan görev / birkaç örnek verip pattern'i takip ettirmek" },
    { f: "Chain-of-thought", b: "Modelden adım adım düşünüp plan çıkarmasını istemek" },
    { f: "Content exclusions", b: "Business/Enterprise. Repo/org/enterprise seviyesinde. Context'te kullanılmaz, inline öneri gelmez." },
    { f: "Exclusion gecikmesi", b: "30 dakikaya kadar sürebilir. IDE reload ile hızlanır." },
    { f: ".copilotignore", b: "YOKTUR. Sık kullanılan bir çeldiricidir." },
    { f: "github.copilot.enable", b: "Dil bazında completion aç/kapa: { \"*\": true, \"markdown\": false }" },
    { f: "Public code filter", b: "Blocked: eşleşen öneri gizlenir · Allowed: code referencing ile kaynak ve lisans gösterilir" },
    { f: "IP indemnity", b: "Business/Enterprise. Genelde public code filter'ın Blocked olması şartı vardır." },
    { f: "Copilot Autofix", b: "Code scanning uyarılarını düzeltir. GitHub Advanced Security / Code Security özelliğidir." },
    { f: "Copilot logları (VS Code)", b: "Output panel → GitHub Copilot, Collect Diagnostics komutu" },
    { f: "Next Edit Suggestions (NES)", b: "İmlecin olduğu yer dışında bir sonraki muhtemel düzenlemeyi önerir" }
  ]
};
