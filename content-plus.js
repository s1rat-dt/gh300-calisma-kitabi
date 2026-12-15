// Ek içerik: bölüm özetleri, sınav tuzakları ve genişletilmiş soru havuzu.
// Not: Soruları sadece SONA ekle. İlerleme kaydı soru index'ine bağlı.
(() => {
  const B = window.BOOK;
  const extra = {
    d1: {
      summary: [
        "LLM'ler doğruyu bilmez, olasılığa göre tahmin eder. Bu yüzden hallucination, bias, güvensiz kod ve eski bilgi riskleri vardır.",
        "Microsoft'un 6 prensibi: Fairness, Reliability & Safety, Privacy & Security, Inclusiveness, Transparency, Accountability.",
        "Copilot'un ürettiği her kod okunur, test edilir, güvenlik açısından taranır ve review'dan geçer.",
        "Sorumluluk her zaman geliştiricide ve organizasyondadır."
      ],
      traps: [
        "\"Copilot'un kodu GitHub tarafından test edilmiştir\" ifadesi YANLIŞ. Doğrulama senin görevin.",
        "\"Daha büyük model hallucination'ı tamamen engeller\" ifadesi YANLIŞ. Risk azalır ama yok olmaz.",
        "Privacy & Security ile Transparency'yi karıştırma. Transparency, sistemin nasıl çalıştığının anlaşılır olmasıdır."
      ]
    },
    d2: {
      summary: [
        "Tetikleme yolları: inline suggestion, Next Edit Suggestions, inline chat (Ctrl/Cmd+I), Chat view, CLI ve agent mode.",
        "@ participant, / slash command, # context variable. En sık çıkanlar: @workspace, /tests, /fix, #codebase.",
        "Modlar: Ask (değiştirmez), Edit (working set'i düzenler), Agent (otonom, terminal ve tools kullanır). MCP açık bir standarttır, .vscode/mcp.json ile yapılandırılır.",
        "Coding agent: issue'yu Copilot'a assign edersin, Actions ortamında çalışır ve draft PR açar. Code review sadece Comment bırakır.",
        "Instructions dosyaları: copilot-instructions.md, *.instructions.md (applyTo), *.prompt.md.",
        "Copilot CLI: npm i -g @github/copilot, copilot -p, --allow-tool, --resume/--continue.",
        "Org tarafı: policy, audit log (prompt içeriği yok) ve REST API ile seat yönetimi (/copilot/billing/seats)."
      ],
      traps: [
        "Copilot code review bir PR'ı APPROVE edemez ve required reviewers sayısına dahil edilmez.",
        "Edit mode sadece senin seçtiğin working set'i değiştirir. Dosyaları kendisi bulan Agent mode'dur.",
        "Seat kaldırma anında olmaz. Fatura dönemi sonuna kadar pending cancellation durumunda kalır.",
        "Audit log'da kullanıcıların prompt veya öneri içerikleri bulunmaz.",
        "Enterprise policy enforce edilmişse org owner bunu değiştiremez."
      ]
    },
    d3: {
      summary: [
        "Yaşam döngüsü: Context, ardından Prompt, Proxy (pre-filter), LLM, Post-processing ve IDE.",
        "Inline completion context'i: aktif dosya (imleç öncesi ve sonrası) ve açık sekmeler.",
        "Proxy toxicity, relevance ve prompt injection kontrolü yapar. Post-processing ise toxicity, güvenlik ve ~150 karakterlik public code eşleşmesine bakar.",
        "Business/Enterprise kodu model eğitiminde kullanılmaz. IDE completion prompt'ları saklanmaz. Veri TLS ile şifrelenir."
      ],
      traps: [
        "Copilot tüm repo veya organizasyon kodunu otomatik olarak inline context'e almaz.",
        "Public code filter post-processing aşamasındadır. Prompt modele gitmeden önce çalışmaz.",
        "\"Copilot öneriyi çalıştırıp doğrular\" ifadesi YANLIŞ (agent mode'da bile son doğrulama insana aittir)."
      ]
    },
    d4: {
      summary: [
        "İyi bir prompt hedef, context, kısıtlar, örnekler ve çıktı formatı içerir.",
        "4S: Single, Specific, Short, Surround.",
        "Zero-shot örneksizdir. Few-shot örneklerle pattern öğretir. Chain-of-thought adım adım düşündürür. Role prompting rol verir.",
        "Chat geçmişi context'tir. Konu değiştiğinde /clear kullan veya yeni thread aç."
      ],
      traps: [
        "Tutarlı ve özel bir format istiyorsan cevap genelde few-shot'tır, zero-shot değil.",
        "\"Daha uzun prompt her zaman daha iyidir\" ifadesi YANLIŞ. Spesifik ve odaklı olan prompt daha iyidir.",
        "Alakasız açık sekmeler inline önerilerin kalitesini düşürür."
      ]
    },
    d5: {
      summary: [
        "Kod üretimi, refactor, dokümantasyon (/doc), dil çevirisi, regex ve SQL.",
        "Yeni kod tabanını öğrenmek (@workspace /explain), context switching'i azaltmak, sample data üretmek, legacy modernizasyon.",
        "/tests ile unit test yazdırmak, edge case'leri sormak, assertion önerileri almak.",
        "Güvenlik ve performans incelemesi istemek. Copilot Autofix ise GitHub Advanced Security / Code Security özelliğidir."
      ],
      traps: [
        "Copilot'un ürettiği testlerin kapsamını da sen kontrol etmelisin. Testler yanlış davranışı da 'doğru' kabul edebilir.",
        "Gerçek production verisini prompt'a koyma. Sentetik veri ürettir.",
        "Autofix'i Copilot lisansıyla değil, code scanning ile ilişkilendir."
      ]
    },
    d6: {
      summary: [
        "Content exclusion Business/Enterprise özelliğidir. Repo, org ve enterprise seviyesinde path veya glob ile tanımlanır.",
        "Excluded dosya context'te kullanılmaz ve içinde inline öneri gelmez. Yansıması 30 dakikayı bulabilir, IDE reload hızlandırır.",
        "Public code filter Blocked ise eşleşen öneri gizlenir. Allowed ise code referencing kaynak ve lisansı gösterir.",
        "Dil bazında kapatmak için github.copilot.enable kullanılır. Sorun giderirken Output → GitHub Copilot loglarına bak.",
        "Kabul edilen öneri senin sorumluluğundadır. Business/Enterprise'da IP indemnity vardır."
      ],
      traps: [
        ".copilotignore diye bir dosya YOKTUR.",
        "Content exclusion her yüzeyde garanti değildir. Bazı yüzeylerde (CLI, coding agent, IDE agent/edit mode) desteklenmeyebilir.",
        "Free ve Pro planlarda content exclusion yoktur.",
        ".gitignore'a eklemek Copilot exclusion SAĞLAMAZ."
      ]
    }
  };
  B.chapters.forEach((c) => Object.assign(c, extra[c.id]));

  B.questions.push(
    // ---------- D1 ----------
    { d: "d1", q: "Which TWO are risks of using generative AI for coding? (Choose two.)", o: ["Suggestions may contain security vulnerabilities", "Suggestions are always licensed under MIT", "Output may reflect biases in training data", "Suggestions are guaranteed to compile"], a: [0, 2], e: "Güvenlik açıkları ve bias gerçek risklerdir. Lisans ve derlenme garantisi yoktur." },
    { d: "d1", q: "Which principle focuses on ensuring AI systems empower everyone and are accessible?", o: ["Inclusiveness", "Accountability", "Reliability & Safety", "Transparency"], a: 0, e: "Inclusiveness: herkesi kapsayan ve erişilebilir sistemler." },
    { d: "d1", q: "What does 'human in the loop' mean for Copilot usage?", o: ["A human must review and decide whether to accept AI output", "Copilot calls a human expert for each request", "Only managers can use Copilot", "AI reviews human code"], a: 0, e: "Kararı ve doğrulamayı insan verir." },
    { d: "d1", q: "Copilot generates a function that uses a hard-coded password. What should you do?", o: ["Accept it; Copilot knows best", "Replace it with a secure secret management approach and review the code", "Commit it and fix later", "Disable Copilot permanently"], a: 1, e: "Secret'ları koddan çıkar, secret manager veya environment variable kullan ve kodu review et." },
    { d: "d1", q: "Which principle ensures that a system performs consistently and safely under expected and unexpected conditions?", o: ["Fairness", "Reliability & Safety", "Inclusiveness", "Privacy & Security"], a: 1, e: "Reliability & Safety." },
    { d: "d1", q: "Why should AI-generated code go through the same code review process as human code?", o: ["Because AI code can contain bugs, vulnerabilities and licensing issues", "Because GitHub requires it by license", "To slow down development", "It shouldn't; AI code is pre-reviewed"], a: 0, e: "AI çıktısı hatalı olabilir. Normal kalite kapıları aynen uygulanmalıdır." },
    { d: "d1", q: "Which TWO actions help operate Copilot responsibly? (Choose two.)", o: ["Understand code before accepting it", "Share production secrets in prompts for better context", "Run tests and security scans on generated code", "Turn off all linters"], a: [0, 2], e: "Kodu anlamak, test etmek ve güvenlik taraması yapmak sorumlu kullanımın parçasıdır." },
    { d: "d1", q: "An AI tool gives different answers to the same prompt. This is because LLMs are:", o: ["Broken", "Non-deterministic / probabilistic", "Rule-based", "Connected to the internet"], a: 1, e: "LLM çıktısı olasılıksaldır (non-deterministic)." },
    { d: "d1", q: "A model trained mostly on English comments performs worse for other languages. Which harm category is this closest to?", o: ["Fairness / bias", "Latency", "Accountability", "Licensing"], a: 0, e: "Eğitim verisi dengesizliği fairness ve bias sorunudur." },
    { d: "d1", q: "What is the best response when Copilot produces code you do not understand?", o: ["Accept it if tests pass", "Ask Copilot Chat to /explain it and verify before accepting", "Ignore and commit", "Report it as a bug to GitHub"], a: 1, e: "Anlamadığın kodu kabul etme. /explain ile anla ve doğrula." },
    { d: "d1", q: "Which is a limitation of Copilot regarding up-to-date information?", o: ["It always uses the latest library versions", "It may suggest outdated APIs due to training cutoff", "It downloads docs for every suggestion", "It refuses old APIs"], a: 1, e: "Knowledge cutoff nedeniyle eski API önerebilir." },
    { d: "d1", q: "Which principle requires that people remain responsible for how AI systems are used?", o: ["Accountability", "Transparency", "Fairness", "Inclusiveness"], a: 0, e: "Accountability." },
    { d: "d1", q: "Overreliance on AI is BEST mitigated by:", o: ["Using AI only at night", "Critical thinking, reviewing and testing outputs", "Using more AI tools", "Disabling chat history"], a: 1, e: "Eleştirel düşünme, review ve test." },
    // ---------- D2 ----------
    { d: "d2", q: "Which TWO are valid ways to trigger Copilot in VS Code? (Choose two.)", o: ["Typing code or a comment to get inline suggestions", "Pressing Ctrl/Cmd+I for inline chat", "Right-click → Format Document", "Running git commit"], a: [0, 1], e: "Inline suggestion ve inline chat Copilot'u tetikler." },
    { d: "d2", q: "Which shortcut shows the next alternative inline suggestion in VS Code (Windows)?", o: ["Alt+]", "Ctrl+Z", "Shift+Tab", "F5"], a: 0, e: "Alt+] sonraki, Alt+[ önceki öneriyi gösterir." },
    { d: "d2", q: "What are Next Edit Suggestions (NES)?", o: ["Suggestions predicting your next edit location and content, not only at the cursor", "A billing feature", "PR summaries", "Copilot CLI history"], a: 0, e: "NES, bir sonraki muhtemel düzenlemeyi (yer ve içerik) tahmin eder." },
    { d: "d2", q: "Which chat participant helps with shell commands in the integrated terminal?", o: ["@terminal", "@workspace", "@github", "@azure"], a: 0, e: "@terminal." },
    { d: "d2", q: "Which slash command proposes a fix for problems in selected code?", o: ["/fix", "/new", "/doc", "/help"], a: 0, e: "/fix." },
    { d: "d2", q: "Which chat variable references only the code currently selected in the editor?", o: ["#selection", "#codebase", "#file", "#problems"], a: 0, e: "#selection seçili kodu ekler." },
    { d: "d2", q: "Which TWO are characteristics of Agent mode? (Choose two.)", o: ["Determines relevant files on its own", "Can run terminal commands (with approval) and iterate on errors", "Cannot modify files", "Only works on github.com"], a: [0, 1], e: "Agent mode dosyaları kendisi bulur, komut çalıştırır ve hatalara göre iterate eder." },
    { d: "d2", q: "What do MCP servers expose to Copilot?", o: ["Tools, resources and prompts", "Only themes", "Billing data only", "Git hooks"], a: 0, e: "MCP primitives: tools, resources, prompts." },
    { d: "d2", q: "An organization wants to restrict which MCP servers developers can use with Copilot. Where is this controlled?", o: ["Copilot policies at organization/enterprise level", "In each user's .bashrc", "Via .gitignore", "It cannot be controlled"], a: 0, e: "MCP kullanımı org/enterprise policy ile yönetilir." },
    { d: "d2", q: "Where does Copilot coding agent run its work?", o: ["On the developer's laptop", "In an ephemeral development environment powered by GitHub Actions", "In GitHub Pages", "Inside the browser only"], a: 1, e: "Coding agent GitHub Actions tabanlı geçici bir ortamda çalışır." },
    { d: "d2", q: "How do you give feedback to Copilot coding agent on its pull request?", o: ["Leave PR review comments mentioning @copilot", "Email GitHub support", "Close and reopen the issue", "Edit the Actions logs"], a: 0, e: "PR'a yorum yazarak (@copilot) yönlendirirsin." },
    { d: "d2", q: "Which TWO statements about Copilot code review are correct? (Choose two.)", o: ["It can be requested as a reviewer on a pull request", "It can be configured to review automatically via rulesets", "It can merge the PR", "It counts as a required approval"], a: [0, 1], e: "Reviewer olarak istenebilir ve ruleset ile otomatik hale getirilebilir. Merge veya approve yapmaz." },
    { d: "d2", q: "How can you customize the standards Copilot code review uses?", o: ["Add guidance in copilot-instructions.md or path-specific *.instructions.md files", "Edit CODEOWNERS", "Change the repo license", "It is not customizable"], a: 0, e: "Code review, instructions dosyalarındaki talimatları kullanır." },
    { d: "d2", q: "What front-matter property scopes a *.instructions.md file to specific paths?", o: ["applyTo", "include", "paths", "scope"], a: 0, e: "applyTo glob'u." },
    { d: "d2", q: "Which TWO surfaces can generate a pull request summary with Copilot? (Choose two.)", o: ["The PR description editor on github.com", "Copilot Chat on github.com", "git log", "Dependabot"], a: [0, 1], e: "PR açıklama editöründeki Copilot butonu ve github.com'daki Copilot Chat özet üretebilir." },
    { d: "d2", q: "What is the role of the 'Premium requests' allowance?", o: ["It meters usage of features/models such as chat, agent mode, coding agent and premium models", "It limits git pushes", "It counts GitHub Actions minutes", "It is a storage quota"], a: 0, e: "Premium request'ler chat, agent ve premium model kullanımını ölçer. Modellerin multiplier değerleri vardır." },
    { d: "d2", q: "In Copilot CLI, how do you resume a previous session interactively?", o: ["copilot --resume", "copilot --old", "copilot /restart", "copilot -p resume"], a: 0, e: "--resume bir oturum seçtirir. --continue en son oturuma devam eder." },
    { d: "d2", q: "In Copilot CLI interactive mode, how do you include a specific file in context?", o: ["@path/to/file", "#file:path", "!file", "$file"], a: 0, e: "@ ile dosya eklenir. ! ise shell komutu çalıştırır." },
    { d: "d2", q: "What does Copilot CLI ask the first time you start it in a new folder?", o: ["Whether you trust the files in that directory", "Your credit card", "Your SSH key", "Nothing"], a: 0, e: "Klasöre güven (trust) onayı istenir." },
    { d: "d2", q: "Which CLI flag prevents Copilot CLI from ever using a specific tool, even if other tools are allowed?", o: ["--deny-tool", "--block", "--no-tool", "--safe"], a: 0, e: "--deny-tool, --allow-tool'a göre önceliklidir." },
    { d: "d2", q: "Which TWO tasks are good fits for Copilot CLI? (Choose two.)", o: ["Generating a shell script to batch-rename files", "Explaining a complex git command", "Replacing your OS kernel", "Paying invoices"], a: [0, 1], e: "Script üretmek ve komut açıklamak CLI'ın tipik kullanımlarıdır." },
    { d: "d2", q: "Which REST call adds Copilot seats for specific users in an organization?", o: ["POST /orgs/{org}/copilot/billing/selected_users", "PUT /orgs/{org}/members/{user}", "POST /user/copilot", "PATCH /orgs/{org}/copilot"], a: 0, e: "POST .../copilot/billing/selected_users." },
    { d: "d2", q: "Which endpoint returns Copilot seat details for a single organization member?", o: ["GET /orgs/{org}/members/{username}/copilot", "GET /users/{username}", "GET /orgs/{org}/copilot/user", "GET /copilot/{username}"], a: 0, e: "GET /orgs/{org}/members/{username}/copilot." },
    { d: "d2", q: "Which TWO events would you expect in the organization audit log for Copilot? (Choose two.)", o: ["A Copilot seat was assigned to a user", "A Copilot policy setting was changed", "The text of a developer's chat prompt", "Each accepted inline suggestion's code"], a: [0, 1], e: "Seat ve policy değişiklikleri loglanır. Prompt veya öneri içeriği loglanmaz." },
    { d: "d2", q: "Where can a developer select a different AI model for Copilot Chat?", o: ["The model picker in the chat view (if enabled by policy)", "In git config", "Only GitHub support can change it", "In package.json"], a: 0, e: "Chat'teki model seçicisi kullanılır. Org policy bazı modelleri kısıtlayabilir." },
    // ---------- D3 ----------
    { d: "d3", q: "Which TWO are part of context gathering for inline completions? (Choose two.)", o: ["Code before and after the cursor", "Other open editor tabs", "Your email inbox", "All private repos in your org"], a: [0, 1], e: "Prefix/suffix ve açık sekmeler kullanılır." },
    { d: "d3", q: "What happens to a suggestion that matches public code when the public code filter is set to Blocked?", o: ["It is suppressed and not shown", "It is shown with a warning", "It is emailed to admins", "It is auto-licensed"], a: 0, e: "Blocked ayarında eşleşen öneri gösterilmez." },
    { d: "d3", q: "Where is the Copilot proxy service hosted?", o: ["On GitHub-owned Microsoft Azure infrastructure", "On the developer's machine", "On npm", "On GitHub Pages"], a: 0, e: "Proxy GitHub'ın Azure altyapısında çalışır." },
    { d: "d3", q: "Which step comes immediately after the LLM generates a response?", o: ["Post-processing (filters and checks)", "Context gathering", "Prompt building", "User authentication"], a: 0, e: "LLM'den sonra post-processing gelir." },
    { d: "d3", q: "What is 'user engagement data'?", o: ["Usage events like accepted/dismissed suggestions, errors and feature usage metrics", "Your source code", "Your passwords", "Git commit content"], a: 0, e: "Kabul/ret, hata ve kullanım olayları gibi telemetri verisidir." },
    { d: "d3", q: "Which TWO are limitations of Copilot? (Choose two.)", o: ["Limited context window", "May produce plausible but incorrect code", "Has perfect knowledge of private internal APIs", "Never needs human review"], a: [0, 1], e: "Context window sınırlıdır ve hallucination riski vardır." },
    { d: "d3", q: "Why might Copilot perform better in Python than in a rare domain-specific language?", o: ["More training data exists for popular languages", "Python is required by GitHub", "Rare languages are blocked", "Copilot only supports Python"], a: 0, e: "Popüler dillerde eğitim verisi daha fazladır." },
    { d: "d3", q: "Copilot Chat in the IDE builds its prompt from which TWO sources? (Choose two.)", o: ["Your question and conversation history", "Selected code / referenced files", "Your browser cookies", "Other users' chats"], a: [0, 1], e: "Soru, sohbet geçmişi ve referans verilen kod kullanılır." },
    { d: "d3", q: "What does the proxy do with a prompt detected as a prompt-injection or abusive attempt?", o: ["Filters/blocks it before it reaches the model", "Sends it to the model with higher priority", "Saves it to your repo", "Shares it publicly"], a: 0, e: "Proxy bu tür prompt'ları modele ulaşmadan engeller." },
    { d: "d3", q: "Which statement about suggestions is TRUE?", o: ["Similar suggestions may be offered to different users", "Each suggestion is unique and owned by GitHub", "Suggestions are copied from your teammates' code", "Suggestions are reviewed by GitHub staff"], a: 0, e: "Öneriler benzersiz değildir. Başkalarına da benzer öneri gelebilir." },
    { d: "d3", q: "What is a 'token' in the context of LLMs?", o: ["A chunk of text (word piece) the model processes", "An authentication secret", "A billing unit for Actions", "A Git object"], a: 0, e: "Token, modelin işlediği metin parçasıdır. Context window token ile ölçülür." },
    { d: "d3", q: "For which plans can users opt out of their data being used for product improvement in personal settings?", o: ["Copilot Free/Pro (individual)", "Only Enterprise", "Nobody", "Only GitHub staff"], a: 0, e: "Bireysel kullanıcılar bunu kendi ayarlarından yönetir. Business/Enterprise verisi zaten eğitimde kullanılmaz." },
    // ---------- D4 ----------
    { d: "d4", q: "Which TWO improve prompt quality? (Choose two.)", o: ["State language, framework and constraints", "Provide an example of the desired output", "Use vague one-word requests", "Mix several unrelated tasks"], a: [0, 1], e: "Spesifiklik ve örnek vermek kaliteyi artırır." },
    { d: "d4", q: "What does 'Surround' mean in the 4S principle?", o: ["Provide surrounding context, e.g. open relevant files and use descriptive names", "Wrap code in try/catch", "Use surround sound", "Put prompts in quotes"], a: 0, e: "İlgili dosyaları açık tutarak ve anlamlı isimler kullanarak bağlam sağlamak." },
    { d: "d4", q: "You want Copilot to write a complex feature. What's the best strategy?", o: ["Break it into smaller, specific steps and iterate", "Ask for everything in one sentence", "Use only zero-shot", "Close all files first"], a: 0, e: "Büyük işleri küçük ve spesifik adımlara bölmek en iyi stratejidir." },
    { d: "d4", q: "Which is an example of role prompting?", o: ["'Act as a senior security engineer and review this function'", "'Here are 3 examples…'", "'/clear'", "'#file:app.ts'"], a: 0, e: "Modele bir rol veriliyor." },
    { d: "d4", q: "Writing a descriptive comment above an empty function to guide inline suggestions is an example of:", o: ["Comment-driven prompting", "Fine-tuning", "Content exclusion", "Code review"], a: 0, e: "Yorumla yönlendirme yaygın bir prompting tekniğidir." },
    { d: "d4", q: "Which TWO elements typically form a good prompt structure? (Choose two.)", o: ["Clear goal/instruction", "Relevant context", "Random emojis", "Unrelated history"], a: [0, 1], e: "Net hedef ve ilgili context." },
    { d: "d4", q: "Why are meaningful variable and function names helpful for Copilot?", o: ["They act as context that signals intent", "They reduce billing", "They disable filters", "They are required by the proxy"], a: 0, e: "İsimler niyeti anlatan bir context'tir." },
    { d: "d4", q: "Copilot's first answer is close but not right. What's the best next step?", o: ["Refine the prompt with more specifics or follow-up questions", "Delete the repo", "Switch IDEs", "Give up"], a: 0, e: "Prompt'u iteratif olarak rafine et." },
    { d: "d4", q: "Providing exactly ONE example before the request is called:", o: ["One-shot prompting", "Zero-shot prompting", "Chain-of-thought", "Few-shot clustering"], a: 0, e: "Tek örnek verildiğinde one-shot denir." },
    { d: "d4", q: "Which file lets you store reusable instructions that are automatically included in every chat request in a repo?", o: [".github/copilot-instructions.md", ".github/prompts/x.prompt.md", "README.md", ".editorconfig"], a: 0, e: "copilot-instructions.md otomatik eklenir. Prompt files ise elle çağrılır." },
    { d: "d4", q: "What is the main difference between custom instructions and prompt files?", o: ["Instructions are applied automatically; prompt files are invoked on demand", "They are identical", "Prompt files are applied automatically; instructions are manual", "Instructions only work in CLI"], a: 0, e: "Instructions otomatik uygulanır, prompt files /isim ile çağrılır." },
    { d: "d4", q: "How can you reduce token usage and keep chat focused?", o: ["Reference only relevant files (#file) instead of everything", "Paste the whole repo into chat", "Never clear history", "Use longer greetings"], a: 0, e: "Sadece ilgili context'i ekle." },
    { d: "d4", q: "Which prompt applies chain-of-thought?", o: ["'First list the edge cases, then design the algorithm, then write the code.'", "'Write code.'", "'Be quick.'", "'Translate to Go.'"], a: 0, e: "Adım adım düşündürme chain-of-thought'tur." },
    // ---------- D5 ----------
    { d: "d5", q: "Which TWO are good uses of Copilot for productivity? (Choose two.)", o: ["Generating boilerplate code", "Writing regex and explaining it", "Approving your own PRs", "Bypassing code review"], a: [0, 1], e: "Boilerplate ve regex üretimi/açıklaması tipik kullanımlardır." },
    { d: "d5", q: "How can Copilot help when onboarding to an unfamiliar codebase?", o: ["Use @workspace to ask how components fit together and /explain on code", "Delete unfamiliar files", "Only read commit history", "It cannot help"], a: 0, e: "@workspace ve /explain ile hızlı öğrenme sağlanır." },
    { d: "d5", q: "Which slash command can help set up a testing framework in VS Code?", o: ["/setupTests", "/doc", "/clear", "/new"], a: 0, e: "/setupTests test framework kurulumu önerir." },
    { d: "d5", q: "Which TWO edge cases should you ask Copilot to test for a function parsing user age input? (Choose two.)", o: ["Negative or zero values", "Non-numeric strings / null", "The function's color theme", "The author's name"], a: [0, 1], e: "Sınır değerler ve geçersiz girdiler tipik edge case'lerdir." },
    { d: "d5", q: "Copilot suggests a nested loop O(n²) search. What should you ask?", o: ["'Optimize this for performance, e.g. using a hash map'", "'Add more loops'", "'Translate to COBOL'", "'Remove tests'"], a: 0, e: "Performans optimizasyonu isteyebilirsin." },
    { d: "d5", q: "What is a safe way to get test data similar to production?", o: ["Ask Copilot to generate synthetic data matching the schema", "Paste real customer data into chat", "Download prod DB to laptop", "Use passwords as sample data"], a: 0, e: "Gerçek veri yerine sentetik veri ürettir." },
    { d: "d5", q: "Which is a recommended practice when Copilot generates unit tests?", o: ["Review assertions to ensure they test intended behavior", "Assume they are correct", "Delete failing tests", "Never run them"], a: 0, e: "Test de kod gibidir, review edilmelidir." },
    { d: "d5", q: "Copilot can help modernize legacy code by:", o: ["Explaining old code and suggesting translations to modern frameworks", "Automatically deploying to production", "Removing the need for tests", "Changing licenses"], a: 0, e: "Açıklama ve modernize etme önerileri." },
    { d: "d5", q: "Which TWO security improvements could Copilot suggest? (Choose two.)", o: ["Use parameterized queries instead of string concatenation", "Validate and sanitize user input", "Store passwords in plain text", "Disable HTTPS"], a: [0, 1], e: "Parametreli sorgular ve input validation." },
    { d: "d5", q: "How does Copilot help with documentation besides /doc?", o: ["Generating README sections, commit messages and PR descriptions", "Printing manuals", "Translating UI only", "It doesn't"], a: 0, e: "README, commit mesajı ve PR açıklaması üretebilir." },
    { d: "d5", q: "What does /fixTestFailure do in VS Code?", o: ["Helps diagnose and fix a failing test", "Deletes failing tests", "Skips CI", "Creates a new repo"], a: 0, e: "Başarısız testi analiz edip düzeltme önerir." },
    { d: "d5", q: "Which practice best balances speed and quality with Copilot?", o: ["Use Copilot to draft, then review, test and refine", "Accept everything to move fast", "Never use Copilot for tests", "Only use it for comments"], a: 0, e: "Taslak üret, review et, test et, rafine et." },
    { d: "d5", q: "Which feature helps convert code from one language to another?", o: ["Asking Copilot Chat to translate the code", "Content exclusions", "Audit log", "Public code filter"], a: 0, e: "Chat ile dil çevirisi yapılabilir." },
    { d: "d5", q: "Integration tests differ from unit tests because they:", o: ["Verify multiple components working together", "Test a single pure function in isolation", "Never use databases", "Are only manual"], a: 0, e: "Integration testler bileşenlerin birlikte çalışmasını doğrular." },
    // ---------- D6 ----------
    { d: "d6", q: "Which TWO are true about content exclusion? (Choose two.)", o: ["Excluded files are not used as context for suggestions", "Inline suggestions are not offered in excluded files", "Excluded files are deleted from the repo", "Excluded files are hidden from git history"], a: [0, 1], e: "Context'te kullanılmaz ve inline öneri gelmez." },
    { d: "d6", q: "Who can configure content exclusions for a repository?", o: ["Repository administrators (and org owners at org level)", "Any reader", "Only GitHub staff", "Anonymous users"], a: 0, e: "Repo admin'leri repo seviyesinde, org owner'lar org seviyesinde yapılandırır." },
    { d: "d6", q: "Which path pattern excludes all .env files anywhere in a repo?", o: ["\"**/.env\"", "\"env\"", "\"/env/*\"", "\"*.environment\""], a: 0, e: "**/.env her dizindeki .env dosyalarını kapsar." },
    { d: "d6", q: "Where can a Copilot Pro user block suggestions matching public code?", o: ["In their personal Copilot settings on github.com", "In the org audit log", "Via .copilotignore", "They cannot"], a: 0, e: "Bireysel kullanıcılar bunu kendi Copilot ayarlarından yapar." },
    { d: "d6", q: "Where in VS Code can you view code referencing details for matched public code?", o: ["Output panel: 'GitHub Copilot Log (Code References)'", "Git history", "Extensions view", "Settings sync"], a: 0, e: "Output panelindeki Code References logunda görünür." },
    { d: "d6", q: "Which TWO steps help troubleshoot 'Copilot not suggesting anything'? (Choose two.)", o: ["Check the Copilot status icon and sign-in/subscription", "Check if the language is disabled or the file excluded", "Reformat the hard drive", "Uninstall Git"], a: [0, 1], e: "Durum simgesi, giriş ve abonelik, dil ayarı ve exclusion kontrol edilir." },
    { d: "d6", q: "A developer's corporate network uses SSL inspection, causing certificate errors. What helps?", o: ["Configure the proxy/custom certificates per GitHub docs (e.g., trust corporate CA)", "Disable Copilot filters", "Use .copilotignore", "Switch to Copilot Free"], a: 0, e: "Kurumsal CA sertifikasını güvenilir hale getir ve proxy ayarlarını yap." },
    { d: "d6", q: "Which condition is commonly associated with GitHub's IP indemnity for Copilot Business/Enterprise?", o: ["The 'suggestions matching public code' filter is set to Blocked", "Using only Python", "Having over 100 seats", "Disabling chat"], a: 0, e: "IP indemnity genelde public code filter'ın Blocked olmasını gerektirir." },
    { d: "d6", q: "Which setting disables Copilot inline completions for all languages except Python in VS Code?", o: ["\"github.copilot.enable\": { \"*\": false, \"python\": true }", "\"copilot.python\": \"only\"", "\"editor.copilot\": \"python\"", "Not possible"], a: 0, e: "* ile varsayılanı false yap, python'ı true bırak." },
    { d: "d6", q: "An org has an exclusion rule but Copilot CLI still reads the file. Why might this be?", o: ["Content exclusion is not supported on all Copilot surfaces", "The CLI is broken", "The repo is public", "The file is binary"], a: 0, e: "Content exclusion her yüzeyde desteklenmez (CLI, coding agent vb.)." },
    { d: "d6", q: "Which TWO are valid levels for configuring content exclusion? (Choose two.)", o: ["Repository settings", "Organization settings", "User's .bashrc", "package.json"], a: [0, 1], e: "Repo ve org (ayrıca enterprise) seviyelerinde yapılandırılır." },
    { d: "d6", q: "What should you check first if a newly excluded file still gets suggestions?", o: ["Reload the IDE or wait for the policy to propagate (up to ~30 min)", "Reinstall the OS", "Change your GitHub password", "Disable the internet"], a: 0, e: "Yayılma süresi beklenir veya IDE reload edilir." }
  );
})();
