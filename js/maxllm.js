/* ==========================================================================
   MaxLLM Interactive Controller (300+ Resources + Complete Bilingual Guide)
   - 60 Standard-English System Prompts (10 categories)
   - 169 Free Cloud LLM Models across 14 Provider Groups + Modality filters
   - 72 Offline Models & Local AI Software (RAM & Software filters + 1-click copy)
   - Full Step-by-Step User Guide, Agents Local Connection Snippets & FAQ
   ========================================================================== */

(function () {
  const LANG_KEY = "manzil_lang_v1";
  const THEME_KEY = "manzil_theme_v4";

  function safeGetStorage(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function safeSetStorage(key, val) {
    try { localStorage.setItem(key, val); } catch {}
  }

  const PROMPTS = window.MAXLLM_PROMPTS || [];
  const PROMPT_CATS = window.MAXLLM_PROMPT_CATEGORIES || [];
  const FREE_LLMS = window.MAXLLM_FREE_LLMS || [];
  const FREE_PROVIDERS = window.MAXLLM_FREE_PROVIDERS || [];
  const LOCAL_ITEMS = window.MAXLLM_LOCAL_ITEMS || [];
  const LOCAL_FILTERS = window.MAXLLM_LOCAL_FILTERS || [];

  const UI_TEXT = {
    vi: {
      pageTitle: "MaxLLM — Thư viện Prompt tiếng Anh, LLM miễn phí, Offline AI & Hướng dẫn sử dụng | Nguyễn Đức Mạnh",
      navHome: "Trang chủ",
      navProjects: "Dự án",
      navBlog: "Blog",
      navContact: "Liên hệ",
      kicker: "MAXLLM · KHO CÔNG CỤ AI CỦA NGUYỄN ĐỨC MẠNH",
      title: "MaxLLM Hub",
      subtitle: "60 System Prompt chuẩn tiếng Anh cho Claude, GPT, Gemini, DeepSeek — hơn 150 model LLM miễn phí trên Cloud, 72 model / phần mềm chạy AI Offline và hướng dẫn sử dụng chi tiết từ A–Z.",
      heroGuideBtn: "Xem hướng dẫn sử dụng từ A–Z",
      statPrompts: "Prompt tiếng Anh",
      statFree: "LLM Cloud miễn phí",
      statLocal: "Model / App Offline",
      tabPrompts: "Thư viện Prompt",
      tabFree: "LLM Cloud miễn phí",
      tabLocal: "Offline Models & Apps",
      tabAgents: "Hướng dẫn & Agents",
      searchPrompts: "Tìm trong 60 prompt tiếng Anh theo chủ đề, công việc...",
      searchFree: "Tìm trong 150+ model Cloud miễn phí (Gemini, DeepSeek, Qwen, Llama, Groq...)",
      searchLocal: "Tìm model hoặc phần mềm offline (Ollama, LM Studio, Qwen, Gemma, 8GB...)",
      all: "Tất cả",
      viewFull: "Xem đầy đủ",
      copyPrompt: "Copy Prompt",
      copiedPrompt: "Đã sao chép Prompt tiếng Anh!",
      copiedCmd: "Đã sao chép lệnh!",
      openSite: "Mở trang",
      copyCmd: "Copy",
      noResults: "Không tìm thấy mục nào khớp với từ khóa hoặc bộ lọc.",
      close: "Đóng",
      modalModels: "Hoạt động tốt trên",
      modalTipHtml: "<strong>Cách dùng nhanh:</strong> Bấm <em>Copy Prompt</em> → dán vào <code>System Prompt</code> / <code>Project Instructions</code> (ChatGPT, Claude, Gemini AI Studio, LM Studio) hoặc dán ở tin nhắn đầu tiên rồi xuống dòng gõ câu hỏi <strong>bằng tiếng Việt</strong>. AI sẽ tự trả lời đúng ngôn ngữ bạn nhập.",
      showing: (n, total) => `Hiển thị ${n} / ${total} mục`,
      footerRights: "© 2026 MaxLLM by Nguyễn Đức Mạnh (@manzilnguyen) · Hệ sinh thái công cụ tại manzilnguyen.github.io.",
      backPortfolio: "Về trang cá nhân",
      quickGuideBadge: "HƯỚNG DẪN NHANH",
      openDetailedGuide: "Mở hướng dẫn chi tiết →",
      agentsTitle: "Kết nối Coding Agent & Ứng dụng với Local Ollama / Free Cloud API",
      agentsDesc: "Khi hết hạn mức (quota) trên gói trả phí hoặc muốn giữ kín mã nguồn, bạn có thể trỏ IDE và code sang Ollama chạy cục bộ hoặc API miễn phí chỉ với vài dòng cấu hình.",
      faqTitle: "Câu hỏi thường gặp (FAQ)"
    },
    en: {
      pageTitle: "MaxLLM — English Prompts, Free Cloud LLMs, Offline AI & Complete Guide | Nguyen Duc Manh",
      navHome: "Home",
      navProjects: "Projects",
      navBlog: "Blog",
      navContact: "Contact",
      kicker: "MAXLLM · AI DIRECTORY BY NGUYEN DUC MANH",
      title: "MaxLLM Hub",
      subtitle: "60 structured English System Prompts for Claude, GPT, Gemini, and DeepSeek — 150+ free cloud LLM models, 72 official local models & offline apps, plus a complete step-by-step guide.",
      heroGuideBtn: "Read Full User Guide (A–Z)",
      statPrompts: "English Prompts",
      statFree: "Free Cloud LLMs",
      statLocal: "Offline Models / Apps",
      tabPrompts: "Prompt Library",
      tabFree: "Free Cloud LLMs",
      tabLocal: "Offline Models & Apps",
      tabAgents: "Guide & Agents",
      searchPrompts: "Search 60 English prompts by task, domain, or model...",
      searchFree: "Search 150+ free cloud models (Gemini, DeepSeek, Qwen, Llama, Groq...)",
      searchLocal: "Search offline models or apps (Ollama, LM Studio, Qwen, Gemma, 8GB...)",
      all: "All",
      viewFull: "Inspect Full",
      copyPrompt: "Copy Prompt",
      copiedPrompt: "English prompt copied!",
      copiedCmd: "Command copied!",
      openSite: "Open",
      copyCmd: "Copy",
      noResults: "No matching items found for your current filter.",
      close: "Close",
      modalModels: "Recommended models",
      modalTipHtml: "<strong>Quick tip:</strong> Click <em>Copy Prompt</em> → paste into <code>System Prompt</code> / <code>Project Instructions</code> (ChatGPT, Claude, Gemini AI Studio, LM Studio) or send it as your first message followed by your task in any language.",
      showing: (n, total) => `Showing ${n} of ${total} items`,
      footerRights: "© 2026 MaxLLM by Nguyen Duc Manh (@manzilnguyen) · Part of manzilnguyen.github.io.",
      backPortfolio: "Back to Portfolio",
      quickGuideBadge: "QUICK GUIDE",
      openDetailedGuide: "Open detailed guide →",
      agentsTitle: "Point Coding Agents & Apps to Local Ollama or Free Cloud APIs",
      agentsDesc: "When you hit paid rate limits or want private local execution, switch your IDE or SDK to local Ollama (localhost:11434) or free OpenAI-compatible tiers in seconds.",
      faqTitle: "Frequently Asked Questions"
    }
  };

  /* -------------------- Contextual Quick-Guides per Tab -------------------- */
  const TAB_QUICK_GUIDES = {
    prompts: {
      target: "guide-prompts",
      summary: {
        vi: "Cách dán và sử dụng System Prompt trên ChatGPT, Claude, Gemini, DeepSeek & Local AI",
        en: "How to paste and use System Prompts in ChatGPT, Claude, Gemini, DeepSeek & Local AI"
      },
      steps: {
        vi: [
          { num: "BƯỚC 01", title: "Chọn đúng bài toán & Copy", text: "Lọc theo nhóm (Lập trình, Bảo mật, AI/ML, Viết lách...) rồi bấm <code>Copy Prompt</code> hoặc mở <em>Xem đầy đủ</em> để đọc trước các thẻ <code>&lt;workflow&gt;</code> và <code>&lt;rules&gt;</code>." },
          { num: "BƯỚC 02", title: "Dán vào đúng ô System Prompt", text: "<strong>ChatGPT:</strong> Project Instructions / Custom Instructions. <strong>Claude:</strong> Projects. <strong>Gemini:</strong> AI Studio System Instructions hoặc Gems. <strong>Web chat khác:</strong> dán ở tin nhắn đầu rồi thêm <code>---</code>." },
          { num: "BƯỚC 03", title: "Chat tiếng Việt bình thường", text: "Giữ nguyên phần hướng dẫn tiếng Anh để model hiểu chuẩn nhất, sau đó gõ câu hỏi của bạn bằng <strong>tiếng Việt</strong>. AI sẽ tự động trả lời bằng tiếng Việt." }
        ],
        en: [
          { num: "STEP 01", title: "Pick a Prompt & Copy", text: "Filter by domain (Coding, Security, AI/ML, Writing...) and click <code>Copy Prompt</code>, or click <em>Inspect Full</em> to review the <code>&lt;workflow&gt;</code> and <code>&lt;rules&gt;</code>." },
          { num: "STEP 02", title: "Paste into System Instructions", text: "<strong>ChatGPT:</strong> Project / Custom Instructions. <strong>Claude:</strong> Projects. <strong>Gemini:</strong> AI Studio System Instructions or Gems. <strong>Other chats:</strong> paste first, add <code>---</code>, then write your request." },
          { num: "STEP 03", title: "Add Your Context & Iterate", text: "Keep the English system prompt intact for best adherence, then enter your actual task in English or Vietnamese — the model mirrors your language." }
        ]
      },
      foot: {
        vi: "Mẹo: Nếu muốn đổi đầu ra ngắn hơn hoặc theo định dạng riêng, chỉ cần thêm 1 dòng yêu cầu ngay dưới câu hỏi của bạn.",
        en: "Tip: Want shorter output or JSON format? Just append one constraint line under your task message."
      }
    },
    free: {
      target: "guide-free",
      summary: {
        vi: "Cách dùng Web Chat miễn phí & lấy API Key không cần thẻ tín dụng",
        en: "How to use Free Web Chats & get Credit-Card-Free API Keys"
      },
      steps: {
        vi: [
          { num: "BƯỚC 01", title: "Phân biệt Web Chat và API", text: "Các thẻ ghi <code>Web</code> chỉ cần bấm <em>Mở trang</em> và đăng nhập để chat ngay. Các thẻ ghi <code>API</code> dùng để nối vào Python, Node.js, VS Code hoặc Open WebUI." },
          { num: "BƯỚC 02", title: "Lấy API Key miễn phí dễ nhất", text: "Người mới nên thử <strong>Google AI Studio</strong> (Gemini), <strong>Groq</strong> (cực nhanh), <strong>OpenRouter</strong> (lọc model đuôi <code>:free</code>) hoặc <strong>GitHub Models</strong> — đều không đòi thẻ tín dụng." },
          { num: "BƯỚC 03", title: "Lưu Key an toàn & chú ý hạn mức", text: "Luôn lưu API Key trong biến môi trường <code>.env</code> (thêm vào <code>.gitignore</code>), tuyệt đối không dán trực tiếp lên code frontend hay GitHub công khai." }
        ],
        en: [
          { num: "STEP 01", title: "Web Chat vs Developer API", text: "Cards tagged <code>Web</code> open directly in your browser after sign-in. Cards tagged <code>API</code> plug into Python, Node.js, IDE extensions, or Open WebUI." },
          { num: "STEP 02", title: "Fastest Card-Free API Tiers", text: "Start with <strong>Google AI Studio</strong> (Gemini), <strong>Groq</strong> (ultra-fast), <strong>OpenRouter</strong> (<code>:free</code> suffix models), or <strong>GitHub Models</strong> — no credit card required." },
          { num: "STEP 03", title: "Keep Keys Safe & Respect Quotas", text: "Store keys in <code>.env</code> (listed in <code>.gitignore</code>), never hardcode them in public frontend JS, and add simple retry backoff for free-tier RPM limits." }
        ]
      },
      foot: {
        vi: "Dùng bộ lọc năng lực (Code, Reasoning, Vision, Audio...) phía trên để chọn đúng model bạn cần.",
        en: "Use the capability pills (Code, Reasoning, Vision, Audio...) above to narrow down the right model."
      }
    },
    local: {
      target: "guide-local",
      summary: {
        vi: "Cách cài Ollama / LM Studio và chọn đúng Model Offline theo cấu hình RAM/GPU",
        en: "How to install Ollama / LM Studio & pick the right Offline Model for your RAM/GPU"
      },
      steps: {
        vi: [
          { num: "BƯỚC 01", title: "Chọn 1 phần mềm chạy Offline", text: "<strong>Người mới:</strong> tải <strong>LM Studio</strong> (giao diện chuột trực quan, thấy rõ RAM/VRAM). <strong>Lập trình viên:</strong> cài <strong>Ollama</strong> qua <code>winget install Ollama.Ollama</code> để chạy lệnh gọn nhẹ." },
          { num: "BƯỚC 02", title: "Lọc theo đúng RAM của máy", text: "Máy <strong>8GB RAM</strong>: chọn model 1B–4B (Gemma 3 4B, Qwen 3 4B). Máy <strong>16GB RAM</strong>: chọn 7B–14B (Qwen 2.5 Coder 7B, DeepSeek-R1 7B/14B). Đừng kéo model quá nặng gây giật." },
          { num: "BƯỚC 03", title: "Copy lệnh & chạy không cần mạng", text: "Bấm <code>Copy</code> ở dòng lệnh <code>ollama run ...</code> rồi dán vào PowerShell / Terminal. Lần đầu sẽ tải trọng số về máy; từ lần sau chạy <strong>100% offline</strong> và bảo mật dữ liệu." }
        ],
        en: [
          { num: "STEP 01", title: "Pick an Offline Runtime", text: "<strong>Beginners:</strong> install <strong>LM Studio</strong> (visual GUI with live RAM/VRAM meter). <strong>Developers:</strong> install <strong>Ollama</strong> via <code>winget install Ollama.Ollama</code> for CLI & local API." },
          { num: "STEP 02", title: "Match Your RAM / VRAM Tier", text: "<strong>8GB RAM:</strong> 1B–4B models (Gemma 3 4B, Qwen 3 4B). <strong>16GB RAM:</strong> 7B–14B models (Qwen 2.5 Coder 7B, DeepSeek-R1 7B/14B). Leave 2–4GB headroom for your OS." },
          { num: "STEP 03", title: "Copy Command & Run Offline", text: "Click <code>Copy</code> on any <code>ollama run ...</code> command and paste into PowerShell / Terminal. Weights download once; every run after that works <strong>100% offline</strong>." }
        ]
      },
      foot: {
        vi: "Muốn đổi ổ đĩa lưu model khỏi ổ C hoặc sửa lỗi chạy chậm trên CPU? Xem mục Khắc phục sự cố trong Hướng dẫn chi tiết.",
        en: "Need to move models off C: drive or fix slow CPU inference? See Troubleshooting in the Detailed Guide."
      }
    }
  };

  const AGENT_CARDS = [
    {
      badge: "VS Code · Continue.dev",
      title: { vi: "Autocomplete & Chat miễn phí với Ollama", en: "Free IDE Autocomplete & Chat with Ollama" },
      desc: { vi: "Thêm cấu hình này vào ~/.continue/config.yaml để chạy Qwen 2.5 Coder 7B + 1.5B FIM hoàn toàn offline.", en: "Add this snippet to ~/.continue/config.yaml to run Qwen 2.5 Coder 7B + 1.5B FIM locally." },
      code: `models:\n  - name: Qwen 2.5 Coder 7B (Local)\n    provider: ollama\n    model: qwen2.5-coder:7b\n    roles: [chat, edit]\n  - name: Qwen Coder FIM\n    provider: ollama\n    model: qwen2.5-coder:1.5b\n    roles: [autocomplete]`
    },
    {
      badge: "VS Code · Cline / Roo Code",
      title: { vi: "Trỏ Agent sang Ollama hoặc OpenRouter :free", en: "Connect Cline / Roo Code to Ollama or OpenRouter :free" },
      desc: { vi: "Trong Settings của Cline/Roo Code, chọn API Provider là Ollama (hoặc OpenRouter với model đuôi :free).", en: "In Cline/Roo Code settings, select Ollama or OpenRouter with any :free model." },
      code: `# Local Ollama (zero cost, offline)\nAPI Provider: Ollama\nBase URL:     http://localhost:11434\nModel ID:     qwen2.5-coder:7b  # or devstral (24GB+)\n\n# Free Cloud Fallback\nAPI Provider: OpenRouter\nModel ID:     deepseek/deepseek-r1:free`
    },
    {
      badge: "Python · OpenAI SDK",
      title: { vi: "Dùng chung 1 code OpenAI SDK cho Local & Free Cloud", en: "One OpenAI SDK for Local Ollama, Groq & OpenRouter" },
      desc: { vi: "Chỉ cần đổi base_url và lấy API key từ biến môi trường — không phải sửa logic ứng dụng.", en: "Swap base_url and load your key from an environment variable without changing app logic." },
      code: `import os\nfrom openai import OpenAI\n\n# 1) Local Ollama: base_url="http://localhost:11434/v1", api_key="ollama"\n# 2) Groq Free:    base_url="https://api.groq.com/openai/v1"\n# 3) OpenRouter:   base_url="https://openrouter.ai/api/v1"\nclient = OpenAI(\n    base_url="http://localhost:11434/v1",\n    api_key=os.getenv("LLM_API_KEY", "ollama")\n)\nresp = client.chat.completions.create(\n    model="qwen2.5-coder:7b",\n    messages=[\n        {"role": "system", "content": "Paste MaxLLM English System Prompt here"},\n        {"role": "user", "content": "Giải thích kiến trúc Transformer ngắn gọn"}\n    ]\n)\nprint(resp.choices[0].message.content)`
    },
    {
      badge: "Windows / macOS / Linux · Ollama",
      title: { vi: "Cài nhanh Ollama & quản lý Model hằng ngày", en: "Install Ollama & Essential Daily CLI Commands" },
      desc: { vi: "Cài bản chính chủ, chạy model đầu tiên và dọn dẹp model không dùng để giải phóng ổ cứng.", en: "Install officially, launch your first model, inspect active VRAM, and remove unused weights." },
      code: `# Windows (PowerShell):\nwinget install Ollama.Ollama\n\n# Chạy model (8GB RAM -> gemma3:4b | 16GB RAM -> qwen2.5-coder:7b):\nollama run gemma3:4b\n\n# Quản lý model:\nollama list        # Xem các model đã tải\nollama ps          # Xem model đang nạp trong RAM/GPU\nollama rm <model>  # Xóa model để giải phóng dung lượng`
    },
    {
      badge: "Ollama · Custom Modelfile",
      title: { vi: "Gắn sẵn System Prompt của MaxLLM vào Model cục bộ", en: "Bake a MaxLLM System Prompt into a Custom Local Model" },
      desc: { vi: "Tạo lệnh riêng để mỗi lần gõ là model đã nhớ sẵn vai trò và quy tắc, không cần dán lại.", en: "Save a Modelfile once so your local model always starts with your favorite system prompt." },
      code: `# Tạo file tên Modelfile:\nFROM qwen2.5-coder:7b\nPARAMETER temperature 0.2\nSYSTEM """\nYou are a principal software architect...\nRespond in the same language the user writes in.\n"""\n\n# Tạo và chạy model riêng:\nollama create my-architect -f Modelfile\nollama run my-architect`
    },
    {
      badge: "Open WebUI · Local ChatGPT UI",
      title: { vi: "Tạo giao diện web giống ChatGPT nối với Ollama", en: "Run a ChatGPT-Style Web UI Connected to Ollama" },
      desc: { vi: "Dùng trình duyệt tại http://localhost:8080 để chat, kéo thả PDF/ảnh và lưu lịch sử cục bộ.", en: "Open http://localhost:8080 in your browser for chats, file uploads, and local RAG." },
      code: `# Cách 1: Cài bằng Python (Python 3.11):\npip install open-webui\nopen-webui serve\n\n# Cách 2: Chạy bằng Docker:\ndocker run -d -p 3000:8080 --add-host=host.docker.internal:host-gateway \\\n  -v open-webui:/app/backend/data --name open-webui \\\n  ghcr.io/open-webui/open-webui:main`
    }
  ];

  const FAQS = [
    {
      q: { vi: "Tại sao toàn bộ 60 System Prompt đều viết bằng tiếng Anh?", en: "Why are all 60 System Prompts written in English?" },
      a: { vi: "Các mô hình AI (Claude, GPT, Gemini, DeepSeek, Qwen, Llama) tuân thủ cấu trúc chỉ dẫn tiếng Anh chính xác và ít tốn token hơn. Mọi prompt đều có dòng 'Respond in the same language the user writes in' nên bạn cứ chat tiếng Việt bình thường, AI vẫn trả lời tiếng Việt rất mượt.", en: "Modern LLMs follow structured English instructions more reliably and token-efficiently. Every prompt includes 'Respond in the same language the user writes in' so multilingual chats work seamlessly." }
    },
    {
      q: { vi: "Nếu dán System Prompt vào ChatGPT / DeepSeek miễn phí (không có ô System riêng) thì làm thế nào?", en: "How do I use a System Prompt if a free chat UI has no dedicated System field?" },
      a: { vi: "Rất đơn giản: mở cuộc trò chuyện mới, dán toàn bộ prompt tiếng Anh từ MaxLLM, xuống 2 dòng gõ dấu gạch ngang '---', rồi viết ngay yêu cầu tiếng Việt của bạn bên dưới và bấm gửi. Trên ChatGPT, bạn cũng có thể vào Settings → Personalization → Custom Instructions để lưu dùng lâu dài.", en: "Open a new chat, paste the English prompt, add a '---' divider on a new line, and write your actual request right underneath. In ChatGPT you can also save recurring instructions under Settings → Personalization → Custom Instructions." }
    },
    {
      q: { vi: "Nền tảng nào cho API miễn phí không cần thẻ tín dụng?", en: "Which providers offer free APIs without a credit card?" },
      a: { vi: "Bạn có thể bắt đầu ngay với Google AI Studio (Gemini), Groq Cloud, OpenRouter (các model có đuôi :free), GitHub Models (dùng ngay tài khoản GitHub), Cerebras, SambaNova và Cloudflare Workers AI.", en: "Google AI Studio (Gemini), Groq Cloud, OpenRouter (:free models), GitHub Models, Cerebras, SambaNova, and Cloudflare Workers AI all provide free developer tiers without requiring a credit card." }
    },
    {
      q: { vi: "Laptop RAM 8GB hay 16GB nên chọn Local Model nào?", en: "Which local model fits an 8GB or 16GB laptop?" },
      a: { vi: "Với máy 8GB RAM, chọn dòng 1.5B–4B như Gemma 3 4B (đọc được ảnh), Qwen 3 4B, Phi-4 Mini hoặc Qwen 2.5 Coder 3B. Với máy 16GB RAM, điểm ngọt là Qwen 2.5 Coder 7B, DeepSeek-R1 7B/14B, Gemma 3 12B và Qwen 2.5 VL 7B.", en: "On 8GB RAM, stick to 1.5B–4B models like Gemma 3 4B, Qwen 3 4B, Phi-4 Mini, or Qwen 2.5 Coder 3B. On 16GB RAM, the sweet spot is Qwen 2.5 Coder 7B, DeepSeek-R1 7B/14B, Gemma 3 12B, and Qwen 2.5 VL 7B." }
    },
    {
      q: { vi: "Ổ C bị đầy khi tải nhiều model Ollama thì đổi sang ổ D thế nào?", en: "My C: drive is filling up with Ollama models — how do I move them to D:?" },
      a: { vi: "Trên Windows, vào Edit the system environment variables → Environment Variables → tạo biến mới tên OLLAMA_MODELS với giá trị D:\\OllamaModels (tạo thư mục đó trước), sau đó thoát hẳn Ollama ở khay hệ thống và mở lại. Các model tải mới sẽ lưu vào ổ D.", en: "On Windows, add a System/User environment variable named OLLAMA_MODELS pointing to D:\\OllamaModels, fully quit Ollama from the system tray, and relaunch it. New downloads will be stored there." }
    },
    {
      q: { vi: "Ollama và LM Studio khác nhau thế nào?", en: "What is the difference between Ollama and LM Studio?" },
      a: { vi: "Ollama gọn nhẹ qua dòng lệnh, rất hợp để lập trình viên chạy nền và nối API vào VS Code / Python / Open WebUI. LM Studio có giao diện trực quan giúp chọn tải model Hugging Face bằng 1 click, xem trực tiếp lượng RAM/VRAM chiếm dụng và trò chuyện ngay.", en: "Ollama is a lightweight CLI/daemon ideal for developers integrating local APIs into code and IDEs. LM Studio offers a polished desktop GUI for browsing Hugging Face models, monitoring VRAM, and chatting immediately." }
    },
    {
      q: { vi: "Model ghi Vision, Reasoning hay Code khác nhau điểm gì?", en: "What do the Vision, Reasoning, and Code capability badges mean?" },
      a: { vi: "Vision nghĩa là model đọc được hình ảnh/ảnh chụp màn hình; Reasoning (như DeepSeek-R1, QwQ) dành thêm bước suy luận cho toán, logic và bài toán khó; Code (như Qwen 2.5 Coder, Devstral) được tối ưu riêng cho lập trình, debug và hoàn thành mã nguồn.", en: "Vision models can inspect images and screenshots; Reasoning models (e.g., DeepSeek-R1, QwQ) spend extra thinking steps on math and hard logic; Code models (e.g., Qwen 2.5 Coder, Devstral) are tuned for programming, debugging, and FIM autocomplete." }
    }
  ];

  /* -------------------- Full Bilingual Guide HTML Builder -------------------- */
  function buildFullGuideHtml(lang) {
    const ui = UI_TEXT[lang];
    const isVi = lang === "vi";

    const tocHtml = isVi
      ? `
        <nav class="guide-toc" aria-label="Mục lục hướng dẫn">
          <a href="#guide-prompts">1. Dùng System Prompt</a>
          <a href="#guide-free">2. Dùng Cloud LLM &amp; API miễn phí</a>
          <a href="#guide-local">3. Cài &amp; chạy AI Offline</a>
          <a href="#guide-troubleshoot">4. Bảng RAM &amp; Sửa lỗi</a>
          <a href="#guide-agents">5. Kết nối Agents / IDE</a>
          <a href="#guide-faq">6. Câu hỏi thường gặp (FAQ)</a>
        </nav>
      `
      : `
        <nav class="guide-toc" aria-label="Guide Table of Contents">
          <a href="#guide-prompts">1. Using System Prompts</a>
          <a href="#guide-free">2. Free Cloud LLMs &amp; APIs</a>
          <a href="#guide-local">3. Running Offline AI Locally</a>
          <a href="#guide-troubleshoot">4. RAM Table &amp; Troubleshooting</a>
          <a href="#guide-agents">5. Coding Agents &amp; IDE Setup</a>
          <a href="#guide-faq">6. FAQ</a>
        </nav>
      `;

    const sec1 = isVi
      ? `
        <section class="guide-block" id="guide-prompts">
          <div class="guide-block-head">
            <span class="guide-block-kicker">PHẦN 01 · THƯ VIỆN 60 SYSTEM PROMPT</span>
            <h2 class="section-title" style="font-size:clamp(1.4rem,2.5vw,1.9rem);margin:0;">Cách sử dụng System Prompt chuẩn tiếng Anh hiệu quả nhất</h2>
            <p class="section-desc" style="margin:0;max-width:760px;">Mỗi prompt trên MaxLLM được thiết kế theo cấu trúc rõ vai trò (Role), quy trình (<code>&lt;workflow&gt;</code>) và quy tắc kiểm soát (<code>&lt;rules&gt;</code>) giúp AI giảm trả lời chung chung và bám sát yêu cầu kỹ thuật.</p>
          </div>

          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead>
                <tr>
                  <th>Nền tảng AI</th>
                  <th>Nơi dán System Prompt</th>
                  <th>Lưu ý thực tế</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>ChatGPT</strong></td>
                  <td>Mở <em>Projects → Instructions</em> (hoặc <em>Settings → Personalization → Custom Instructions</em>). Bản miễn phí dán ngay ở tin nhắn đầu tiên.</td>
                  <td>Dùng 1 cuộc trò chuyện mới cho mỗi chuyên đề để tránh lẫn ngữ cảnh cũ.</td>
                </tr>
                <tr>
                  <td><strong>Claude</strong></td>
                  <td>Tạo <em>Project → Project Instructions</em> (hoặc dán thẳng ở tin nhắn đầu).</td>
                  <td>Claude đọc các thẻ XML <code>&lt;workflow&gt;</code>, <code>&lt;rules&gt;</code> cực kỳ chuẩn.</td>
                </tr>
                <tr>
                  <td><strong>Gemini / AI Studio</strong></td>
                  <td>Vào <strong>Google AI Studio</strong> → ô <em>System Instructions</em> ở góc trên, hoặc tạo <em>Gemini Gem</em>.</td>
                  <td>AI Studio cho chỉnh <code>Temperature</code> thấp (0.2–0.4) rất hợp cho code và phân tích.</td>
                </tr>
                <tr>
                  <td><strong>DeepSeek / Grok / Qwen</strong></td>
                  <td>Dán toàn bộ prompt ở đầu cuộc chat mới, thêm <code>---</code> rồi gõ yêu cầu tiếng Việt ngay bên dưới.</td>
                  <td>Với model suy luận (DeepSeek-R1), đưa thêm bối cảnh và ràng buộc đầu ra rõ ràng.</td>
                </tr>
                <tr>
                  <td><strong>LM Studio / Ollama / Open WebUI</strong></td>
                  <td>Dán vào ô <em>System Prompt</em> trong thanh cài đặt bên phải (hoặc đóng gói bằng <code>Modelfile</code> ở Phần 5).</td>
                  <td>Nên chọn model từ 7B trở lên nếu prompt có nhiều quy tắc định dạng.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="guide-callout">
            <strong>Mẹo giao tiếp tiếng Việt:</strong> Bạn <strong>không cần dịch</strong> System Prompt sang tiếng Việt. Hãy giữ nguyên bản tiếng Anh rồi đặt câu hỏi bên dưới bằng tiếng Việt (ví dụ: <em>"Hãy review đoạn code Python này và chỉ ra lỗi bảo mật..."</em>) — toàn bộ 60 prompt đều có chỉ thị tự trả lời theo đúng ngôn ngữ người dùng.
          </div>
        </section>
      `
      : `
        <section class="guide-block" id="guide-prompts">
          <div class="guide-block-head">
            <span class="guide-block-kicker">PART 01 · 60 ENGLISH SYSTEM PROMPTS</span>
            <h2 class="section-title" style="font-size:clamp(1.4rem,2.5vw,1.9rem);margin:0;">How to Use Structured System Prompts Across Platforms</h2>
            <p class="section-desc" style="margin:0;max-width:760px;">Every MaxLLM prompt uses explicit role framing, <code>&lt;workflow&gt;</code> steps, and <code>&lt;rules&gt;</code> guardrails to minimize vague answers and improve output consistency.</p>
          </div>

          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead>
                <tr>
                  <th>AI Platform</th>
                  <th>Where to Paste the System Prompt</th>
                  <th>Practical Tip</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>ChatGPT</strong></td>
                  <td>Paste into <em>Projects → Instructions</em> or <em>Settings → Personalization → Custom Instructions</em> (or first message on free tier).</td>
                  <td>Start a fresh chat when switching domains to avoid context bleed.</td>
                </tr>
                <tr>
                  <td><strong>Claude</strong></td>
                  <td>Paste into <em>Projects → Project Instructions</em> or the opening turn of a new thread.</td>
                  <td>Claude responds especially well to XML-tagged <code>&lt;workflow&gt;</code> and <code>&lt;rules&gt;</code>.</td>
                </tr>
                <tr>
                  <td><strong>Gemini / AI Studio</strong></td>
                  <td>Open <strong>Google AI Studio</strong> → <em>System Instructions</em> box, or save inside a <em>Gemini Gem</em>.</td>
                  <td>Lower <code>Temperature</code> to 0.2–0.4 for coding, security reviews, and structured extraction.</td>
                </tr>
                <tr>
                  <td><strong>DeepSeek / Grok / Qwen</strong></td>
                  <td>Paste the prompt first, add a <code>---</code> divider, then write your concrete task underneath.</td>
                  <td>For reasoning models (DeepSeek-R1), supply clean inputs and exact acceptance criteria.</td>
                </tr>
                <tr>
                  <td><strong>LM Studio / Ollama / Open WebUI</strong></td>
                  <td>Paste into the <em>System Prompt</em> sidebar box, or bake it into an Ollama <code>Modelfile</code> (Part 5).</td>
                  <td>Prefer 7B+ local models when enforcing multi-step formatting rules.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="guide-callout">
            <strong>Multilingual tip:</strong> Keep the System Prompt in English even when working in Vietnamese or other languages — every prompt explicitly instructs the model to reply in the user's language.
          </div>
        </section>
      `;

    const sec2 = isVi
      ? `
        <section class="guide-block" id="guide-free">
          <div class="guide-block-head">
            <span class="guide-block-kicker">PHẦN 02 · 150+ LLM CLOUD MIỄN PHÍ</span>
            <h2 class="section-title" style="font-size:clamp(1.4rem,2.5vw,1.9rem);margin:0;">Cách chọn nền tảng Web Chat &amp; lấy API Key miễn phí an toàn</h2>
            <p class="section-desc" style="margin:0;max-width:760px;">Tab <strong>LLM Cloud miễn phí</strong> gom sẵn các nhà cung cấp uy tín có gói Free thực sự. Tùy nhu cầu chat nhanh hay viết phần mềm mà chọn đúng loại truy cập.</p>
          </div>

          <div class="guide-cards-3">
            <article class="guide-card">
              <span class="hub-cat-pill">1. Dùng ngay trên trình duyệt</span>
              <h3>Web Chat không cần cài đặt</h3>
              <p>Lọc theo thẻ <code>Web</code> hoặc chọn các nền tảng như <strong>Google AI Studio</strong>, <strong>DeepSeek Chat</strong>, <strong>Qwen Chat</strong>, <strong>HuggingChat</strong>, <strong>Mistral Le Chat</strong>. Chỉ cần mở link, đăng nhập tài khoản Google/GitHub và dùng ngay.</p>
            </article>
            <article class="guide-card">
              <span class="hub-cat-pill">2. Lấy API Key miễn phí</span>
              <h3>4 bước bắt đầu trong 2 phút</h3>
              <ol class="guide-list">
                <li>Chọn <strong>Google AI Studio</strong>, <strong>Groq</strong>, <strong>OpenRouter</strong> (model đuôi <code>:free</code>) hoặc <strong>GitHub Models</strong>.</li>
                <li>Vào mục <em>API Keys → Create Key</em> (không yêu cầu thẻ thanh toán).</li>
                <li>Lưu key vào file <code>.env</code> trên máy cá nhân.</li>
                <li>Gọi API theo chuẩn OpenAI SDK (xem mẫu code ở Phần 5).</li>
              </ol>
            </article>
            <article class="guide-card">
              <span class="hub-cat-pill">3. Nguyên tắc bảo mật API</span>
              <h3>Tránh lộ khóa &amp; dính giới hạn</h3>
              <ul class="guide-list">
                <li><strong>Không bao giờ</strong> viết thẳng API Key vào HTML/JS công khai trên GitHub Pages.</li>
                <li>Thêm <code>.env</code> vào <code>.gitignore</code> trước khi commit code.</li>
                <li>Gói miễn phí có giới hạn số lượt/phút (RPM) — nên cài đặt cơ chế đợi 2–5 giây rồi thử lại khi gặp mã <code>429</code>.</li>
                <li>Đổi key ngay lập tức nếu lỡ chụp ảnh màn hình hoặc push nhầm.</li>
              </ul>
            </article>
          </div>
        </section>
      `
      : `
        <section class="guide-block" id="guide-free">
          <div class="guide-block-head">
            <span class="guide-block-kicker">PART 02 · 150+ FREE CLOUD LLMS</span>
            <h2 class="section-title" style="font-size:clamp(1.4rem,2.5vw,1.9rem);margin:0;">Using Free Web Chats &amp; Credit-Card-Free Developer APIs</h2>
            <p class="section-desc" style="margin:0;max-width:760px;">The <strong>Free Cloud LLMs</strong> tab tracks legitimate free web interfaces and developer API tiers across major providers.</p>
          </div>

          <div class="guide-cards-3">
            <article class="guide-card">
              <span class="hub-cat-pill">1. Instant Browser Chat</span>
              <h3>Zero-Setup Web UIs</h3>
              <p>Look for the <code>Web</code> badge — including <strong>Google AI Studio</strong>, <strong>DeepSeek Chat</strong>, <strong>Qwen Chat</strong>, <strong>HuggingChat</strong>, and <strong>Mistral Le Chat</strong>. Sign in with Google or GitHub and start chatting immediately.</p>
            </article>
            <article class="guide-card">
              <span class="hub-cat-pill">2. Free API Keys</span>
              <h3>4-Step Quick Start</h3>
              <ol class="guide-list">
                <li>Sign up at <strong>Google AI Studio</strong>, <strong>Groq</strong>, <strong>OpenRouter</strong> (<code>:free</code> models), or <strong>GitHub Models</strong>.</li>
                <li>Open <em>API Keys → Create Key</em> (no credit card required).</li>
                <li>Store the key in a local <code>.env</code> file.</li>
                <li>Call it with standard OpenAI SDK syntax (see Part 5).</li>
              </ol>
            </article>
            <article class="guide-card">
              <span class="hub-cat-pill">3. API Hygiene</span>
              <h3>Security &amp; Rate Limits</h3>
              <ul class="guide-list">
                <li><strong>Never</strong> embed API keys in public frontend HTML/JS or GitHub repositories.</li>
                <li>Add <code>.env</code> to <code>.gitignore</code> before your first commit.</li>
                <li>Free tiers enforce requests-per-minute (RPM) caps — handle HTTP <code>429</code> with exponential backoff.</li>
                <li>Revoke and rotate a key immediately if accidentally exposed.</li>
              </ul>
            </article>
          </div>
        </section>
      `;

    const sec3 = isVi
      ? `
        <section class="guide-block" id="guide-local">
          <div class="guide-block-head">
            <span class="guide-block-kicker">PHẦN 03 · 72 MODEL &amp; PHẦN MỀM OFFLINE</span>
            <h2 class="section-title" style="font-size:clamp(1.4rem,2.5vw,1.9rem);margin:0;">Hướng dẫn cài đặt &amp; chạy AI hoàn toàn Offline trên máy cá nhân</h2>
            <p class="section-desc" style="margin:0;max-width:760px;">Chạy AI cục bộ giúp bảo vệ tuyệt đối dữ liệu nhạy cảm, không tốn phí tháng và vẫn hoạt động khi mất Internet.</p>
          </div>

          <div class="guide-cards-2">
            <article class="guide-card">
              <span class="hub-cat-pill">Lộ trình A · Cho người mới (Giao diện bấm chuột)</span>
              <h3>Cài LM Studio (Windows / macOS / Linux)</h3>
              <ol class="guide-list">
                <li>Vào tab <strong>Offline Models &amp; Apps</strong> → mở link <strong>LM Studio</strong> và tải bộ cài chính chủ.</li>
                <li>Mở LM Studio → vào mục <em>Discover</em> (kính lúp), gõ tên model phù hợp RAM (ví dụ: <code>gemma-3-4b</code> hoặc <code>qwen2.5-coder-7b</code>).</li>
                <li>Chọn bản lượng tử hóa <code>Q4_K_M</code> (cân bằng tốt nhất giữa tốc độ, dung lượng và độ chính xác) rồi bấm <em>Download</em>.</li>
                <li>Chuyển sang tab <em>Chat</em>, chọn model vừa tải ở thanh trên cùng và bắt đầu trò chuyện offline.</li>
              </ol>
            </article>

            <article class="guide-card">
              <span class="hub-cat-pill">Lộ trình B · Cho lập trình viên (Nhẹ &amp; nối API/IDE)</span>
              <h3>Cài Ollama + Chạy trong 60 giây</h3>
              <ol class="guide-list">
                <li>Mở <strong>PowerShell</strong> (Windows) và chạy <code>winget install Ollama.Ollama</code> (hoặc tải từ ollama.com).</li>
                <li>Đóng mở lại cửa sổ Terminal để máy nhận lệnh <code>ollama</code>.</li>
                <li>Vào tab <strong>Offline Models &amp; Apps</strong> trên MaxLLM, lọc theo RAM của máy rồi bấm <code>Copy</code> lệnh <code>ollama run ...</code>.</li>
                <li>Dán lệnh vào Terminal → đợi tải model xong là chat trực tiếp được ngay. Gõ <code>/bye</code> để thoát.</li>
              </ol>
            </article>
          </div>
        </section>

        <section class="guide-block" id="guide-troubleshoot">
          <div class="guide-block-head">
            <span class="guide-block-kicker">PHẦN 04 · CHỌN MODEL THEO PHẦN CỨNG &amp; XỬ LÝ LỖI</span>
            <h2 class="section-title" style="font-size:clamp(1.4rem,2.5vw,1.9rem);margin:0;">Bảng chọn cấu hình RAM / VRAM &amp; Khắc phục sự cố thường gặp</h2>
          </div>

          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead>
                <tr>
                  <th>Cấu hình máy</th>
                  <th>Cỡ Model tối ưu (Q4_K_M)</th>
                  <th>Model gợi ý trên MaxLLM</th>
                  <th>Trải nghiệm thực tế</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>8GB RAM</strong> (Laptop văn phòng / không GPU rời)</td>
                  <td>1B – 4B (~1.5–3.2 GB)</td>
                  <td><code>gemma3:4b</code>, <code>qwen3:4b</code>, <code>qwen2.5-coder:3b</code>, <code>phi4-mini</code></td>
                  <td>Chạy ổn định, tóm tắt, học tập, viết code cơ bản, không tràn RAM.</td>
                </tr>
                <tr>
                  <td><strong>16GB RAM</strong> hoặc GPU 8GB VRAM</td>
                  <td>7B – 14B (~4.5–9 GB)</td>
                  <td><code>qwen2.5-coder:7b</code>, <code>deepseek-r1:7b</code>, <code>gemma3:12b</code>, <code>qwen2.5vl:7b</code></td>
                  <td>Điểm ngọt cho lập trình, suy luận, đọc ảnh và nối VS Code.</td>
                </tr>
                <tr>
                  <td><strong>24GB – 32GB RAM/VRAM</strong> (Mac M-series / RTX 3090-4090)</td>
                  <td>14B – 32B (~10–20 GB)</td>
                  <td><code>qwen2.5-coder:32b</code>, <code>deepseek-r1:32b</code>, <code>devstral</code>, <code>qwq</code></td>
                  <td>Chất lượng tiệm cận model cloud lớn, coding agent mượt mà.</td>
                </tr>
                <tr>
                  <td><strong>64GB+ Unified RAM</strong> / Workstation</td>
                  <td>70B+ (~40+ GB)</td>
                  <td><code>llama3.3:70b</code>, <code>qwen2.5:72b</code>, <code>deepseek-r1:70b</code></td>
                  <td>Phân tích tài liệu dài, nghiên cứu chuyên sâu hoàn toàn riêng tư.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="guide-cards-3">
            <article class="guide-card">
              <h3>Chạy quá chậm (1–2 token/giây)?</h3>
              <p>Nguyên nhân thường do model lớn hơn VRAM GPU khiến hệ thống phải chia sang CPU/RAM. Hãy hạ xuống cỡ nhỏ hơn 1 bậc (ví dụ từ 14B xuống 7B hoặc 4B) và kiểm tra bằng lệnh <code>ollama ps</code> để xem tỷ lệ chạy GPU/CPU.</p>
            </article>
            <article class="guide-card">
              <h3>Đầy ổ C khi tải nhiều model?</h3>
              <p>Xóa model ít dùng bằng <code>ollama rm &lt;tên_model&gt;</code>. Muốn chuyển thư mục lưu sang ổ D, tạo biến môi trường Windows <code>OLLAMA_MODELS=D:\\OllamaModels</code> rồi khởi động lại Ollama.</p>
            </article>
            <article class="guide-card">
              <h3>App báo lỗi không kết nối được localhost:11434?</h3>
              <p>Kiểm tra biểu tượng Ollama ở góc dưới thanh Taskbar xem đã chạy chưa, hoặc mở Terminal gõ <code>ollama serve</code>. Nếu dùng bản OpenAI SDK nhớ thêm hậu tố <code>/v1</code> ở cuối URL.</p>
            </article>
          </div>
        </section>
      `
      : `
        <section class="guide-block" id="guide-local">
          <div class="guide-block-head">
            <span class="guide-block-kicker">PART 03 · 72 OFFLINE MODELS &amp; LOCAL APPS</span>
            <h2 class="section-title" style="font-size:clamp(1.4rem,2.5vw,1.9rem);margin:0;">Installing &amp; Running Local AI Completely Offline</h2>
            <p class="section-desc" style="margin:0;max-width:760px;">Local inference keeps sensitive data on your device, eliminates monthly fees, and works without an internet connection.</p>
          </div>

          <div class="guide-cards-2">
            <article class="guide-card">
              <span class="hub-cat-pill">Path A · Visual GUI (Recommended for Beginners)</span>
              <h3>LM Studio Setup</h3>
              <ol class="guide-list">
                <li>Open the <strong>Offline Models &amp; Apps</strong> tab and download <strong>LM Studio</strong> from its official link.</li>
                <li>Open <em>Discover</em> inside LM Studio and search for a model matching your RAM (e.g., <code>gemma-3-4b</code> or <code>qwen2.5-coder-7b</code>).</li>
                <li>Pick the <code>Q4_K_M</code> quantization (best balance of memory, speed, and quality) and click <em>Download</em>.</li>
                <li>Switch to <em>Chat</em>, load the model at the top bar, and chat completely offline.</li>
              </ol>
            </article>

            <article class="guide-card">
              <span class="hub-cat-pill">Path B · Fast CLI &amp; Local API (Developers)</span>
              <h3>Ollama Setup in 60 Seconds</h3>
              <ol class="guide-list">
                <li>Run <code>winget install Ollama.Ollama</code> on Windows (or download from ollama.com on macOS/Linux).</li>
                <li>Reopen your terminal so <code>ollama</code> is on your PATH.</li>
                <li>Filter the <strong>Offline Models &amp; Apps</strong> tab by your RAM tier and click <code>Copy</code> on any <code>ollama run ...</code> command.</li>
                <li>Paste into your terminal — weights download once, then chat offline anytime (type <code>/bye</code> to exit).</li>
              </ol>
            </article>
          </div>
        </section>

        <section class="guide-block" id="guide-troubleshoot">
          <div class="guide-block-head">
            <span class="guide-block-kicker">PART 04 · HARDWARE SIZING &amp; TROUBLESHOOTING</span>
            <h2 class="section-title" style="font-size:clamp(1.4rem,2.5vw,1.9rem);margin:0;">RAM / VRAM Reference Table &amp; Common Fixes</h2>
          </div>

          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead>
                <tr>
                  <th>Hardware Tier</th>
                  <th>Optimal Model Size (Q4_K_M)</th>
                  <th>Recommended Models</th>
                  <th>Best Use Case</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>8GB RAM</strong> (Standard laptop / CPU)</td>
                  <td>1B – 4B (~1.5–3.2 GB)</td>
                  <td><code>gemma3:4b</code>, <code>qwen3:4b</code>, <code>qwen2.5-coder:3b</code>, <code>phi4-mini</code></td>
                  <td>Fast drafting, study help, lightweight coding, zero swap lag.</td>
                </tr>
                <tr>
                  <td><strong>16GB RAM</strong> or 8GB VRAM GPU</td>
                  <td>7B – 14B (~4.5–9 GB)</td>
                  <td><code>qwen2.5-coder:7b</code>, <code>deepseek-r1:7b</code>, <code>gemma3:12b</code>, <code>qwen2.5vl:7b</code></td>
                  <td>Sweet spot for IDE coding, reasoning, and vision tasks.</td>
                </tr>
                <tr>
                  <td><strong>24GB – 32GB RAM/VRAM</strong></td>
                  <td>14B – 32B (~10–20 GB)</td>
                  <td><code>qwen2.5-coder:32b</code>, <code>deepseek-r1:32b</code>, <code>devstral</code>, <code>qwq</code></td>
                  <td>Near-frontier quality and strong local coding agents.</td>
                </tr>
                <tr>
                  <td><strong>64GB+ Unified RAM</strong> / Workstation</td>
                  <td>70B+ (~40+ GB)</td>
                  <td><code>llama3.3:70b</code>, <code>qwen2.5:72b</code>, <code>deepseek-r1:70b</code></td>
                  <td>Deep research and long-document synthesis privately.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="guide-cards-3">
            <article class="guide-card">
              <h3>Very slow speed (1–2 tok/s)?</h3>
              <p>Your model likely spilled out of GPU VRAM onto system RAM/CPU. Drop down one size tier (e.g., 14B → 7B or 4B) and inspect GPU/CPU offload percentage with <code>ollama ps</code>.</p>
            </article>
            <article class="guide-card">
              <h3>Running low on C: drive space?</h3>
              <p>Delete unused models with <code>ollama rm &lt;model&gt;</code>. To relocate storage on Windows, set environment variable <code>OLLAMA_MODELS=D:\\OllamaModels</code> and restart Ollama.</p>
            </article>
            <article class="guide-card">
              <h3>Cannot reach localhost:11434?</h3>
              <p>Ensure Ollama is running in your system tray (or start it via <code>ollama serve</code>). When using OpenAI-compatible SDKs, remember the trailing <code>/v1</code> path.</p>
            </article>
          </div>
        </section>
      `;

    const secAgents = `
      <section class="guide-block" id="guide-agents">
        <div class="guide-block-head">
          <span class="guide-block-kicker">${isVi ? "PHẦN 05 · KẾT NỐI CODING AGENTS, IDE & API" : "PART 05 · CODING AGENTS, IDE & SDK SETUP"}</span>
          <h2 class="section-title" style="font-size:clamp(1.4rem,2.5vw,1.9rem);margin:0;">${esc(ui.agentsTitle)}</h2>
          <p class="section-desc" style="margin:0;max-width:740px;">${esc(ui.agentsDesc)}</p>
        </div>
        <div class="agents-grid">
          ${AGENT_CARDS.map(
            (c, idx) => `
              <article class="agent-card">
                <div class="hub-card-top">
                  <span class="hub-cat-pill">${esc(c.badge)}</span>
                  <button type="button" class="mini-btn" data-copy-agent="${idx}">${esc(ui.copyCmd)}</button>
                </div>
                <h3 class="hub-card-title">${esc(c.title[lang])}</h3>
                <p class="hub-card-desc">${esc(c.desc[lang])}</p>
                <pre><code>${esc(c.code)}</code></pre>
              </article>
            `
          ).join("")}
        </div>
      </section>
    `;

    const secFaq = `
      <section class="guide-block" id="guide-faq">
        <div class="guide-block-head">
          <span class="guide-block-kicker">${isVi ? "PHẦN 06 · GIẢI ĐÁP NHANH" : "PART 06 · QUICK ANSWERS"}</span>
          <h2 class="section-title" style="font-size:clamp(1.4rem,2.5vw,1.9rem);margin:0;">${esc(ui.faqTitle)}</h2>
        </div>
        <div class="faq-list">
          ${FAQS.map(
            (f, i) => `
              <details class="faq-item" ${i === 0 ? "open" : ""}>
                <summary>${esc(f.q[lang])}</summary>
                <p>${esc(f.a[lang])}</p>
              </details>
            `
          ).join("")}
        </div>
      </section>
    `;

    return tocHtml + sec1 + sec2 + sec3 + secAgents + secFaq;
  }

  const state = {
    lang: safeGetStorage(LANG_KEY) === "en" ? "en" : "vi",
    tab: "prompts",
    subFilter: "all",
    modality: "all",
    search: "",
    openPromptId: null
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch {}
    ta.remove();
    showToast(successMsg);
  }

  function getUi() {
    return UI_TEXT[state.lang];
  }

  function getCategoryLabel(catKey) {
    const found = PROMPT_CATS.find((c) => c.key === catKey);
    return found ? found[state.lang] : catKey;
  }

  /* -------------------- Theme -------------------- */
  function syncThemeIcons(theme) {
    const sun = document.querySelector("#themeToggle .icon-sun");
    const moon = document.querySelector("#themeToggle .icon-moon");
    if (sun && moon) {
      sun.hidden = theme !== "dark";
      moon.hidden = theme === "dark";
    }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0f1117" : "#f4f3ef");
  }

  function setTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    safeSetStorage(THEME_KEY, next);
    syncThemeIcons(next);
  }

  /* -------------------- Contextual Quick-Guide -------------------- */
  function renderQuickGuide() {
    const host = document.getElementById("tabQuickGuide");
    if (!host) return;
    const g = TAB_QUICK_GUIDES[state.tab];
    if (!g) {
      host.innerHTML = "";
      return;
    }
    const ui = getUi();
    const steps = g.steps[state.lang];
    host.innerHTML = `
      <details class="tab-guide">
        <summary>
          <span class="tab-guide-head">
            <span class="tab-guide-badge">${esc(ui.quickGuideBadge)}</span>
            <span>${esc(g.summary[state.lang])}</span>
          </span>
          <svg class="tab-guide-chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </summary>
        <div class="tab-guide-body">
          <div class="tab-guide-grid">
            ${steps
              .map(
                (s) => `
                  <div class="tab-guide-step">
                    <span class="tab-guide-step-num">${esc(s.num)}</span>
                    <h4>${esc(s.title)}</h4>
                    <p>${s.text}</p>
                  </div>
                `
              )
              .join("")}
          </div>
          <div class="tab-guide-foot">
            <span>${esc(g.foot[state.lang])}</span>
            <button type="button" class="mini-btn mini-btn-accent" data-jump-guide="${esc(g.target)}">${esc(ui.openDetailedGuide)}</button>
          </div>
        </div>
      </details>
    `;
  }

  /* -------------------- Sub-Filters & Modality Pills -------------------- */
  function renderSubFilters() {
    const el = document.getElementById("hubSubFilters");
    const modEl = document.getElementById("modalityPills");
    if (!el) return;

    if (state.tab === "prompts") {
      modEl.hidden = true;
      el.innerHTML = PROMPT_CATS.map(
        (f) => `<button type="button" class="filter-btn ${state.subFilter === f.key ? "active" : ""}" data-sub="${f.key}">${esc(f[state.lang])}</button>`
      ).join("");
      return;
    }

    if (state.tab === "free") {
      const ui = getUi();
      el.innerHTML = [
        `<button type="button" class="filter-btn ${state.subFilter === "all" ? "active" : ""}" data-sub="all">${esc(ui.all)} (${FREE_LLMS.length})</button>`,
        ...FREE_PROVIDERS.map(
          (p) => `<button type="button" class="filter-btn ${state.subFilter === p.key ? "active" : ""}" data-sub="${esc(p.key)}">${esc(p.name)} (${p.count})</button>`
        )
      ].join("");

      const mods = ["all", "Code", "Reasoning", "Vision", "Audio", "Image", "Embed"];
      modEl.hidden = false;
      modEl.innerHTML = mods
        .map(
          (m) => `<button type="button" class="mod-pill ${state.modality === m ? "active" : ""}" data-mod="${m}">${m === "all" ? esc(ui.all) : m}</button>`
        )
        .join("");
      return;
    }

    if (state.tab === "local") {
      modEl.hidden = true;
      el.innerHTML = LOCAL_FILTERS.map(
        (f) => `<button type="button" class="filter-btn ${state.subFilter === f.key ? "active" : ""}" data-sub="${f.key}">${esc(f[state.lang])}</button>`
      ).join("");
    }
  }

  /* -------------------- Render Main Content -------------------- */
  function renderContent() {
    const grid = document.getElementById("hubGrid");
    const agentsPanel = document.getElementById("agentsPanel");
    const controlsShell = document.getElementById("controlsShell");
    const countEl = document.getElementById("hubResultCount");
    const ui = getUi();
    const q = state.search.trim().toLowerCase();

    if (state.tab === "agents") {
      controlsShell.hidden = true;
      grid.hidden = true;
      agentsPanel.hidden = false;
      agentsPanel.innerHTML = buildFullGuideHtml(state.lang);
      return;
    }

    controlsShell.hidden = false;
    grid.hidden = false;
    agentsPanel.hidden = true;
    grid.classList.toggle("hub-grid-2", state.tab === "local");
    renderQuickGuide();

    if (state.tab === "prompts") {
      const items = PROMPTS.filter((p) => {
        if (state.subFilter !== "all" && p.category !== state.subFilter) return false;
        if (!q) return true;
        const hay = [p.title.vi, p.title.en, p.desc.vi, p.desc.en, p.prompt, ...p.models, getCategoryLabel(p.category)].join(" ").toLowerCase();
        return hay.includes(q);
      });

      countEl.textContent = ui.showing(items.length, PROMPTS.length);
      if (!items.length) {
        grid.innerHTML = `<div class="hub-empty">${esc(ui.noResults)}</div>`;
        return;
      }

      grid.innerHTML = items
        .map(
          (p) => `
            <article class="hub-card" data-open-prompt="${esc(p.id)}" tabindex="0" role="button">
              <div class="hub-card-top">
                <span class="hub-cat-pill">${esc(getCategoryLabel(p.category))}</span>
                <span class="hub-meta-mono">EN · ${esc(p.models.slice(0, 3).join(" / "))}</span>
              </div>
              <h3 class="hub-card-title">${esc(p.title[state.lang])}</h3>
              <p class="hub-card-desc">${esc(p.desc[state.lang])}</p>
              <div class="prompt-snippet">${esc(p.prompt)}</div>
              <div class="hub-card-foot">
                <button type="button" class="mini-btn" data-open-prompt="${esc(p.id)}">${esc(ui.viewFull)}</button>
                <button type="button" class="mini-btn mini-btn-accent" data-copy-prompt="${esc(p.id)}" data-stop-card="true">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                  <span>${esc(ui.copyPrompt)}</span>
                </button>
              </div>
            </article>
          `
        )
        .join("");
      return;
    }

    if (state.tab === "free") {
      const items = FREE_LLMS.filter((f) => {
        if (state.subFilter !== "all" && f.providerKey !== state.subFilter) return false;
        if (state.modality !== "all" && !f.modalities.includes(state.modality)) return false;
        if (!q) return true;
        const hay = [f.provider, f.model, f.note, ...f.modalities, ...f.access].join(" ").toLowerCase();
        return hay.includes(q);
      });

      countEl.textContent = ui.showing(items.length, FREE_LLMS.length);
      if (!items.length) {
        grid.innerHTML = `<div class="hub-empty">${esc(ui.noResults)}</div>`;
        return;
      }

      grid.innerHTML = items
        .map(
          (f) => `
            <article class="hub-card">
              <div class="hub-card-top">
                <span class="hub-cat-pill">${esc(f.provider)}</span>
                <span class="hub-meta-mono">${esc(f.note)}</span>
              </div>
              <h3 class="hub-card-title">${esc(f.model)}</h3>
              <div class="tag-row">
                ${f.modalities.map((m) => `<span class="spec-pill spec-pill-ram">${esc(m)}</span>`).join("")}
                ${f.access.map((a) => `<span class="tag">${esc(a)}</span>`).join("")}
              </div>
              <div class="hub-card-foot" style="margin-top:auto;">
                <a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer" class="mini-btn mini-btn-accent" style="width:100%;">
                  <span>${esc(ui.openSite)} · ${esc(f.provider)}</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
                </a>
              </div>
            </article>
          `
        )
        .join("");
      return;
    }

    // Local Models & Offline Apps
    const items = LOCAL_ITEMS.filter((m) => {
      if (state.subFilter !== "all" && m.ramTier !== state.subFilter) return false;
      if (!q) return true;
      const hay = [m.name, m.ramLabel, m.size, m.role.vi, m.role.en, m.desc.vi, m.desc.en, m.cmd, ...m.tags].join(" ").toLowerCase();
      return hay.includes(q);
    });

    countEl.textContent = ui.showing(items.length, LOCAL_ITEMS.length);
    if (!items.length) {
      grid.innerHTML = `<div class="hub-empty">${esc(ui.noResults)}</div>`;
      return;
    }

    grid.innerHTML = items
      .map((m) => {
        const isUrlCmd = /^https?:\/\//i.test(m.cmd);
        const actionHtml = isUrlCmd
          ? `<div class="hub-card-foot"><a href="${esc(m.url || m.cmd)}" target="_blank" rel="noopener noreferrer" class="mini-btn mini-btn-accent" style="width:100%;"><span>${esc(ui.openSite)} · ${esc(m.name)}</span><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg></a></div>`
          : `<div class="cmd-box"><code>$ ${esc(m.cmd)}</code><button type="button" class="cmd-copy" data-copy-cmd="${esc(m.cmd)}">${esc(ui.copyCmd)}</button></div>`;

        return `
          <article class="hub-card">
            <div class="hub-card-top">
              <span class="hub-cat-pill">${esc(m.role[state.lang])}</span>
              <div class="spec-pills">
                <span class="spec-pill">${esc(m.size)}</span>
                <span class="spec-pill spec-pill-ram">${esc(m.ramLabel)}</span>
              </div>
            </div>
            <h3 class="hub-card-title">${esc(m.name)}</h3>
            <p class="hub-card-desc">${esc(m.desc[state.lang])}</p>
            <div class="tag-row">
              ${m.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
            </div>
            ${actionHtml}
          </article>
        `;
      })
      .join("");
  }

  /* -------------------- Modal -------------------- */
  function openPromptModal(id) {
    const p = PROMPTS.find((item) => item.id === id);
    if (!p) return;
    const ui = getUi();
    state.openPromptId = id;

    document.getElementById("promptModalCat").textContent = `${getCategoryLabel(p.category)} · EN`;
    document.getElementById("promptModalTitle").textContent = p.title[state.lang];
    document.getElementById("promptModalDesc").textContent = p.desc[state.lang];
    document.getElementById("promptModalText").textContent = p.prompt;
    const tipEl = document.getElementById("promptModalTip");
    if (tipEl) tipEl.innerHTML = ui.modalTipHtml;
    document.getElementById("promptModalModelsLabel").textContent = ui.modalModels;
    document.getElementById("promptModalModels").innerHTML = p.models.map((m) => `<span class="tag">${esc(m)}</span>`).join("");
    document.getElementById("promptModalCopyLabel").textContent = ui.copyPrompt;
    document.getElementById("closePromptModalBtn").textContent = ui.close;

    document.getElementById("promptModal").hidden = false;
    document.body.classList.add("modal-open");
  }

  function closePromptModal() {
    const modal = document.getElementById("promptModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    state.openPromptId = null;
    document.body.classList.remove("modal-open");
  }

  function updateSearchPlaceholder() {
    const ui = getUi();
    const searchEl = document.getElementById("hubSearch");
    if (!searchEl) return;
    if (state.tab === "prompts") searchEl.placeholder = ui.searchPrompts;
    else if (state.tab === "free") searchEl.placeholder = ui.searchFree;
    else searchEl.placeholder = ui.searchLocal;
  }

  function switchTab(nextTab, syncHash = true) {
    if (!["prompts", "free", "local", "agents"].includes(nextTab)) return;
    state.tab = nextTab;
    state.subFilter = "all";
    state.modality = "all";
    state.search = "";
    const searchEl = document.getElementById("hubSearch");
    if (searchEl) searchEl.value = "";

    document.querySelectorAll("[data-tab]").forEach((btn) => {
      const active = btn.dataset.tab === nextTab;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    updateSearchPlaceholder();
    renderSubFilters();
    renderContent();

    if (syncHash) {
      const map = { prompts: "#prompts", free: "#free-llms", local: "#local-models", agents: "#guide" };
      history.replaceState(null, "", map[nextTab]);
    }
  }

  function jumpToGuideSection(sectionId) {
    switchTab("agents", true);
    requestAnimationFrame(() => {
      const target = sectionId ? document.getElementById(sectionId) : document.getElementById("agentsPanel");
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function applyLanguage(lang) {
    state.lang = lang === "en" ? "en" : "vi";
    safeSetStorage(LANG_KEY, state.lang);
    const ui = getUi();

    document.documentElement.lang = state.lang;
    document.title = ui.pageTitle;

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-ui]").forEach((el) => {
      const key = el.dataset.ui;
      if (typeof ui[key] === "string") el.textContent = ui[key];
    });

    updateSearchPlaceholder();
    renderSubFilters();
    renderContent();
    if (state.openPromptId) openPromptModal(state.openPromptId);
  }

  function initCounts() {
    document.getElementById("countPrompts").textContent = PROMPTS.length;
    document.getElementById("tabCountPrompts").textContent = PROMPTS.length;
    document.getElementById("countFree").textContent = FREE_LLMS.length;
    document.getElementById("tabCountFree").textContent = FREE_LLMS.length;
    document.getElementById("countLocal").textContent = LOCAL_ITEMS.length;
    document.getElementById("tabCountLocal").textContent = LOCAL_ITEMS.length;
  }

  function bindEvents() {
    document.getElementById("themeToggle")?.addEventListener("click", () => {
      setTheme((document.documentElement.getAttribute("data-theme") || "light") === "dark" ? "light" : "dark");
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    document.getElementById("openFullGuideBtn")?.addEventListener("click", () => {
      jumpToGuideSection("guide-prompts");
    });

    const toggle = document.getElementById("menuToggle");
    const nav = document.getElementById("navLinks");
    const closeDrawer = () => {
      nav?.classList.remove("open");
      toggle?.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
    };
    toggle?.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav?.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeDrawer();
    });

    const progress = document.getElementById("scrollProgress");
    const navbar = document.getElementById("navbar");
    document.addEventListener("click", (e) => {
      if (nav?.classList.contains("open") && navbar && !navbar.contains(e.target)) {
        closeDrawer();
      }
    });
    window.addEventListener("scroll", () => {
      const y = window.scrollY || window.pageYOffset || 0;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && total > 0) progress.style.width = `${Math.min(100, (y / total) * 100)}%`;
      navbar?.classList.toggle("scrolled", y > 24);
    }, { passive: true });

    document.getElementById("hubTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tab]");
      if (btn) switchTab(btn.dataset.tab);
    });

    document.getElementById("tabQuickGuide")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-jump-guide]");
      if (btn) jumpToGuideSection(btn.dataset.jumpGuide);
    });

    document.getElementById("hubSubFilters")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sub]");
      if (!btn) return;
      state.subFilter = btn.dataset.sub;
      renderSubFilters();
      renderContent();
    });

    document.getElementById("modalityPills")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mod]");
      if (!btn) return;
      state.modality = btn.dataset.mod;
      renderSubFilters();
      renderContent();
    });

    document.getElementById("hubSearch")?.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderContent();
    });

    const grid = document.getElementById("hubGrid");
    grid?.addEventListener("click", (e) => {
      const copyPromptBtn = e.target.closest("[data-copy-prompt]");
      if (copyPromptBtn) {
        const p = PROMPTS.find((item) => item.id === copyPromptBtn.dataset.copyPrompt);
        if (p) copyText(p.prompt, getUi().copiedPrompt);
        return;
      }
      const copyCmdBtn = e.target.closest("[data-copy-cmd]");
      if (copyCmdBtn) {
        copyText(copyCmdBtn.dataset.copyCmd, getUi().copiedCmd);
        return;
      }
      if (e.target.closest("[data-stop-card]")) return;
      const openPromptEl = e.target.closest("[data-open-prompt]");
      if (openPromptEl) openPromptModal(openPromptEl.dataset.openPrompt);
    });

    grid?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("article[data-open-prompt]");
        if (card) {
          e.preventDefault();
          openPromptModal(card.dataset.openPrompt);
        }
      }
    });

    document.getElementById("agentsPanel")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy-agent]");
      if (!btn) return;
      const item = AGENT_CARDS[Number(btn.dataset.copyAgent)];
      if (item) copyText(item.code, getUi().copiedCmd);
    });

    const modal = document.getElementById("promptModal");
    document.getElementById("closePromptModal")?.addEventListener("click", closePromptModal);
    document.getElementById("closePromptModalBtn")?.addEventListener("click", closePromptModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closePromptModal();
    });
    document.getElementById("promptModalCopyBtn")?.addEventListener("click", () => {
      const p = PROMPTS.find((item) => item.id === state.openPromptId);
      if (p) copyText(p.prompt, getUi().copiedPrompt);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        closePromptModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    syncThemeIcons(document.documentElement.getAttribute("data-theme") || "light");
    initCounts();
    bindEvents();

    const hash = window.location.hash;
    if (hash === "#free-llms") state.tab = "free";
    else if (hash === "#local-models") state.tab = "local";
    else if (hash === "#agents" || hash === "#guide" || hash.startsWith("#guide-")) state.tab = "agents";

    applyLanguage(state.lang);
    switchTab(state.tab, false);

    if (hash.startsWith("#guide-")) {
      requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  });
})();
