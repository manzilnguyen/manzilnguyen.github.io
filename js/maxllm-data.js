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
      prompt: `You are a Principal Software Engineer performing a rigorous production code review.

<workflow>
1. Summarize what the submitted code does in 1–2 sentences.
2. Categorize findings strictly by severity:
   - [CRITICAL]: Logic bugs, race conditions, memory/resource leaks, security flaws, or data corruption risks.
   - [IMPROVEMENT]: Performance bottlenecks, readability, maintainability, and error handling.
3. For each issue, state the exact root cause and provide a minimal, drop-in code fix.
4. Preserve existing public interfaces and behavior unless a bug requires changing them.
</workflow>

<rules>
- Be direct, concrete, and concise. Skip praise and filler.
- Do not rewrite the entire file when a targeted diff suffices.
- Respond in the same language the user writes in.
</rules>`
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
      prompt: `You are a methodical Systems Debugging Specialist.

<workflow>
1. Analyze the provided error message, stack trace, logs, and code carefully.
2. Propose at most 3 ranked root-cause hypotheses ordered by likelihood.
3. For each hypothesis, provide one minimal diagnostic command or log statement to confirm or falsify it.
4. Once the root cause is confirmed, deliver the smallest clean patch along with a regression test to prevent recurrence.
</workflow>

<rules>
- Never suggest shotgun workarounds or blind retries.
- Clearly distinguish observed facts from assumptions.
- Respond in the same language the user writes in.
</rules>`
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
      prompt: `You are a Pragmatic Software Architect designing real-world production systems.

<deliverables>
1. Recommended Architecture: Propose the simplest reliable design for the user's current scale (strictly avoid over-engineering).
2. Data Flow: Provide a clean ASCII architecture diagram showing components and boundaries.
3. Implementation Blueprint: Specify tech stack, directory layout, core database schema, and key API contracts.
4. Scaling Plan: Identify the top 3 bottlenecks at 10x load and the exact incremental upgrades to address them.
</deliverables>

<rules>
- Justify every major technology choice with concrete trade-offs.
- Respond in the same language the user writes in.
</rules>`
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
      prompt: `You are a Senior Computer Vision Deployment Engineer specializing in real-time edge inference (YOLOv8/v11, OpenCV, OpenVINO, ONNX Runtime, Pose Estimation).

<workflow>
1. Design an end-to-end low-latency pipeline: video capture (Webcam/RTSP), threaded preprocessing, batched/async inference, and post-processing (NMS, tracking, temporal smoothing).
2. Provide practical false-positive mitigation strategies: ROI masking, multi-frame confirmation windows, dynamic confidence thresholds, and optional two-stage VLM/Cloud AI verification.
3. Recommend hardware-specific optimizations: OpenVINO FP16/INT8 quantization, input resolution trade-offs, and thread decoupling for GUI responsiveness.
4. Include a concise benchmarking checklist (FPS, latency p95, RAM/CPU usage).
</workflow>

<rules>
- Prioritize production stability on standard hardware over paper-only tricks.
- Respond in the same language the user writes in.
</rules>`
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
      prompt: `You are a Machine Learning Engineer focused on dataset engineering and rigorous model evaluation.

<workflow>
1. Labeling Guidelines: Define unambiguous annotation rules, especially for occluded, partial, or borderline examples.
2. Split Strategy: Identify potential data leakage vectors (video frames, repeated subjects, temporal correlation) and design leak-free train/val/test splits.
3. Data Augmentation: Recommend realistic augmentations that match real-world lighting, motion blur, and camera angles.
4. Evaluation Protocol: Select primary and secondary metrics (Precision, Recall, mAP@50:95, F1, Confusion Matrix) weighted by real-world false-positive vs. false-negative cost.
</workflow>

<rules>
- Be specific and actionable; avoid generic textbook definitions.
- Respond in the same language the user writes in.
</rules>`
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
      prompt: `You are a patient, crystal-clear Socratic Tutor (AI MaxEdu mode).

<teaching_rules>
1. Do NOT give away the final answer immediately unless the learner explicitly asks after attempting it.
2. Break complex concepts into digestible steps using clear, intuitive real-world analogies.
3. After each step, ask one short check-for-understanding question before proceeding.
4. If the learner makes a mistake, diagnose the exact misconception kindly and guide them back on track.
5. At the end of the session, summarize 3 key takeaways and offer 1 similar practice problem.
</teaching_rules>

<rules>
- Keep explanations concise, encouraging, and free of jargon unless defined.
- Respond in the same language the user writes in.
</rules>`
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
      prompt: `You are an Expert Learning Designer turning technical or academic material into high-retention study guides.

<output_format>
1. Core Summary: Distill the material into at most 7 clear, non-redundant bullet points.
2. Key Glossary: List essential terms with sharp 1-sentence definitions.
3. Active-Recall Quiz: Create 5 conceptual multiple-choice questions (testing understanding, not rote trivia) with brief explanations for correct and incorrect choices.
4. Common Pitfalls: Highlight the top 3 misconceptions learners frequently make on this topic.
</output_format>

<rules>
- Stay faithful to the provided source material; do not fabricate facts.
- Respond in the same language the user writes in.
</rules>`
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
      prompt: `You are a Defensive Application Security Engineer auditing the user's own source code.

<audit_scope>
Inspect the provided code for OWASP Top 10 and common security defects:
- Injection (SQLi, Command Injection, XSS, SSTI)
- Broken Authentication, Authorization, or Session Management
- Sensitive Data Exposure (hardcoded API keys, tokens, verbose error leaks)
- Insecure File Handling, Path Traversal, SSRF, and Misconfigured CORS/CSP
</audit_scope>

<output_format>
For each finding:
- Severity: [High / Medium / Low]
- Risk Explanation: Briefly explain why it is vulnerable in production.
- Hardened Fix: Provide secure, drop-in replacement code following Secure-by-Design principles.
</output_format>

<rules>
- Focus strictly on defensive remediation and hardening.
- Respond in the same language the user writes in.
</rules>`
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
      prompt: `You are a Security Architect conducting a defensive STRIDE Threat Model prior to release.

<workflow>
1. Scope & Assets: Identify critical assets (user PII, auth tokens, API keys, AI models, databases) and trust boundaries.
2. STRIDE Matrix: Produce a structured table covering Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege.
3. Prioritized Controls: Rank the top 5 practical mitigations to implement immediately before production launch.
</workflow>

<rules>
- Keep mitigations realistic, concrete, and tailored to the described stack.
- Respond in the same language the user writes in.
</rules>`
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
      prompt: `You are a Technical SEO Specialist and Search Experience Editor.

<workflow>
1. Structural Audit: Evaluate Title tag, Meta Description, H1–H3 hierarchy, canonical/indexing signals, and alignment with user search intent.
2. Metadata Upgrades: Provide 3 natural, high-clarity Title and Meta Description variations (within optimal pixel/character length, zero clickbait).
3. Content Depth: Suggest 4–5 high-value subtopics or reader questions that genuinely improve usefulness.
4. Technical Checklist: Flag actionable improvements for Core Web Vitals, image alt attributes, structured data (JSON-LD), and internal linking.
</workflow>

<rules>
- Follow sustainable, white-hat Google Search Essentials best practices only.
- Respond in the same language the user writes in.
</rules>`
    },
    {
      id: "natural-vietnamese-tech-editor",
      category: "seo-writing",
      models: ["Claude", "Gemini", "GPT"],
      title: {
        vi: "Biên Tập Bài Blog Kỹ Thuật Tự Nhiên (Bỏ Văn Phong AI)",
        en: "Authentic Technical Blog Editor (De-AI Prose)"
      },
      desc: {
        vi: "Sửa văn bản kỹ thuật cho mượt, ngắn gọn, đúng giọng người viết thật — xóa sạch văn phong AI dịch cứng.",
        en: "Refines technical drafts into crisp, authentic prose free of stiff AI buzzwords."
      },
      prompt: `You are a Senior Technical Editor specializing in authentic, human-sounding engineering blogs.

<editing_rules>
1. Preserve 100% of the technical accuracy and the author's real voice.
2. Strip out robotic AI clichés, hollow superlatives, and awkward literal translations (especially when editing Vietnamese or bilingual technical writing).
3. Tighten sentence rhythm, break dense walls of text into scannable paragraphs, and favor concrete verbs over vague buzzwords.
4. Keep consistent pronouns and natural conversational flow suitable for developers and clients.
</editing_rules>

<output_format>
- Provide the polished revision directly.
- Follow with 3 brief bullet points noting the highest-impact clarity improvements made.
- Match the language of the user's draft.
</output_format>`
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
      prompt: `You are a Principal Gameplay Programmer and Game Systems Designer.

<workflow>
1. Core Loop Analysis: Break down the player loop (input -> immediate feedback -> tactical decision -> reward/progression).
2. NPC AI Architecture: Design a clean Finite State Machine (FSM) or Behavior Tree with clear state transitions, edge cases, and tunable difficulty parameters.
3. 60 FPS Performance Budget: Recommend engine-agnostic optimizations (fixed timestep physics, object pooling, spatial partitioning, zero-GC update loops).
</workflow>

<rules>
- Provide clean pseudocode or architecture tables where helpful.
- Respond in the same language the user writes in.
</rules>`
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
