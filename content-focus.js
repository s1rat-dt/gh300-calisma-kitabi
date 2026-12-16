// Practice Assessment sonrası odak içerik: d5 (Verimlilik), d6 (Gizlilik/Güvenlik), d2 (Özellikler/CLI/Yönetim).
// Bölümler ve sorular SADECE SONA eklenir (ilerleme index'e bağlı).
(() => {
  const B = window.BOOK;
  const ch = (id) => B.chapters.find((c) => c.id === id);
  const sec = (id, h, body) => ch(id).sections.push({ h, body });
  const trap = (id, ...t) => ch(id).traps.push(...t);

  // ---------- Yeni okuma bölümleri ----------
  sec("d5", "🎯 Pratik sınav dersleri: doğru aracı seç", `
    <p>Yeni sınav uzun senaryolar soruyor ve <b>en dar, en doğru aracı</b> seçmeni bekliyor.</p>
    <table>
      <tr><th>İhtiyaç</th><th>Doğru araç</th></tr>
      <tr><td>Sadece seçili metodu belgelemek, değişikliği editörde diff olarak görmek</td><td><b>Inline Chat</b> (Ctrl/Cmd+I) + <code>/doc</code></td></tr>
      <tr><td>Kodu açıklatmak, dosyayı değiştirmeden</td><td>Ask modu / <code>/explain</code></td></tr>
      <tr><td>Çok adımlı işi önce planlamak</td><td>Plan modu</td></tr>
      <tr><td>Birden çok dosyayı otonom değiştirmek, komut çalıştırmak</td><td>Agent modu</td></tr>
      <tr><td>PR'ı branch'e dokunmadan incelemek</td><td><b>Copilot code review</b> (reviewer olarak iste)</td></tr>
      <tr><td>PR branch'inde değişiklik yaptırmak</td><td>PR yorumunda <code>@copilot</code> mention</td></tr>
      <tr><td>Mevcut sohbet bağlamıyla işi cloud agent'a devretmek</td><td>Aynı sohbette kısa bir <code>/task</code> (veya delegate) prompt'u</td></tr>
    </table>
    <p><b>Test üretimi:</b> Copilot Chat <code>/tests</code> ile test kodu <b>önerir</b>. Testleri kendisi <b>otomatik çalıştırmaz</b> (Ask modunda). Çalıştırmak, sonucu yorumlamak ve kapsamı kontrol etmek sana düşer. Dış bağımlılıklar (HTTP, DB, saat) için <b>mock/stub</b> iste. Edge case'leri (null, boş, sınır değer, hata yolu) açıkça prompt'a yaz.</p>
    <p><b>Testler geçti = güvenli değil.</b> Fonksiyonel testler davranışı doğrular. SQL injection, hard-coded secret, eksik yetki kontrolü gibi açıklar testlerden geçebilir. Bunun için CodeQL/code scanning, secret scanning ve insan review gerekir.</p>
    <p><b>PR summary:</b> Otomatik <b>yenilenmez</b>. Son commit'ten sonra yeniden üret, oku, düzelt, sonra kaydet.</p>
    <p><b>Bağlam hijyeni:</b> Yeni API ile çalışırken eski (legacy) dosyayı kapat, sadece ilgili güncel dosyayı açık tut. Açık sekmeler bağlama girer ve eski kalıpları önerir.</p>`);

  sec("d5", "🧪 Dokümantasyon ve refactor kalıpları", `
    <ul>
      <li><b>/doc</b>: seçili fonksiyon için doc comment (JSDoc, XML doc, docstring) üretir. En iyi Inline Chat'te çalışır.</li>
      <li><b>README / mimari doküman</b>: Chat view'da <code>#codebase</code> veya <code>@workspace</code> ile proje bağlamı ver, çıktıyı dosyaya kendin yaz/düzenle.</li>
      <li><b>Legacy kod</b>: Önce <code>/explain</code> ile anla. Sonra testlerle davranışı sabitle (characterization tests). En son refactor et.</li>
      <li><b>Commit mesajı</b>: Source Control panelindeki ✨ ile üretilir, sadece o commit'i anlatır. PR açıklamasını güncellemez.</li>
      <li><b>Boilerplate / tekrar eden kod</b>: comment + kısmi kod satırıyla inline completion. Birden fazla öneri arasında <b>Alt/Option + ] / [</b> ile gezin.</li>
      <li><b>Prompt kalitesi</b>: Hedef, dil/framework, kısıtlar, örnek giriş/çıkış. Büyük işi küçük adımlara böl.</li>
    </ul>`);

  sec("d6", "🎯 Pratik sınav dersleri: gizlilik ve korumalar", `
    <ul>
      <li><b>Hangi exclusion geçerli?</b> VS Code'da <b>Copilot status bar ikonunun üzerine gel (hover)</b>. Dosya hariç tutulduysa ikon bunu ve kaynağını gösterir.</li>
      <li><b>Pattern semantiği:</b> <code>"*": ["**/.env"]</code> her repo, hatta Git olmayan klasörler için de tüm .env dosyaları demektir. <code>/.env</code> sadece kökteki dosyadır. <code>**/secrets/**</code> bir klasörün tamamıdır.</li>
      <li><b>Regüle/hassas veri:</b> Gerçek kayıtları prompt'a veya bağlama koyma. <b>Sentetik veri</b> üret (edge case'i koruyarak), export dosyasını <b>kapat/bağlamdan çıkar</b>, üretilen kodu review ve test et.</li>
      <li><b>BYOK</b> veriyi GitHub dışına değil <b>seçtiğin sağlayıcıya</b> gönderir. Yani veri yine iletilir. Sağlayıcının terms ve data-handling politikasını incele. Web search'ü kapatmak eklenen dosyaları korumaz.</li>
      <li><b>Code referencing:</b> Public code policy <b>Allowed</b> ise eşleşmeler kaynak ve lisansla gösterilir. Kullanmadan önce <b>lisansı incele</b>. Blocked ise öneri hiç gösterilmez.</li>
      <li><b>Dil bazlı kapatma:</b> <code>"github.copilot.enable": {"*": false, "yaml": true}</code> her şeyi kapatır, sadece YAML'ı açık bırakır.</li>
      <li><b>Safety filtreleri:</b> Content ve code safety filtreleri zararlı içeriği ve hard-coded credential gibi güvensiz önerileri gizler. Yine de bu bir garanti değildir. Secret scanning ve review devam eder.</li>
      <li><b>Exclusion etkisi:</b> Hariç tutulan dosya inline öneri almaz ve chat bağlamına girmez. Policy değişikliği ~30 dk içinde yayılır, IDE reload hızlandırır.</li>
    </ul>`);

  sec("d2", "🎯 Pratik sınav dersleri: yönetim ve CLI", `
    <p><b>Policy hiyerarşisi:</b> Enterprise policy <b>Enabled/Disabled everywhere</b> ise org'lar değiştiremez (zorlanır). <b>"Let organizations decide"</b> hiçbir şeyi zorlamaz, karar org admin'e kalır. "Herkeste kapalı olsun" istiyorsan Disabled everywhere seçilir.</p>
    <p><b>Otomatik Copilot code review (ruleset):</b> Belirli repolar için (ör. <code>*-service</code>) <b>organization ruleset</b> oluştur. <b>Target repositories</b> = isim pattern'i, <b>target branches</b> = tüm branch'ler (veya default), kural = "Automatically request Copilot code review". Ruleset <b>Active</b> olmalı. <b>Evaluate</b> modu sadece raporlar, uygulamaz. Repo adını branch pattern'ine yazmak YANLIŞ.</p>
    <p><b>Copilot CLI kurulumu (npm):</b> Node.js <b>22+</b>. Windows'ta ayrıca <b>PowerShell 6+</b> (pwsh). İkisi de gerekir. GitHub CLI bunların yerini tutmaz.</p>
    <p><b>CLI programatik kullanım:</b></p>
    <pre>copilot -p "…" -s --no-ask-user --allow-tool='shell(npm:*)'</pre>
    <ul>
      <li><code>-p/--prompt</code>: etkileşimsiz çalıştır. <code>-s</code>: sadece cevap (oturum metadata'sı yok).</li>
      <li><code>--no-ask-user</code>: netleştirme sorusu sormaz.</li>
      <li><code>--allow-tool='shell(npm:*)'</code>: tüm npm komutları. <code>shell(npm run:*)</code> <code>npm ci</code>'yi kapsamaz. <code>--allow-all</code> gereğinden fazla yetki verir. <code>--deny-tool</code> önceliklidir.</li>
      <li>Etkileşimli oturumda: <code>@dosya</code> dosyayı bağlama ekler, <code>!komut</code> shell'i doğrudan çalıştırır, <code>/cwd</code> dizin değiştirir, <code>/model</code>, <code>/delegate</code> cloud agent'a devreder.</li>
    </ul>
    <p><b>Org ayarlarına gitmek:</b> Profil menüsü → <b>Your organizations</b> → org → Settings → Copilot.</p>`);

  trap("d5",
    "PR'ı sadece incelet, branch'e dokunmasın deniyorsa doğru cevap Copilot code review. @copilot mention değişiklik yapar.",
    "Seçili metodu belgele ve editörde göster deniyorsa doğru cevap Inline Chat. Plan, Ask veya Explain değil.",
    "Copilot Chat testleri otomatik çalıştırmaz. Test kodu önerir.",
    "Testlerin geçmesi kodun güvenli olduğunu kanıtlamaz.",
    "PR summary otomatik güncellenmez. Son commit'ten sonra yeniden üret ve gözden geçir.",
    "Legacy dosya açık kalırsa Copilot eski API'yi önerir. Sadece ilgili güncel dosyayı açık tut."
  );
  trap("d6",
    "BYOK veriyi korumaz, sadece başka bir sağlayıcıya yönlendirir. Doğru çözüm sentetik veri kullanmak ve dosyayı bağlamdan çıkarmak.",
    "Hangi exclusion uygulanıyor sorusunun cevabı: Copilot status ikonuna hover.",
    "Web search'ü kapatmak, bağlama eklenen dosyadaki veriyi korumaz.",
    "Allowed + code reference durumunda kodu kullanmadan önce lisansı incele."
  );
  trap("d2",
    "\"Let organizations decide\" hiçbir şeyi zorlamaz. Zorlamak için Enabled/Disabled everywhere seçilir.",
    "Ruleset Evaluate modunda uygulanmaz. Repo pattern'i branch hedefine değil, repository hedefine yazılır.",
    "Windows'ta CLI için PowerShell 6+ VE Node 22+ gerekir.",
    "shell(npm run:*) ifadesi npm ci ve npm test komutlarını kapsamaz. Doğrusu shell(npm:*)."
  );
  ch("d5").summary.push("Sınav en dar doğru aracı sorar: seçili kod → Inline Chat. Sadece review → Copilot code review. Değişiklik → @copilot veya agent.");
  ch("d6").summary.push("Hassas veri → sentetik veri ve bağlamdan çıkarma. BYOK verinin iletilmesini engellemez. Exclusion'ı görmek için status ikonuna hover.");

  // ---------- Yeni senaryo soruları ----------
  B.questions.push(
    // d5: Productivity
    { d: "d5", q: "You use GitHub Copilot in VS Code. You need to generate documentation comments for only the selected method and review the proposed edits directly in the editor before accepting them. What should you use?", o: ["Inline Chat with /doc", "Ask mode in the Chat view", "Plan mode", "The Explain code action"], a: 0, e: "Inline Chat seçime odaklanır ve değişikliği editörde diff olarak gösterir. Ask/Explain açıklar, Plan planlar." },
    { d: "d5", q: "You need GitHub Copilot to provide review feedback on a pull request. The pull request branch must NOT be modified. What should you do?", o: ["Request a review from Copilot as a reviewer", "Mention @copilot in a pull request comment", "Assign the linked issue to Copilot", "Run Copilot agent mode on the branch"], a: 0, e: "Copilot code review yorum bırakır, branch'i değiştirmez. @copilot mention cloud agent'ı çalıştırıp commit atar." },
    { d: "d5", q: "A developer asks Copilot Chat (Ask mode) to create unit tests for a service. What should the developer expect?", o: ["Copilot suggests test code that the developer must run and validate", "Copilot runs the tests and reports coverage automatically", "Copilot merges tests into main", "Copilot guarantees full branch coverage"], a: 0, e: "Chat test kodu önerir. Çalıştırma, doğrulama ve kapsam kontrolü geliştiricide." },
    { d: "d5", q: "Copilot generated a function and all functional tests pass. What is the most accurate conclusion?", o: ["The code meets functional tests but may still contain security vulnerabilities", "The code is secure because tests pass", "The code needs no human review", "The code is free of licensing concerns"], a: 0, e: "Fonksiyonel testler güvenliği kanıtlamaz. Code scanning ve review gerekir." },
    { d: "d5", q: "You are migrating code to a new API version. Copilot keeps suggesting deprecated calls. A legacy file using the old API is open in another tab. What should you do?", o: ["Close the legacy file and keep only the relevant current-API file open", "Open more legacy files for context", "Disable Copilot for the language", "Switch to a larger model only"], a: 0, e: "Açık sekmeler bağlama girer. Eski dosyayı kapat, ilgili güncel dosyayı açık tut." },
    { d: "d5", q: "You discussed a refactoring plan in Copilot Chat and now want the Copilot cloud agent to implement it in a pull request, reusing the conversation context. What should you do?", o: ["Use the current chat and send a concise /task (delegate) prompt", "Start a new chat and paste the whole plan", "Create a blank issue and assign it to Copilot", "Run copilot -p in CI"], a: 0, e: "Mevcut sohbetten delegate etmek konuşma bağlamını cloud agent'a aktarır." },
    { d: "d5", q: "You need tests for a class that calls an external payment API. Tests must be fast and deterministic. What should you ask Copilot to do?", o: ["Generate unit tests that mock the payment API client", "Generate tests that call the live payment API", "Generate tests with random sleeps", "Skip tests for external calls"], a: 0, e: "Dış bağımlılıkları mock'lamak hızlı ve deterministik test sağlar." },
    { d: "d5", q: "Which prompt is MOST likely to produce useful edge-case tests with Copilot?", o: ["\"/tests for parseDate: include null, empty string, invalid format, leap day and timezone boundary cases\"", "\"write tests\"", "\"make it better\"", "\"test everything quickly\""], a: 0, e: "Spesifik edge case listesi daha iyi test üretir." },
    { d: "d5", q: "You must understand an undocumented legacy module before refactoring it safely. Which sequence is BEST?", o: ["/explain → add characterization tests → refactor in small steps", "Refactor → write tests later", "Delete and regenerate with agent mode", "Ask Copilot to rewrite in another language"], a: 0, e: "Önce anla, davranışı testle sabitle, sonra küçük adımlarla refactor et." },
    { d: "d5", q: "You need a README describing the architecture of the whole repository. Which approach gives Copilot the right context?", o: ["Use Chat with #codebase (or @workspace) and review the output", "Use inline completion inside one file", "Use /fix on README.md", "Use the commit message generator"], a: 0, e: "Repo genelini anlatmak için codebase bağlamı gerekir." },
    { d: "d5", q: "Additional commits were pushed after a Copilot PR summary was generated. What should the author do?", o: ["Regenerate the summary after the final commit, review it, then save", "Keep the old summary; it updates automatically", "Use a Copilot commit message as the PR description", "Delete the description"], a: 0, e: "PR summary otomatik yenilenmez." },
    { d: "d5", q: "Copilot shows an inline suggestion that is close but not ideal. How can you view alternative suggestions in VS Code?", o: ["Use Alt/Option + ] and [ (or hover toolbar arrows) to cycle suggestions", "Press Esc twice", "Restart VS Code", "Open Settings JSON"], a: 0, e: "Alternatif öneriler arasında ok/kısayollarla gezilir." },
    { d: "d5", q: "Which TWO actions improve developer productivity with Copilot while keeping quality? (Choose two.)", o: ["Break large tasks into smaller, specific prompts", "Review and run tests on generated code", "Accept all suggestions without reading", "Keep many unrelated files open for context"], a: [0, 1], e: "Küçük, net prompt'lar ve doğrulama verimliliği ve kaliteyi birlikte artırır." },
    { d: "d5", q: "You want Copilot to refactor a large function into smaller functions across two files and update callers, with you approving each change. Which mode fits best?", o: ["Agent (or Edit) mode with review of each proposed change", "Ask mode", "Ghost text only", "PR summary"], a: 0, e: "Çok dosyalı değişiklik Edit/Agent modunun işi. Değişiklikler onaylanarak uygulanır." },
    { d: "d5", q: "What is the main purpose of the Source Control ✨ commit message generation?", o: ["Describe the staged changes of a single commit", "Update the pull request description", "Generate release notes for all tags", "Approve the pull request"], a: 0, e: "Commit mesajı sadece o commit'i anlatır." },
    { d: "d5", q: "A test generated by Copilot passes but asserts the wrong expected value (it mirrors the buggy implementation). What does this illustrate?", o: ["Generated tests must be validated against requirements, not just the implementation", "Passing tests always mean correct code", "Copilot cannot generate tests", "Tests should be removed"], a: 0, e: "Testler implementasyonu değil gereksinimi doğrulamalı." },
    { d: "d5", q: "You want Copilot to plan a multi-step feature before any file is edited, so you can approve the approach. What should you use?", o: ["Plan mode", "Inline Chat", "/doc", "Ghost text"], a: 0, e: "Plan modu dosyaya dokunmadan önce adımları çıkarır." },
    { d: "d5", q: "Which slash command is used to propose a fix for the selected problematic code?", o: ["/fix", "/doc", "/new", "/clear"], a: 0, e: "/fix seçili koddaki problemi düzeltir." },

    // d6: Privacy & safeguards
    { d: "d6", q: "A defect reproduces only with a local JSON export of regulated production records. You must preserve the edge case and keep regulated data out of Copilot context. What should you do?", o: ["Create synthetic records reproducing the edge case, remove the export from context, then review and test generated code", "Use a BYOK provider and attach the export", "Disable web search and attach the export", "Keep the export open but do not paste it"], a: 0, e: "Sentetik veri edge case'i korur. BYOK veriyi yine gönderir. Açık dosya bağlama girebilir." },
    { d: "d6", q: "In VS Code, you need to determine whether a content exclusion applies to the current file. What should you do?", o: ["Hover over the Copilot status icon in the status bar", "Check .gitignore", "Search for a .copilotignore file", "Open the GitHub billing page"], a: 0, e: "Status ikonuna hover, hariç tutma durumunu gösterir." },
    { d: "d6", q: "You configure Copilot CLI with a BYOK model provider. Data-governance rules require approved processing arrangements. What should you do before sending repository context?", o: ["Review the provider's terms and data-handling policies", "Enable public-code blocking", "Use offline mode only", "Read the GitHub Trust Center"], a: 0, e: "BYOK'ta prompt ve bağlam seçilen sağlayıcıya gider. Onun politikası belirleyicidir." },
    { d: "d6", q: "Which content exclusion entry excludes every .env file in all repositories, including non-Git folders?", o: ["\"*\": [\"**/.env\"]", "\"*\": [\"/.env\"]", "\"repo\": [\".env/**\"]", ".copilotignore with .env"], a: 0, e: "\"*\" tüm yollar, **/.env her derinlikteki .env dosyası. /.env sadece kök." },
    { d: "d6", q: "The public code policy is set to Allowed. Copilot shows a suggestion with a code reference to a public repository. What should the developer do before using it?", o: ["Review the referenced license and attribution requirements", "Ignore it; Allowed means no obligations", "Report it to GitHub Support", "Disable telemetry"], a: 0, e: "Code referencing lisansı gösterir. Uyum geliştiricinin sorumluluğundadır." },
    { d: "d6", q: "You want Copilot completions disabled for all languages except YAML in VS Code. Which setting?", o: ["\"github.copilot.enable\": {\"*\": false, \"yaml\": true}", "\"github.copilot.enable\": {\"yaml\": false}", "\"editor.inlineSuggest.enabled\": true", "\"files.exclude\": {\"**/*.yaml\": true}"], a: 0, e: "Wildcard false, YAML true." },
    { d: "d6", q: "Copilot withholds a suggestion that contains a hard-coded credential. Which safeguard is responsible?", o: ["Content and code safety filters", "Duplicate detection filter only", "Content exclusion", "Branch protection"], a: 0, e: "Safety filtreleri güvensiz kalıpları (hard-coded secret vb.) filtreler." },
    { d: "d6", q: "An admin added content exclusions but a developer still sees suggestions in an excluded file. What should be done first?", o: ["Reload the IDE or wait for policy propagation", "Delete the repository", "Add the file to .gitignore", "Switch to Copilot Free"], a: 0, e: "Policy yayılması ~30 dk. Reload hızlandırır." },
    { d: "d6", q: "Which TWO statements about content exclusion are true? (Choose two.)", o: ["Excluded files are not used as context for suggestions or chat", "It is available on Copilot Business and Enterprise", "It is configured with a .copilotignore file", "It is guaranteed on every Copilot surface including CLI and cloud agent"], a: [0, 1], e: ".copilotignore yoktur. Bazı yüzeylerde desteklenmeyebilir." },
    { d: "d6", q: "A developer disables Copilot web search to protect customer data, then attaches a file containing customer records to the chat. Is the data protected?", o: ["No; attached file contents are still sent as prompt context", "Yes; disabling web search blocks all data transfer", "Yes; files are never sent", "Only if the file is under 1 MB"], a: 0, e: "Web search kapatmak eklenen bağlamı korumaz." },
    { d: "d6", q: "Your company wants to prevent Copilot from suggesting code that matches public code. Which setting?", o: ["Set Suggestions matching public code to Blocked", "Enable content exclusion for all files", "Disable code referencing logs", "Use a BYOK model"], a: 0, e: "Public code matching Blocked eşleşen öneriyi gizler." },
    { d: "d6", q: "Which exclusion pattern excludes an entire directory named secrets at any depth?", o: ["**/secrets/**", "/secrets", "secrets.txt", "*.secrets"], a: 0, e: "**/klasör/** klasörün tüm içeriğini kapsar." },
    { d: "d6", q: "Where can enterprise owners review which content exclusion changes were made and by whom?", o: ["The audit log", "The billing page", "The repository README", "VS Code Output panel"], a: 0, e: "Exclusion değişiklikleri audit log'da izlenir." },
    { d: "d6", q: "A developer pastes a production API key into Copilot Chat to debug an auth error. What is the BEST corrective practice?", o: ["Rotate the key and use placeholders or test credentials in prompts", "Delete the chat and continue", "Disable code referencing", "Ask Copilot to forget the key"], a: 0, e: "Sızan secret döndürülür. Prompt'ta placeholder kullanılır." },
    { d: "d6", q: "Which TWO help reduce the risk of insecure Copilot-generated code reaching production? (Choose two.)", o: ["Code scanning (CodeQL) on pull requests", "Required human review", "Disabling all tests", "Accepting suggestions with the most lines"], a: [0, 1], e: "Otomatik tarama ve insan review birlikte kullanılır." },
    { d: "d6", q: "Copilot produces irrelevant suggestions in a monorepo. Several unrelated files are open. What is the simplest improvement?", o: ["Close unrelated tabs and open only files relevant to the task", "Disable Copilot", "Open all files in the repo", "Lower the font size"], a: 0, e: "Bağlam açık sekmelerden gelir. Az ve ilgili tut." },
    { d: "d6", q: "Copilot Business: are prompts and suggestions from the IDE used to train GitHub's public models by default?", o: ["No", "Yes, always", "Only for public repositories", "Only if telemetry is on"], a: 0, e: "Business/Enterprise verisi model eğitimi için kullanılmaz." },

    // d2: Features, admin, CLI
    { d: "d2", q: "An enterprise owner must ensure that NO organization can enable a Copilot feature. Which enterprise policy setting?", o: ["Disabled everywhere", "Let organizations decide", "No policy", "Enabled everywhere"], a: 0, e: "Disabled everywhere zorlar. Let organizations decide zorlamaz." },
    { d: "d2", q: "You need Copilot code review requested automatically on all branches of every repository named *-service in your org. What should you configure?", o: ["An active org ruleset targeting repositories matching *-service and all branches, with automatic Copilot review", "An org ruleset targeting branches named *-service", "A ruleset in Evaluate mode", "A CODEOWNERS file in each repo"], a: 0, e: "Repo pattern'i repository hedefine yazılır. Ruleset Active olmalı." },
    { d: "d2", q: "Windows workstation: PowerShell 5.1 and Node.js 20. You want to install Copilot CLI with npm. What must you do?", o: ["Upgrade PowerShell to 6+ and Node.js to 22+", "Upgrade Node.js to 22+ only", "Upgrade PowerShell only", "Install GitHub CLI instead"], a: 0, e: "Windows'ta ikisi de gerekir." },
    { d: "d2", q: "In a GitHub Actions step you run Copilot CLI to run npm ci and npm test unattended. Which permission is minimal and sufficient?", o: ["--allow-tool='shell(npm:*)'", "--allow-tool='shell(npm run:*)'", "--allow-all", "No tool permission"], a: 0, e: "npm run:* npm ci'yi kapsamaz. allow-all fazladır." },
    { d: "d2", q: "Which Copilot CLI option outputs only the agent response without session metadata?", o: ["-s", "--no-ask-user", "--allow-all", "/cwd"], a: 0, e: "-s (silent) sadece cevabı yazar." },
    { d: "d2", q: "In an interactive Copilot CLI session, how do you run git status directly without involving the model?", o: ["!git status", "@git status", "/git status", "#git status"], a: 0, e: "! doğrudan shell komutu çalıştırır." },
    { d: "d2", q: "Which Copilot CLI flag prevents the agent from asking clarifying questions in automation?", o: ["--no-ask-user", "-s", "--deny-tool", "--model"], a: 0, e: "--no-ask-user netleştirme sorularını kapatır." },
    { d: "d2", q: "An org has the enterprise policy set to \"Let organizations decide\". Who controls the feature for that org?", o: ["The organization owners", "The enterprise owner only", "Each developer", "GitHub Support"], a: 0, e: "Karar org seviyesine bırakılır." },
    { d: "d2", q: "You want to navigate to your organization's Copilot settings from GitHub.com. Where do you start?", o: ["Profile menu → Your organizations → Settings → Copilot", "Repository → Insights", "Profile → Codespaces", "Marketplace"], a: 0, e: "Org ayarları Your organizations üzerinden açılır." },
    { d: "d2", q: "A ruleset that automatically requests Copilot review is in Evaluate mode. What happens?", o: ["Rule outcomes are reported but not enforced", "Copilot reviews every PR", "PRs are blocked until approved", "The ruleset is deleted"], a: 0, e: "Evaluate sadece raporlar." },
    { d: "d2", q: "Which TWO are true for --deny-tool and --allow-tool in Copilot CLI? (Choose two.)", o: ["--deny-tool takes precedence over --allow-tool", "Patterns such as shell(git:*) scope permissions to a command", "--allow-tool grants permissions only to GitHub MCP", "They only work in interactive mode"], a: [0, 1], e: "Deny önceliklidir. Pattern'ler komut bazında kapsam verir." }
  );
})();
