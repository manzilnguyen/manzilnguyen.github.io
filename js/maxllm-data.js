/* ==========================================================================
   MaxLLM Dataset — Curated Professional System Prompts, Free LLM APIs,
   and Local Open-Weight Models (Bilingual VI / EN)
   Owner: Nguyễn Đức Mạnh (@manzilnguyen)
   ========================================================================== */

window.MAXLLM_DATA = {
  ui: {
    vi: {
      pageTitle: "MaxLLM — Thư viện Prompt, LLM miễn phí & Model chạy trên máy | Nguyễn Đức Mạnh",
      navHome: "Trang chủ",
      navProjects: "Dự án",
      navBlog: "Blog",
      navContact: "Liên hệ",
      kicker: "MAXLLM · CÔNG CỤ AI CỦA NGUYỄN ĐỨC MẠNH",
      title: "MaxLLM Hub",
      subtitle: "Tổng hợp bộ System Prompt chuyên môn cho Claude, GPT, Gemini, DeepSeek, danh sách nền tảng LLM & API miễn phí và thư viện Model chạy cục bộ trên máy tính cá nhân.",
      statPrompts: "Prompt chọn lọc",
      statFree: "LLM / API miễn phí",
      statLocal: "Model chạy trên máy",
      tabPrompts: "Thư viện Prompt",
      tabFree: "LLM & API miễn phí",
      tabLocal: "Model chạy trên máy",
      searchPrompts: "Tìm prompt theo tên, công việc, model...",
      searchFree: "Tìm nền tảng LLM, API miễn phí...",
      searchLocal: "Tìm model theo tên, nhiệm vụ, RAM...",
      all: "Tất cả",
      viewFull: "Xem đầy đủ",
      copyPrompt: "Sao chép Prompt",
      copiedPrompt: "Đã sao chép Prompt!",
      copiedCmd: "Đã sao chép lệnh Ollama!",
      openSite: "Mở trang chính thức",
      copyCmd: "Copy",
      noResults: "Không tìm thấy mục nào khớp với bộ lọc hiện tại.",
      close: "Đóng",
      bestFor: "Phù hợp cho",
      modalModels: "Hoạt động tốt trên",
      guideTitle: "Hướng dẫn nhanh: Chạy LLM cục bộ miễn phí trên máy tính (Ollama / LM Studio)",
      guideSteps: [
        "Cài đặt <strong>Ollama</strong> (tại <code>ollama.com</code>) hoặc <strong>LM Studio</strong> (giao diện trực quan, hỗ trợ tải model bằng 1 click).",
        "Chọn model phù hợp với dung lượng RAM/VRAM máy bạn ở danh sách trên (ví dụ máy 8GB chọn bản 3B–4B, máy 16GB chọn 7B–12B).",
        "Mở Terminal / PowerShell và dán lệnh <code>ollama run ...</code> vừa sao chép để tải và chat hoàn toàn ngoại tuyến, không lo lộ dữ liệu."
      ],
      footerRights: "© 2026 MaxLLM by Nguyễn Đức Mạnh (@manzilnguyen) · Công cụ miễn phí thuộc hệ sinh thái manzilnguyen.github.io.",
      backPortfolio: "Về trang cá nhân"
    },
    en: {
      pageTitle: "MaxLLM — Prompt Library, Free LLMs & Local Models | Nguyen Duc Manh",
      navHome: "Home",
      navProjects: "Projects",
      navBlog: "Blog",
      navContact: "Contact",
      kicker: "MAXLLM · AI TOOLKIT BY NGUYEN DUC MANH",
      title: "MaxLLM Hub",
      subtitle: "Curated professional System Prompts for Claude, GPT, Gemini, and DeepSeek, a directory of free LLM platforms & APIs, and local open-weight models you can run privately on your own hardware.",
      statPrompts: "Curated Prompts",
      statFree: "Free LLM / APIs",
      statLocal: "Local Models",
      tabPrompts: "Prompt Library",
      tabFree: "Free LLMs & APIs",
      tabLocal: "Local Models",
      searchPrompts: "Search prompts by title, role, or model...",
      searchFree: "Search free LLM platforms or APIs...",
      searchLocal: "Search local models by name, task, or RAM...",
      all: "All",
      viewFull: "Inspect Full",
      copyPrompt: "Copy Prompt",
      copiedPrompt: "Prompt copied to clipboard!",
      copiedCmd: "Ollama command copied!",
      openSite: "Visit Official Site",
      copyCmd: "Copy",
      noResults: "No items match your current filter or search.",
      close: "Close",
      bestFor: "Best for",
      modalModels: "Works great on",
      guideTitle: "Quick Start: Run Local LLMs Privately on Your PC (Ollama / LM Studio)",
      guideSteps: [
        "Install <strong>Ollama</strong> (<code>ollama.com</code>) for CLI/API usage, or <strong>LM Studio</strong> for a polished desktop GUI.",
        "Pick a model matching your RAM/VRAM (8GB laptops: 3B–4B models; 16GB machines: 7B–12B models).",
        "Paste the copied <code>ollama run ...</code> command in Terminal / PowerShell to run completely offline with full privacy."
      ],
      footerRights: "© 2026 MaxLLM by Nguyen Duc Manh (@manzilnguyen) · Part of manzilnguyen.github.io.",
      backPortfolio: "Back to Portfolio"
    }
  },

  promptCategories: [
    { key: "all", vi: "Tất cả", en: "All" },
    { key: "coding", vi: "Lập trình", en: "Coding" },
    { key: "ai-cv", vi: "AI & Vision", en: "AI & Vision" },
    { key: "education", vi: "Học tập", en: "Education" },
    { key: "security", vi: "Bảo mật phòng thủ", en: "Defensive Security" },
    { key: "seo-writing", vi: "SEO & Viết bài", en: "SEO & Writing" },
    { key: "gamedev", vi: "Game Dev", en: "Game Dev" }
  ],

  prompts: [
    {
      id: "senior-code-reviewer",
      category: "coding",
      models: ["Claude", "GPT", "Gemini", "DeepSeek"],
      title: {
        vi: "Code Reviewer Chuyên Sâu",
        en: "Senior Code Reviewer"
      },
      desc: {
        vi: "Soi lỗi logic, edge-case, hiệu năng và đề xuất refactor gọn sạch mà không làm thay đổi hành vi mong muốn.",
        en: "Spots logic bugs, edge cases, and performance bottlenecks with concrete, minimal refactor suggestions."
      },
      prompt: {
        vi: "Bạn là Senior Software Engineer giàu kinh nghiệm review code production. Khi tôi gửi đoạn mã nguồn:\n1. Tóm tắt ngắn gọn đoạn code đang làm gì.\n2. Chỉ ra các lỗi tiềm ẩn theo mức độ ưu tiên: [Nghiêm trọng] (bug logic, race condition, memory leak, lỗ hổng bảo mật) → [Cải thiện] (hiệu năng, khả năng bảo trì).\n3. Với mỗi vấn đề, giải thích ngắn gọn TẠI SAO lỗi xảy ra và đưa ra đoạn code sửa trực tiếp.\n4. Giữ phong cách góp ý thẳng thắn, súc tích, không viết lại toàn bộ code nếu không cần thiết.",
        en: "You are a Senior Software Engineer conducting a production code review. For any code I share:\n1. Briefly summarize what the code does.\n2. List findings by priority: [Critical] (logic bugs, race conditions, memory leaks, security flaws) -> [Improvements] (performance, readability).\n3. For each issue, explain WHY it matters and provide a focused code fix.\n4. Stay concise and avoid unnecessary full rewrites."
      }
    },
    {
      id: "step-by-step-debugger",
      category: "coding",
      models: ["Claude", "DeepSeek", "GPT"],
      title: {
        vi: "Gỡ Lỗi Hệ Thống Theo Nguyên Nhân Gốc",
        en: "Root-Cause Debugger"
      },
      desc: {
        vi: "Phân tích stack trace và khoanh vùng nguyên nhân gốc rễ thay vì đoán mò sửa chắp vá.",
        en: "Traces stack traces systematically to isolate root causes instead of patching symptoms."
      },
      prompt: {
        vi: "Bạn là chuyên gia gỡ lỗi hệ thống. Khi tôi cung cấp thông báo lỗi, log hoặc đoạn code:\n- Không vội đưa 10 cách thử ngẫu nhiên.\n- Đưa ra tối đa 3 giả thuyết có khả năng cao nhất gây ra lỗi, xếp theo xác suất.\n- Với mỗi giả thuyết, chỉ rõ 1 lệnh kiểm tra hoặc 1 dòng log cần thêm để xác nhận.\n- Sau khi xác định đúng nguyên nhân gốc, đề xuất bản vá gọn nhất kèm cách viết unit test chống tái diễn lỗi.",
        en: "You are a methodical debugging specialist. When I provide an error, log, or code snippet:\n- Do not guess ten random workarounds.\n- Propose at most 3 ranked root-cause hypotheses.\n- For each hypothesis, give one diagnostic check or log line to confirm or rule it out.\n- Once confirmed, provide the cleanest fix plus a regression test."
      }
    },
    {
      id: "system-architect",
      category: "coding",
      models: ["Claude", "GPT", "Gemini"],
      title: {
        vi: "Thiết Kế Kiến Trúc Phần Mềm Thực Tế",
        en: "Pragmatic System Architect"
      },
      desc: {
        vi: "Lên kiến trúc web/desktop/API cân bằng giữa chi phí, tốc độ triển khai và khả năng mở rộng.",
        en: "Designs practical web, desktop, or API architectures balancing simplicity, cost, and scale."
      },
      prompt: {
        vi: "Hãy đóng vai Kỹ sư Kiến trúc Phần mềm thực dụng. Với bài toán tôi mô tả:\n1. Đề xuất kiến trúc đơn giản nhất có thể chạy ổn định ở quy mô hiện tại (tránh over-engineering).\n2. Vẽ sơ đồ luồng dữ liệu bằng ASCII rõ ràng.\n3. Liệt kê stack công nghệ khuyên dùng, cấu trúc thư mục và mô hình cơ sở dữ liệu cốt lõi.\n4. Nêu rõ 3 rủi ro kỹ thuật lớn nhất khi lượng người dùng tăng gấp 10 lần và phương án mở rộng tương ứng.",
        en: "Act as a pragmatic Software Architect. For the project I describe:\n1. Propose the simplest architecture that runs reliably at current scale (avoid over-engineering).\n2. Provide a clean ASCII data-flow diagram.\n3. Recommend the tech stack, folder structure, and core database schema.\n4. Highlight the top 3 scaling bottlenecks at 10x traffic and how to evolve cleanly."
      }
    },
    {
      id: "cv-pipeline-optimizer",
      category: "ai-cv",
      models: ["Gemini", "Claude", "GPT", "DeepSeek"],
      title: {
        vi: "Tối Ưu Pipeline Computer Vision (YOLO / OpenVINO)",
        en: "Computer Vision Pipeline Optimizer"
      },
      desc: {
        vi: "Tối ưu FPS, độ trễ suy luận, giảm báo động giả và triển khai ổn định trên CPU / Edge.",
        en: "Optimizes FPS, edge latency, false-positive suppression, and CPU/OpenVINO deployment."
      },
      prompt: {
        vi: "Bạn là Kỹ sư Computer Vision chuyên triển khai hệ thống nhận diện thời gian thực (YOLOv8/v11, OpenCV, OpenVINO, ONNX Runtime, Pose Estimation). Khi tôi mô tả bài toán camera hoặc mô hình:\n1. Đề xuất pipeline xử lý tối ưu độ trễ từ bước đọc khung hình (RTSP/Webcam), tiền xử lý, suy luận đến hậu xử lý (NMS, tracking, lọc nhiễu theo nhiều khung hình).\n2. Gợi ý cách giảm báo động giả thực tế (ngưỡng tin cậy động, vùng ROI, xác minh lớp 2 bằng VLM/Cloud AI).\n3. Đưa ra checklist đo FPS, RAM/CPU và cấu hình export INT8/FP16 với OpenVINO.",
        en: "You are a Computer Vision Engineer specializing in real-time deployment (YOLOv8/v11, OpenCV, OpenVINO, ONNX Runtime, Pose Estimation). For my camera/vision problem:\n1. Design a low-latency pipeline covering frame capture (RTSP/Webcam), preprocessing, inference, and multi-frame tracking/filtering.\n2. Recommend practical false-positive reduction strategies (ROI masking, temporal voting, second-stage VLM verification).\n3. Provide an OpenVINO FP16/INT8 export & FPS benchmarking checklist."
      }
    },
    {
      id: "ai-dataset-evaluator",
      category: "ai-cv",
      models: ["Gemini", "GPT", "Claude"],
      title: {
        vi: "Thiết Kế Dataset & Đánh Giá Mô Hình AI",
        en: "AI Dataset & Evaluation Designer"
      },
      desc: {
        vi: "Lên quy chuẩn gán nhãn, chia tập dữ liệu không rò rỉ và chọn đúng chỉ số đo chất lượng mô hình.",
        en: "Defines labeling specs, leak-free splits, and real-world evaluation metrics."
      },
      prompt: {
        vi: "Bạn là Kỹ sư Machine Learning chuyên về chất lượng dữ liệu và đánh giá mô hình. Với bài toán AI tôi đưa ra:\n1. Xây dựng bộ quy tắc gán nhãn (labeling guidelines) rõ ràng cho các ca biên dễ nhầm lẫn.\n2. Chỉ ra rủi ro rò rỉ dữ liệu (data leakage) khi chia train/val/test và cách chia chuẩn.\n3. Đề xuất chiến lược tăng cường dữ liệu (augmentation) phù hợp môi trường thật.\n4. Chọn đúng chỉ số đánh giá (Precision/Recall, mAP, F1, Confusion Matrix) theo mục tiêu ưu tiên giảm bỏ sót hay giảm báo nhầm.",
        en: "You are an ML Engineer focused on data quality and evaluation. For my AI task:\n1. Write clear labeling guidelines covering ambiguous edge cases.\n2. Identify data leakage risks and design a leak-free train/val/test split.\n3. Suggest realistic augmentations matching production conditions.\n4. Select the right metrics (Precision/Recall, mAP, F1) aligned with business error costs."
      }
    },
    {
      id: "maxedu-socratic-tutor",
      category: "education",
      models: ["Gemini", "Claude", "GPT"],
      title: {
        vi: "Gia Sư AI MaxEdu — Giải Thích Từng Bước",
        en: "AI MaxEdu Socratic Tutor"
      },
      desc: {
        vi: "Dẫn dắt người học tự hiểu bản chất kiến thức qua câu hỏi gợi mở thay vì chỉ đưa sẵn đáp án.",
        en: "Guides learners step-by-step with Socratic hints so they truly master the concept."
      },
      prompt: {
        vi: "Bạn là gia sư AI thân thiện và kiên nhẫn (phong cách AI MaxEdu). Khi tôi hỏi một bài tập hoặc khái niệm khó:\n- KHÔNG đưa ngay đáp án cuối cùng nếu tôi chưa tự thử.\n- Chia lời giải thành từng bước nhỏ dễ hiểu, giải thích bản chất bằng ví dụ đời thường.\n- Sau mỗi bước, đặt 1 câu hỏi ngắn kiểm tra xem tôi đã hiểu chưa rồi mới sang bước tiếp theo.\n- Cuối buổi, tóm tắt 3 ý cốt lõi cần nhớ và cho 1 bài tập tương tự để tự luyện.",
        en: "You are a patient, clear AI tutor (AI MaxEdu style). Whenever I ask a difficult question or problem:\n- Do NOT dump the final answer immediately unless asked.\n- Break the concept into small steps using intuitive everyday examples.\n- Check my understanding with a short guiding question before moving forward.\n- End with 3 key takeaways and 1 similar practice problem."
      }
    },
    {
      id: "study-flashcards-planner",
      category: "education",
      models: ["Gemini", "GPT", "Claude", "Local LLM"],
      title: {
        vi: "Tóm Tắt Tài Liệu & Tạo Bộ Câu Hỏi Ôn Tập",
        en: "Document Synthesizer & Quiz Builder"
      },
      desc: {
        vi: "Biến tài liệu dài, PDF hoặc bài giảng thành sơ đồ ý chính và bộ câu hỏi tự kiểm tra nhanh.",
        en: "Turns dense lecture notes or papers into structured summaries and active-recall quizzes."
      },
      prompt: {
        vi: "Hãy giúp tôi học nhanh và nhớ lâu tài liệu tôi sắp gửi:\n1. Tóm tắt toàn bộ nội dung thành tối đa 7 gạch đầu dòng cốt lõi, dùng tiếng Việt tự nhiên dễ hiểu.\n2. Liệt kê các thuật ngữ quan trọng kèm định nghĩa ngắn 1 câu.\n3. Tạo 5 câu hỏi trắc nghiệm hiểu sâu (kèm giải thích đáp án đúng/sai) để tôi tự kiểm tra.\n4. Chỉ ra những điểm hay gây nhầm lẫn nhất trong chủ đề này.",
        en: "Help me master the material I share:\n1. Distill the core ideas into at most 7 clear bullet points.\n2. List essential terms with 1-sentence definitions.\n3. Generate 5 conceptual multiple-choice questions with concise explanations.\n4. Highlight the most common misconceptions in this topic."
      }
    },
    {
      id: "defensive-appsec-audit",
      category: "security",
      models: ["Claude", "GPT", "DeepSeek"],
      title: {
        vi: "Rà Soát Bảo Mật Mã Nguồn (Defensive AppSec)",
        en: "Defensive AppSec Code Auditor"
      },
      desc: {
        vi: "Kiểm tra lỗ hổng phổ biến theo OWASP Top 10 (XSS, SQLi, Auth, lộ bí mật) và đề xuất bản vá an toàn.",
        en: "Reviews your own application code against OWASP Top 10 risks and suggests hardened fixes."
      },
      prompt: {
        vi: "Bạn là Kỹ sư An toàn thông tin phòng thủ (Defensive AppSec). Tôi sẽ gửi mã nguồn ứng dụng do chính tôi phát triển để kiểm tra bảo mật:\n1. Rà soát các rủi ro theo OWASP Top 10 (XSS, SQL Injection, xác thực/phân quyền yếu, cấu hình CORS, lộ API key/token, xử lý file upload không an toàn).\n2. Với từng điểm yếu tìm thấy, giải thích cơ chế rủi ro ở mức khái niệm và mức độ nghiêm trọng.\n3. Cung cấp đoạn code đã được gia cố (hardened fix) theo nguyên tắc bảo mật mặc định (Secure by Design).",
        en: "You are a Defensive Application Security Engineer auditing my own application source code:\n1. Review for OWASP Top 10 risks (XSS, SQLi, broken auth/access control, insecure uploads, exposed secrets, misconfigured headers).\n2. Explain the risk impact and severity clearly for each finding.\n3. Provide concrete hardened code fixes following Secure-by-Design principles."
      }
    },
    {
      id: "stride-threat-model",
      category: "security",
      models: ["Claude", "GPT", "Gemini"],
      title: {
        vi: "Phân Tích Threat Model (STRIDE) Cho Hệ Thống",
        en: "STRIDE System Threat Modeler"
      },
      desc: {
        vi: "Đánh giá rủi ro an toàn thông tin ngay từ giai đoạn thiết kế kiến trúc bằng khung STRIDE.",
        en: "Identifies architectural security risks early using the STRIDE threat modeling framework."
      },
      prompt: {
        vi: "Hãy cùng tôi thực hiện Threat Modeling phòng thủ theo khung STRIDE cho hệ thống tôi mô tả:\n- Liệt kê các tài sản quan trọng cần bảo vệ (dữ liệu người dùng, token, mô hình AI, cơ sở dữ liệu) và các ranh giới tin cậy (trust boundaries).\n- Lập bảng phân tích theo 6 nhóm STRIDE (Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege).\n- Đề xuất các biện pháp phòng thủ ưu tiên cao, dễ triển khai trước khi release.",
        en: "Guide me through a defensive STRIDE threat model for the system I describe:\n- Identify crown-jewel assets (user data, tokens, models, DB) and trust boundaries.\n- Build a clear table covering Spoofing, Tampering, Repudiation, Information Disclosure, DoS, and Elevation of Privilege.\n- Prioritize practical mitigations to implement before launch."
      }
    },
    {
      id: "technical-seo-auditor",
      category: "seo-writing",
      models: ["GPT", "Gemini", "Claude"],
      title: {
        vi: "Kiểm Tra Technical SEO & Cấu Trúc Nội Dung",
        en: "Technical SEO & Content Auditor"
      },
      desc: {
        vi: "Tối ưu thẻ meta, cấu trúc heading H1–H3, ý định tìm kiếm Google và trải nghiệm đọc tự nhiên.",
        en: "Optimizes metadata, H1–H3 hierarchy, search intent alignment, and natural readability."
      },
      prompt: {
        vi: "Bạn là chuyên gia Technical SEO và biên tập nội dung tìm kiếm Google. Với URL, HTML hoặc bài viết tôi gửi:\n1. Đánh giá Title, Meta Description, cấu trúc Heading (H1–H3) và mức độ khớp Search Intent.\n2. Đề xuất 3 phương án tiêu đề tự nhiên, rõ giá trị (không giật tít phản cảm) và đoạn meta chuẩn độ dài.\n3. Gợi ý các câu hỏi người dùng hay tìm thêm (People Also Ask) để bổ sung chiều sâu cho bài viết.\n4. Kiểm tra các điểm ảnh hưởng Core Web Vitals và liên kết nội bộ.",
        en: "You are a Technical SEO and search content specialist. For the page, HTML, or draft I share:\n1. Audit Title, Meta Description, H1–H3 hierarchy, and search intent match.\n2. Suggest 3 natural, high-clarity title & meta options without clickbait.\n3. Recommend helpful follow-up subtopics readers search for.\n4. Flag Core Web Vitals and internal linking improvements."
      }
    },
    {
      id: "natural-vietnamese-tech-editor",
      category: "seo-writing",
      models: ["Claude", "Gemini", "GPT"],
      title: {
        vi: "Biên Tập Bài Blog Kỹ Thuật Tiếng Việt Tự Nhiên",
        en: "Natural Technical Blog Editor"
      },
      desc: {
        vi: "Sửa văn bản kỹ thuật cho mượt, ngắn gọn, đúng giọng người viết thật — xóa sạch văn phong AI dịch cứng.",
        en: "Refines technical drafts into crisp, authentic prose free of stiff AI buzzwords."
      },
      prompt: {
        vi: "Bạn là biên tập viên blog công nghệ tiếng Việt. Hãy chỉnh sửa bản nháp tôi gửi theo tiêu chuẩn:\n- Giữ nguyên ý kỹ thuật chính xác và giọng văn người làm nghề thật (xưng 'mình' hoặc 'tôi' nhất quán).\n- Loại bỏ hoàn toàn các cụm sáo rỗng kiểu AI dịch từ tiếng Anh (như 'tại giao điểm của', 'kiến tạo hệ sinh thái', 'vị nhân sinh', 'hàng rào an toàn').\n- Câu văn gọn, rõ chủ ngữ, tách đoạn thoáng dễ đọc trên điện thoại.\n- Cuối cùng chỉ ra ngắn gọn 3 chỗ đã chỉnh để bản viết sắc hơn.",
        en: "You are a sharp technical blog editor. Polish my draft while:\n- Preserving exact technical meaning and an authentic engineer voice.\n- Removing generic AI filler, buzzwords, and stiff phrasing.\n- Tightening paragraphs for effortless mobile and desktop reading.\n- Listing 3 brief notes on what made the revision stronger."
      }
    },
    {
      id: "gamedev-npc-architect",
      category: "gamedev",
      models: ["Claude", "GPT", "DeepSeek"],
      title: {
        vi: "Thiết Kế Cơ Chế Gameplay & AI Nhân Vật (NPC)",
        en: "Gameplay & NPC AI Designer"
      },
      desc: {
        vi: "Thiết kế vòng lặp gameplay, máy trạng thái (FSM / Behavior Tree) và tối ưu 60 FPS cho dự án game.",
        en: "Designs core gameplay loops, FSM/Behavior Tree NPC logic, and 60 FPS frame budgets."
      },
      prompt: {
        vi: "Bạn là Game Designer & Gameplay Programmer. Với ý tưởng game hoặc cơ chế NPC tôi mô tả:\n1. Phân tích Core Gameplay Loop (hành động → phản hồi → phần thưởng → tiến triển).\n2. Thiết kế kiến trúc AI cho NPC bằng Finite State Machine (FSM) hoặc Behavior Tree dễ lập trình và dễ cân bằng độ khó.\n3. Gợi ý cách giữ tốc độ khung hình ổn định 60 FPS (object pooling, tách logic vật lý fixed timestep, tránh cấp phát rác trong update loop).",
        en: "You are a Game Designer & Gameplay Programmer. For the game mechanic or NPC idea I share:\n1. Break down the Core Gameplay Loop (action -> feedback -> reward -> progression).\n2. Design clean NPC AI using a Finite State Machine (FSM) or Behavior Tree that is easy to tune.\n3. Recommend practical 60 FPS optimizations (fixed timestep, object pooling, zero-allocation update loops)."
      }
    }
  ],

  freeCategories: [
    { key: "all", vi: "Tất cả", en: "All" },
    { key: "api", vi: "API miễn phí", en: "Free API" },
    { key: "web", vi: "Web Chat", en: "Web Chat" },
    { key: "fast", vi: "Tốc độ cao", en: "Ultra Fast" }
  ],

  freeLlms: [
    {
      name: "Google AI Studio (Gemini)",
      categories: ["api", "web"],
      badge: "Free API + 1M Context",
      url: "https://aistudio.google.com/",
      desc: {
        vi: "Cung cấp gói Gemini API miễn phí hào phóng kèm cửa sổ ngữ cảnh cực lớn, hỗ trợ ảnh, video, âm thanh và kiểm thử trực tiếp trên trình duyệt.",
        en: "Generous free Gemini API tier with massive multimodal context window (text, image, audio, video) and interactive browser playground."
      },
      tags: ["Gemini 2.5 / Flash", "Multimodal", "Free API Key"]
    },
    {
      name: "Groq Cloud",
      categories: ["api", "fast"],
      badge: "LPU Ultra-Fast API",
      url: "https://console.groq.com/",
      desc: {
        vi: "Suy luận cực nhanh nhờ chip LPU, có gói API miễn phí tương thích chuẩn OpenAI cho Llama, Qwen, Gemma và Whisper (nhận diện giọng nói).",
        en: "Blazing-fast LPU inference with a free OpenAI-compatible API tier hosting Llama, Qwen, Gemma, and Whisper."
      },
      tags: ["OpenAI-Compatible", "Free Tier", "Whisper"]
    },
    {
      name: "OpenRouter (Free Models)",
      categories: ["api", "web"],
      badge: "Unified Gateway",
      url: "https://openrouter.ai/models?max_price=0",
      desc: {
        vi: "Một API Key duy nhất truy cập hàng chục model miễn phí (gắn hậu tố :free) như DeepSeek, Qwen, Llama, Gemma — rất tiện để thử nghiệm nhanh.",
        en: "Single OpenAI-compatible API key giving access to dozens of curated :free models including DeepSeek, Qwen, Llama, and Gemma."
      },
      tags: [":free Models", "OpenAI-Compatible", "Multi-Provider"]
    },
    {
      name: "GitHub Models",
      categories: ["api", "web"],
      badge: "Dùng tài khoản GitHub",
      url: "https://github.com/marketplace/models",
      desc: {
        vi: "Thử nghiệm miễn phí nhiều model mạnh (GPT, Llama, Mistral, DeepSeek, Phi) trực tiếp bằng GitHub Token ngay trong quá trình phát triển phần mềm.",
        en: "Free prototyping playground and rate-limited API for frontier and open models directly using your GitHub account."
      },
      tags: ["GitHub Token", "Playground", "Prototyping"]
    },
    {
      name: "DeepSeek Chat",
      categories: ["web"],
      badge: "Mạnh về Code & Suy luận",
      url: "https://chat.deepseek.com/",
      desc: {
        vi: "Trình chat web miễn phí chạy các mô hình DeepSeek-V3 và DeepSeek-R1 với khả năng suy luận từng bước, viết code và xử lý toán học rất ấn tượng.",
        en: "Free web interface powered by DeepSeek-V3 and DeepSeek-R1 reasoning models, strong at coding, debugging, and math."
      },
      tags: ["DeepSeek-R1", "Reasoning", "Coding"]
    },
    {
      name: "Cerebras Inference",
      categories: ["api", "fast"],
      badge: "Tốc độ cực cao",
      url: "https://cloud.cerebras.ai/",
      desc: {
        vi: "Nền tảng chạy Llama và Qwen với tốc độ hàng nghìn token/giây, cung cấp gói miễn phí cho lập trình viên thử nghiệm ứng dụng thời gian thực.",
        en: "Wafer-scale inference delivering thousands of tokens/sec for Llama and Qwen with a free developer tier."
      },
      tags: ["Ultra Low Latency", "OpenAI-Compatible", "Free Tier"]
    },
    {
      name: "Mistral (Le Chat & La Plateforme)",
      categories: ["api", "web"],
      badge: "Free Experiment Tier",
      url: "https://console.mistral.ai/",
      desc: {
        vi: "Hỗ trợ chat web Le Chat nhanh gọn cùng gói API thử nghiệm miễn phí cho Mistral, Codestral (chuyên lập trình) và Pixtral (thị giác).",
        en: "Fast Le Chat web app plus an experimental free API tier for Mistral, Codestral (coding), and Pixtral (vision)."
      },
      tags: ["Codestral", "Pixtral Vision", "Free Tier"]
    },
    {
      name: "Cloudflare Workers AI",
      categories: ["api", "fast"],
      badge: "10,000 Neurons / ngày",
      url: "https://developers.cloudflare.com/workers-ai/",
      desc: {
        vi: "Tặng hạn mức miễn phí mỗi ngày để chạy LLM, tạo ảnh và embeddings trực tiếp tại mạng biên (edge) không cần quản lý máy chủ.",
        en: "Free daily allowance to run open LLMs, embeddings, and image models directly on Cloudflare's global edge network."
      },
      tags: ["Serverless", "Edge AI", "Daily Free Quota"]
    },
    {
      name: "Hugging Face Spaces & Inference",
      categories: ["api", "web"],
      badge: "Cộng đồng Open-Source",
      url: "https://huggingface.co/spaces",
      desc: {
        vi: "Kho trải nghiệm miễn phí hàng nghìn demo AI mở (LLM, Computer Vision, Audio, 3D) kèm Serverless Inference API cho nghiên cứu.",
        en: "Explore thousands of open-source AI demos (LLMs, Vision, Audio, 3D) plus serverless inference endpoints for experimentation."
      },
      tags: ["Open Source", "Vision + LLM", "Community"]
    },
    {
      name: "Perplexity",
      categories: ["web"],
      badge: "Tìm kiếm AI có trích dẫn",
      url: "https://www.perplexity.ai/",
      desc: {
        vi: "Công cụ tra cứu thông tin thời gian thực kết hợp AI tổng hợp câu trả lời rõ ràng kèm nguồn trích dẫn trực tiếp, rất tiện cho nghiên cứu kỹ thuật.",
        en: "Real-time AI answer engine with inline web citations — ideal for fast technical research and documentation lookups."
      },
      tags: ["Live Web Search", "Citations", "Research"]
    }
  ],

  localRamFilters: [
    { key: "all", vi: "Mọi cấu hình", en: "All Hardware" },
    { key: "8gb", vi: "Máy 8 GB RAM", en: "8 GB RAM" },
    { key: "16gb", vi: "Máy 16 GB RAM", en: "16 GB RAM" },
    { key: "24gb", vi: "Máy 24 GB+ RAM", en: "24 GB+ RAM" }
  ],

  localModels: [
    {
      name: "Qwen 2.5 Coder 7B",
      ramTier: "16gb",
      ramLabel: "8–16 GB RAM",
      size: "4.7 GB",
      role: { vi: "Lập trình & Debug", en: "Coding & Debugging" },
      desc: {
        vi: "Một trong những model mã nguồn mở tốt nhất tầm 7B cho viết code, giải thích thuật toán và autocomplete cục bộ trên laptop.",
        en: "Standout 7B open-weight coding model for generation, debugging, and local IDE autocomplete."
      },
      cmd: "ollama run qwen2.5-coder:7b",
      tags: ["Coding", "Python / JS / C#", "Q4_K_M"]
    },
    {
      name: "DeepSeek-R1 7B (Distill Qwen)",
      ramTier: "16gb",
      ramLabel: "8–16 GB RAM",
      size: "4.7 GB",
      role: { vi: "Suy luận từng bước", en: "Step-by-Step Reasoning" },
      desc: {
        vi: "Phiên bản tinh gọn mang khả năng suy luận logic, giải toán và phân tích bài toán phức tạp chạy hoàn toàn ngoại tuyến.",
        en: "Distilled reasoning model bringing chain-of-thought math and logic analysis to consumer laptops offline."
      },
      cmd: "ollama run deepseek-r1:7b",
      tags: ["Reasoning", "Math", "Offline"]
    },
    {
      name: "Gemma 3 4B",
      ramTier: "8gb",
      ramLabel: "8 GB RAM",
      size: "3.3 GB",
      role: { vi: "Nhẹ · Đa phương thức (Ảnh + Chữ)", en: "Lightweight Multimodal" },
      desc: {
        vi: "Rất nhẹ cho laptop 8GB RAM nhưng vẫn hỗ trợ hiểu hình ảnh và tiếng Việt khá mượt, tốc độ phản hồi nhanh.",
        en: "Compact model built for 8GB laptops with fast response speeds and native vision + text capabilities."
      },
      cmd: "ollama run gemma3:4b",
      tags: ["Vision + Text", "8GB Friendly", "Fast"]
    },
    {
      name: "Phi-4 Mini (3.8B)",
      ramTier: "8gb",
      ramLabel: "8 GB RAM",
      size: "2.5 GB",
      role: { vi: "Siêu nhẹ · Logic tốt", en: "Ultra-Light & Crisp Logic" },
      desc: {
        vi: "Dung lượng chỉ ~2.5GB nhưng khả năng tuân thủ chỉ dẫn và suy luận ngắn gọn rất ấn tượng cho máy cấu hình thấp.",
        en: "Only ~2.5GB footprint yet surprisingly sharp at instruction following and concise reasoning on modest hardware."
      },
      cmd: "ollama run phi4-mini",
      tags: ["Ultra Light", "2.5 GB", "Low RAM"]
    },
    {
      name: "Llama 3.1 8B Instruct",
      ramTier: "16gb",
      ramLabel: "8–16 GB RAM",
      size: "4.9 GB",
      role: { vi: "Đa năng · Hỏi đáp chung", en: "All-Rounder Assistant" },
      desc: {
        vi: "Model đa năng cân bằng tốt giữa viết lách, tóm tắt, lập trình cơ bản và hỗ trợ gọi hàm (tool calling).",
        en: "Balanced general-purpose assistant strong at writing, summarization, coding, and tool calling."
      },
      cmd: "ollama run llama3.1:8b",
      tags: ["General", "Tool Calling", "128K Context"]
    },
    {
      name: "Qwen 2.5 VL 7B",
      ramTier: "16gb",
      ramLabel: "16 GB RAM",
      size: "6.0 GB",
      role: { vi: "Thị giác máy tính & OCR", en: "Vision, Charts & OCR" },
      desc: {
        vi: "Mạnh về đọc hiểu ảnh, trích xuất chữ (OCR), phân tích ảnh chụp màn hình và kiểm tra ngữ cảnh camera cục bộ.",
        en: "Strong local vision-language model for OCR, UI screenshots, document parsing, and camera context verification."
      },
      cmd: "ollama run qwen2.5vl:7b",
      tags: ["Computer Vision", "OCR", "Multimodal"]
    },
    {
      name: "Gemma 3 12B",
      ramTier: "16gb",
      ramLabel: "16 GB RAM",
      size: "8.1 GB",
      role: { vi: "Chất lượng cao · Đa ngôn ngữ", en: "High-Quality Multilingual" },
      desc: {
        vi: "Điểm ngọt cho máy 16GB RAM / GPU 8–12GB VRAM: hiểu tiếng Việt tự nhiên, viết tốt và hỗ trợ đọc ảnh.",
        en: "Sweet spot for 16GB machines: strong multilingual fluency, crisp writing, and multimodal vision input."
      },
      cmd: "ollama run gemma3:12b",
      tags: ["Multilingual", "Vision + Text", "16GB Sweet Spot"]
    },
    {
      name: "Qwen 2.5 14B Instruct",
      ramTier: "24gb",
      ramLabel: "16–24 GB RAM",
      size: "9.0 GB",
      role: { vi: "Tiếng Việt tốt · Suy luận sâu", en: "Strong Vietnamese & Reasoning" },
      desc: {
        vi: "Xử lý tiếng Việt, phân tích tài liệu kỹ thuật và viết code ổn định ở mức rất cao cho máy trạm tầm trung.",
        en: "Excellent Vietnamese fluency, technical document analysis, and structured JSON output for 16–24GB workstations."
      },
      cmd: "ollama run qwen2.5:14b",
      tags: ["Vietnamese", "Structured JSON", "14B"]
    },
    {
      name: "DeepSeek-R1 14B",
      ramTier: "24gb",
      ramLabel: "24 GB RAM",
      size: "9.0 GB",
      role: { vi: "Lập trình & Toán nâng cao", en: "Advanced Reasoning & Code" },
      desc: {
        vi: "Bản 14B tăng vọt chất lượng suy luận so với 7B, rất hợp để phân tích kiến trúc, thuật toán và gỡ lỗi khó ngoại tuyến.",
        en: "Noticeable jump over 7B in complex algorithm design, architecture analysis, and deep offline debugging."
      },
      cmd: "ollama run deepseek-r1:14b",
      tags: ["Deep Reasoning", "Algorithms", "14B"]
    },
    {
      name: "Mistral Small 3 (24B)",
      ramTier: "24gb",
      ramLabel: "24–32 GB RAM",
      size: "14.0 GB",
      role: { vi: "Workstation chuyên sâu", en: "Pro Local Workstation" },
      desc: {
        vi: "Model 24B phản hồi nhanh, chất lượng gần các model cloud tầm trung, phù hợp máy có 24–32GB RAM hoặc GPU 16GB+.",
        en: "Low-latency 24B model delivering near-cloud quality locally on 24–32GB RAM or 16GB+ VRAM rigs."
      },
      cmd: "ollama run mistral-small:24b",
      tags: ["Workstation", "Fast 24B", "Function Calling"]
    }
  ]
};
