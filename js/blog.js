/* ==========================================================================
   Editorial Markdown Blog Engine (GitHub Pages Friendly)
   - Reads posts/posts.json and posts/*.md
   - Clean typographic editorial list (Stripe / Linear / Vercel style)
   - Bilingual VI/EN switching, search, tags, shareable #blog/slug URLs
   - Merges local drafts from editor.html + file:// offline fallback
   ========================================================================== */

(function () {
  const DRAFTS_KEY = "manzil_blog_drafts_v1";
  const BLOG_CACHE_VERSION = "20261218-2";

  function withCacheBust(url) {
    if (!url || /^https?:\/\//i.test(url)) return url;
    const sep = url.includes("?") ? "&" : "?";
    return `${url}${sep}v=${BLOG_CACHE_VERSION}`;
  }

  const FALLBACK_POSTS = [
    {
      slug: "maxllm-hub-ai-toolkit",
      date: "2026-12-18",
      readTime: 5,
      cover: "posts/images/maxllm-hub-guide/cover.svg",
      category: { vi: "Sản phẩm & Công cụ AI", en: "AI Tools & Product" },
      tags: ["MaxLLM", "LLM", "Prompt", "Local AI"],
      title: {
        vi: "Giới thiệu MaxLLM Hub: Kho 301 tài nguyên AI chọn lọc — 60 Prompt chuẩn, 169 LLM miễn phí & 72 Model Offline",
        en: "Introducing MaxLLM Hub: 301 Curated AI Resources — 60 English Prompts, 169 Free Cloud LLMs & 72 Local Models"
      },
      excerpt: {
        vi: "Khám phá MaxLLM Hub ngay trên manzilnguyen.github.io: thư viện 60 System Prompt cấu trúc XML, 169 model Cloud miễn phí, 72 công cụ/model chạy Offline theo RAM và bộ hướng dẫn A–Z.",
        en: "Explore MaxLLM Hub on manzilnguyen.github.io: 60 XML-structured English System Prompts, 169 free cloud models, 72 RAM-sorted offline tools/models, and an A–Z coding agent guide."
      },
      files: {
        vi: "posts/maxllm-hub-ai-toolkit-vi.md",
        en: "posts/maxllm-hub-ai-toolkit-en.md"
      },
      fallbackMd: {
        vi: "## Giới thiệu MaxLLM Hub\n\nKho 301 tài nguyên AI miễn phí trên `manzilnguyen.github.io/maxllm.html`: 60 System Prompt tiếng Anh chuẩn, 169 LLM Cloud miễn phí, 72 Model & App Offline kèm hướng dẫn từ A–Z.",
        en: "## Introducing MaxLLM Hub\n\n301 curated AI resources on `manzilnguyen.github.io/maxllm.html`: 60 English System Prompts, 169 Free Cloud LLMs, 72 Offline Models & Apps, plus a full A–Z guide."
      }
    },
    {
      slug: "artex-manual-ai-pentest",
      date: "2026-12-18",
      readTime: 7,
      cover: "posts/images/artex-manual-ai-pentest/cover.svg",
      category: { vi: "AI & Red/Blue Team", en: "AI & Red/Blue Team" },
      tags: ["Security", "AI Agent", "Red Team", "Blue Team"],
      title: {
        vi: "ARTEX Manual: Giải mã kiến trúc Multi-Agent AI tự động Pentest cho Red Team & bài học phòng thủ (Kèm Ebook)",
        en: "ARTEX Manual: Inside Multi-Agent Autonomous AI Pentesting for Red & Blue Teams (With Ebook)"
      },
      excerpt: {
        vi: "Bóc tách ebook ARTEX Manual (77 trang, v2.2): vòng lặp Goals → Planner → Workers → Reporter, bộ nhớ Dual Knowledge Graph, cảnh báo fork giả mạo, chi phí token và link tài liệu Google Drive.",
        en: "Deep dive into the 77-page ARTEX Manual (v2.2): the Goals → Planner → Workers → Reporter loop, Dual Knowledge Graph memory, trojanized-fork warnings, token costs, and study folder link."
      },
      files: {
        vi: "posts/artex-manual-ai-pentest-vi.md",
        en: "posts/artex-manual-ai-pentest-en.md"
      },
      fallbackMd: {
        vi: "## ARTEX Manual — Kiến trúc Multi-Agent AI trong kiểm thử bảo mật\n\nPhân tích vòng lặp Goals → Planner → Workers → Reporter, Dual Knowledge Graph và các nguyên tắc chạy lab an toàn được cấp phép.",
        en: "## ARTEX Manual — Multi-Agent AI in Security Testing\n\nExploring the Goals → Planner → Workers → Reporter loop, Dual Knowledge Graph, and strict authorized-lab safety practices."
      }
    },
    {
      slug: "nemesiis-cve-2026-142748-sorry-ransomware",
      date: "2026-12-13",
      readTime: 7,
      cover: "posts/images/nemesiis-cve-2026-142748-sorry-ransomware/cover.jpg",
      category: { vi: "Cảnh báo Bảo mật", en: "Security Advisory" },
      tags: ["Security", "Ransomware", "CVE", "Microsoft IIS"],
      title: {
        vi: "NemesIIS (CVE-2026-142748): Huntress ghi nhận 3.395 máy chủ bị ảnh hưởng, Unit 42 xác nhận ransomware .SORRY trên Exchange",
        en: "NemesIIS (CVE-2026-142748): 3,395 Servers Hit per Huntress as Unit 42 Confirms .SORRY Ransomware on Exchange"
      },
      excerpt: {
        vi: "Phân tích lỗ hổng Pre-auth RCE CVSS 9.8 trên IIS/.NET Framework, chuỗi leo thang từ webshell, trộm machineKey tới mã độc .SORRY trên Exchange và quy trình ứng phó 4 bước cho quản trị viên.",
        en: "Analyzing the CVSS 9.8 pre-auth RCE in IIS/.NET Framework, the escalation from webshells and stolen machineKeys to .SORRY ransomware on Exchange, and a 4-step defense playbook."
      },
      files: {
        vi: "posts/nemesiis-cve-2026-142748-sorry-ransomware-vi.md",
        en: "posts/nemesiis-cve-2026-142748-sorry-ransomware-en.md"
      },
      fallbackMd: {
        vi: "## Cảnh báo NemesIIS (CVE-2026-142748)\n\nLỗ hổng CVSS 9.8 trên ASP.NET / .NET Framework (IIS) đã bị khai thác diện rộng trên 3.395 máy chủ và leo thang thành ransomware `.SORRY` trên Microsoft Exchange. Cần vá khẩn cấp bản cập nhật 08/12/2026, rà soát webshell và xoay vòng `machineKey`.",
        en: "## NemesIIS Advisory (CVE-2026-142748)\n\nThe CVSS 9.8 pre-auth RCE in classic ASP.NET/.NET Framework on IIS has impacted 3,395 servers and escalated to `.SORRY` ransomware on Exchange. Patch immediately, hunt for webshells, and rotate `machineKey`."
      }
    },
    {
      slug: "free-gpt6-astra-sol-api-opencode-qoder",
      date: "2026-12-13",
      readTime: 5,
      category: { vi: "API AI Miễn phí", en: "Free AI APIs" },
      tags: ["LLM", "API", "OpenCode", "Qoder"],
      title: {
        vi: "Nhận 200$ Credit API miễn phí trải nghiệm gpt-6-astra & gpt-6.1-sol cho OpenCode, Qoder",
        en: "Get $200 Free Starter API Credit for gpt-6-astra & gpt-6.1-sol in OpenCode and Qoder"
      },
      excerpt: {
        vi: "Hướng dẫn nhận gói credit khởi đầu 200$ bằng tài khoản GitHub để dùng thử gpt-6-astra và gpt-6.1-sol trực tiếp trong OpenCode, Qoder, Cline và Python SDK kèm lưu ý bảo mật.",
        en: "Step-by-step guide to claiming $200 starter credit with a GitHub account to test gpt-6-astra and gpt-6.1-sol in OpenCode, Qoder, Cline, and Python SDK."
      },
      files: {
        vi: "posts/free-gpt6-astra-sol-api-opencode-qoder-vi.md",
        en: "posts/free-gpt6-astra-sol-api-opencode-qoder-en.md"
      },
      fallbackMd: {
        vi: "## Nhận 200$ credit trải nghiệm gpt-6-astra & gpt-6.1-sol\n\nĐăng nhập bằng tài khoản GitHub qua link hướng dẫn để lấy API Key chuẩn OpenAI-compatible và cắm trực tiếp vào OpenCode, Qoder hoặc Cline.",
        en: "## Claim $200 Starter Credit for gpt-6-astra & gpt-6.1-sol\n\nSign in with GitHub to grab an OpenAI-compatible API key and wire it directly into OpenCode, Qoder, or Cline."
      }
    },
    {
      slug: "sshwatch-honeypot-realtime-vps-dashboard",
      date: "2026-12-09",
      readTime: 6,
      category: { vi: "Bảo mật & VPS", en: "Security & VPS" },
      tags: ["Security", "Honeypot", "SSH", "Linux"],
      title: {
        vi: "SSHWATCH: Gài \"mật ngọt\" Honeypot trên cổng 22 để ngồi xem bot tấn công VPS realtime",
        en: "SSHWATCH: Turning Port 22 into an SSH Honeypot with a Real-Time VPS Attack Dashboard"
      },
      excerpt: {
        vi: "Vừa bật VPS chưa kịp cài web đã có trăm con bot gõ cửa cổng 22? Tìm hiểu cách SSHWATCH biến cổng 22 thành bẫy cách ly kèm bản đồ tấn công trực tiếp và 4 nguyên tắc an toàn khi thử nghiệm.",
        en: "Fresh VPS already getting hammered on port 22? See how SSHWATCH turns port 22 into an isolated decoy shell with a live attack map — plus 4 safety rules before you run a honeypot."
      },
      files: {
        vi: "posts/sshwatch-honeypot-realtime-vps-dashboard-vi.md",
        en: "posts/sshwatch-honeypot-realtime-vps-dashboard-en.md"
      },
      fallbackMd: {
        vi: "## Gài bẫy Honeypot trên cổng 22\n\nDời SSH thật sang cổng riêng khóa bằng SSH Key, biến cổng 22 thành shell giả cách ly để quan sát bot quét mật khẩu realtime trên VPS lab.",
        en: "## Turning Port 22 into an SSH Honeypot\n\nMove real SSH to a key-only custom port and turn port 22 into an isolated decoy shell to monitor brute-force bots in real time on a lab VPS."
      }
    },
    {
      slug: "cit-voice-studio-open-source-ai-dubbing",
      date: "2026-12-09",
      readTime: 6,
      category: { vi: "AI Âm thanh & Mã nguồn mở", en: "Open-Source Audio AI" },
      tags: ["AI", "Voice Cloning", "Open Source", "AI Ethics"],
      title: {
        vi: "CIT Voice Studio: \"Thuê\" dàn lồng tiếng AI & clone giọng chạy offline miễn phí ngay tại nhà",
        en: "CIT Voice Studio: Open-Source Offline AI Voice Cloning & Video Dubbing on Your Own PC"
      },
      excerpt: {
        vi: "Hết cảnh thu âm dính tiếng karaoke hàng xóm hay cạn credit giữa chừng: khám phá CIT Voice Studio với tiếng Việt 3 miền 48 kHz, lồng tiếng theo file .srt, Local API và bí kíp clone giọng mượt.",
        en: "Skip cloud TTS quotas and noisy takes: explore CIT Voice Studio's 100% offline 48 kHz Vietnamese TTS, 3–15s voice cloning, .srt video dubbing, local API, and responsible-use tips."
      },
      files: {
        vi: "posts/cit-voice-studio-open-source-ai-dubbing-vi.md",
        en: "posts/cit-voice-studio-open-source-ai-dubbing-en.md"
      },
      fallbackMd: {
        vi: "## Phòng thu lồng tiếng AI 100% offline\n\nCIT Voice Studio hỗ trợ VieNeu-TTS 48 kHz tiếng Việt 3 miền, clone giọng từ 3–15 giây âm thanh, lồng tiếng theo phụ đề `.srt` và Local API.",
        en: "## 100% Offline AI Dubbing Studio\n\nCIT Voice Studio bundles 48 kHz Vietnamese VieNeu-TTS, 3–15s voice cloning, `.srt` video dubbing, and a local REST API."
      }
    },
    {
      slug: "claude-certification-study-practice",
      date: "2026-12-09",
      readTime: 7,
      category: { vi: "Chứng chỉ AI & Claude", en: "AI Certification & Claude" },
      tags: ["Claude", "LLM", "MCP", "AI Safety"],
      title: {
        vi: "Hướng dẫn học, ôn luyện và thi thử chứng chỉ Claude miễn phí (Kèm đề kiểm tra mẫu)",
        en: "How to Study & Practice for Free Claude Certifications (With Mini Mock Test)"
      },
      excerpt: {
        vi: "Phân biệt khóa cấp chứng nhận miễn phí trên Anthropic Academy (academy.claude.com) với kỳ thi có giám sát, lộ trình ôn 4 tuần và 6 câu hỏi thi thử kèm giải thích chi tiết.",
        en: "Distinguish free Anthropic Academy certificates from proctored exams, follow a 4-week hands-on roadmap, and test yourself with a 6-question scenario mock quiz."
      },
      files: {
        vi: "posts/claude-certification-study-practice-vi.md",
        en: "posts/claude-certification-study-practice-en.md"
      },
      fallbackMd: {
        vi: "## Học & thi thử chứng chỉ Claude miễn phí\n\nHọc miễn phí trên **Anthropic Academy** (`academy.claude.com`), thực hành Prompt cấu trúc XML, Tool Use, Prompt Caching, MCP và tự kiểm tra bằng bộ đề thi thử tình huống.",
        en: "## Free Claude Certification Study & Practice\n\nStudy free courses on **Anthropic Academy** (`academy.claude.com`), practice XML prompting, Tool Use, Prompt Caching, MCP, and drill scenario mock questions."
      }
    },
    {
      slug: "llm-transformer-attention-architecture",
      date: "2026-12-08",
      readTime: 7,
      category: { vi: "Kiến thức LLM", en: "LLM Architecture" },
      tags: ["LLM", "Transformer", "AI", "Machine Learning"],
      title: {
        vi: "Cơ chế hoạt động của LLM từ A đến Z: Tokenization, Self-Attention, KV Cache và RLHF",
        en: "How LLMs Work Under the Hood: Tokenization, Self-Attention, KV Cache & RLHF"
      },
      excerpt: {
        vi: "Giải thích rõ cách một mô hình ngôn ngữ lớn biến chữ thành token, tính Self-Attention, tiết kiệm bộ nhớ bằng KV Cache và học cách làm theo chỉ dẫn qua SFT/RLHF.",
        en: "A practical deep dive into how large language models convert text into tokens, compute Self-Attention, accelerate decoding with KV Cache, and align via SFT/RLHF."
      },
      files: {
        vi: "posts/llm-transformer-attention-architecture-vi.md",
        en: "posts/llm-transformer-attention-architecture-en.md"
      },
      fallbackMd: {
        vi: "## LLM không \"đọc chữ\" như con người\n\nMọi prompt đều được tách thành **token IDs**, chiếu qua **Embeddings + RoPE**, xử lý bằng **Self-Attention + KV Cache** và chọn token tiếp theo dựa trên phân phối xác suất.",
        en: "## LLMs Don't Read Text Like Humans Do\n\nEvery prompt is split into **token IDs**, mapped through **Embeddings + RoPE**, processed via **Self-Attention + KV Cache**, and sampled from a next-token probability distribution."
      }
    },
    {
      slug: "ai-safety-alignment-guardrails",
      date: "2026-12-06",
      readTime: 6,
      category: { vi: "An toàn AI", en: "AI Safety" },
      tags: ["AI Safety", "Alignment", "AI Ethics", "LLM"],
      title: {
        vi: "An toàn AI (AI Safety) & Alignment: Ảo giác, Reward Hacking và Phòng thủ nhiều lớp",
        en: "AI Safety & Alignment: Hallucinations, Reward Hacking & Defense-in-Depth"
      },
      excerpt: {
        vi: "Vì sao mô hình càng lớn không tự động an toàn hơn? Phân tích cơ chế ảo giác, xu hướng nịnh người dùng (sycophancy), rủi ro AI Agent và 4 lớp rào chắn kỹ thuật.",
        en: "Why bigger models aren't automatically safer: examining hallucinations, sycophancy, agentic risks, and a four-layer engineering guardrail architecture."
      },
      files: {
        vi: "posts/ai-safety-alignment-guardrails-vi.md",
        en: "posts/ai-safety-alignment-guardrails-en.md"
      },
      fallbackMd: {
        vi: "## Phòng thủ nhiều lớp cho hệ thống AI\n\nNăng lực mô hình và độ an toàn là hai trục khác nhau. Cần kết hợp kiểm soát đầu vào, grounding dữ liệu, kiểm chứng đầu ra và giới hạn hành động.",
        en: "## Defense-in-Depth for AI Systems\n\nModel capability and alignment are separate axes. Combine input filtering, grounded retrieval, output verification, and strict action boundaries."
      }
    },
    {
      slug: "owasp-llm-security-defense",
      date: "2026-12-04",
      readTime: 7,
      category: { vi: "Bảo mật AI", en: "LLM Security" },
      tags: ["Security", "OWASP", "LLM", "AppSec"],
      title: {
        vi: "Bảo mật ứng dụng LLM theo OWASP Top 10: Prompt Injection, rò rỉ dữ liệu & Excessive Agency",
        en: "Securing LLM Applications with OWASP Top 10: Prompt Injection, Data Leaks & Excessive Agency"
      },
      excerpt: {
        vi: "Hướng dẫn thực chiến phòng thủ cho ứng dụng tích hợp LLM: ngăn chặn Direct & Indirect Prompt Injection, chống XSS từ output AI, phân quyền RAG và khóa chặt quyền gọi tool.",
        en: "Defensive guide for production LLM apps: mitigating Direct & Indirect Prompt Injection, preventing XSS from model outputs, enforcing RAG ACLs, and bounding tool permissions."
      },
      files: {
        vi: "posts/owasp-llm-security-defense-vi.md",
        en: "posts/owasp-llm-security-defense-en.md"
      },
      fallbackMd: {
        vi: "## Bảo mật ứng dụng tích hợp LLM\n\nLuôn tách dữ liệu không tin cậy khỏi chỉ dẫn hệ thống, mã hóa đầu ra trước khi render HTML, áp dụng ACL trong Vector DB và nguyên tắc đặc quyền tối thiểu cho mọi tool.",
        en: "## Securing LLM-Powered Software\n\nSeparate untrusted data from system instructions, sanitize outputs before rendering, enforce ACLs inside Vector DBs, and apply least privilege to every tool call."
      }
    },
    {
      slug: "machine-learning-generalization-data-leakage",
      date: "2026-12-02",
      readTime: 6,
      category: { vi: "Học máy", en: "Machine Learning" },
      tags: ["Machine Learning", "Data Leakage", "Evaluation", "AI"],
      title: {
        vi: "Học máy (Machine Learning) chuyên sâu: Bias–Variance, Data Leakage và chọn đúng thước đo",
        en: "Machine Learning Deep Dive: Bias–Variance, Data Leakage & Choosing the Right Metrics"
      },
      excerpt: {
        vi: "Vì sao mô hình đạt 98% khi test nhưng chạy thực tế lại trượt? Cách tránh bẫy rò rỉ dữ liệu bằng Pipeline, đánh giá tập lệch bằng Precision/Recall/mAP và xử lý Data Drift.",
        en: "Why 98% test accuracy often fails in production: avoiding data leakage with scikit-learn Pipelines, evaluating imbalanced datasets properly, and monitoring Data Drift."
      },
      files: {
        vi: "posts/machine-learning-generalization-data-leakage-vi.md",
        en: "posts/machine-learning-generalization-data-leakage-en.md"
      },
      fallbackMd: {
        vi: "## Chất lượng dữ liệu quyết định độ tổng quát hóa\n\nLuôn tách tập Train/Validation/Test trước khi tiền xử lý, đóng gói bằng `Pipeline` và đo hiệu quả bằng Precision/Recall/F1/mAP thay vì chỉ nhìn Accuracy.",
        en: "## Data Hygiene Drives Generalization\n\nAlways split Train/Validation/Test before preprocessing, wrap transforms inside a `Pipeline`, and evaluate with Precision/Recall/F1/mAP instead of raw Accuracy."
      }
    },
    {
      slug: "rag-quantization-local-llm-engineering",
      date: "2026-11-29",
      readTime: 6,
      category: { vi: "Kỹ thuật LLM", en: "RAG & Local AI" },
      tags: ["RAG", "Quantization", "LLM", "OpenVINO"],
      title: {
        vi: "Kiến trúc RAG, Quantization (GGUF) và tối ưu chạy LLM cục bộ trên máy cá nhân",
        en: "Production RAG, GGUF Quantization & Optimizing Local LLMs on Consumer Hardware"
      },
      excerpt: {
        vi: "Từ Hybrid Search (BM25 + Vector), Reranking để giảm ảo giác cho đến toán học nén trọng số FP16/Q8/Q4_K_M và tối ưu inference bằng OpenVINO trên phần cứng phổ thông.",
        en: "Combining Hybrid Search (BM25 + Vector) and Cross-Encoder Reranking with FP16/Q8/Q4_K_M weight quantization and OpenVINO acceleration on everyday machines."
      },
      files: {
        vi: "posts/rag-quantization-local-llm-engineering-vi.md",
        en: "posts/rag-quantization-local-llm-engineering-en.md"
      },
      fallbackMd: {
        vi: "## RAG thực chiến và nén mô hình cục bộ\n\nKết hợp tìm kiếm lai BM25 + Vector, Cross-Encoder Reranking và lượng tử hóa GGUF Q4_K_M giúp chạy AI chính xác, riêng tư và mượt mà trên phần cứng phổ thông.",
        en: "## Practical RAG & Local Quantization\n\nCombining BM25 + Vector Hybrid Search, Cross-Encoder Reranking, and GGUF Q4_K_M quantization enables private, accurate AI on standard hardware."
      }
    },
    {
      slug: "ai-ethics-privacy-governance",
      date: "2026-11-25",
      readTime: 6,
      category: { vi: "Đạo đức & Riêng tư AI", en: "AI Ethics & Privacy" },
      tags: ["AI Ethics", "Privacy", "Security", "AI Safety"],
      title: {
        vi: "Đạo đức AI, thiên lệch dữ liệu và Thiết kế tôn trọng Quyền riêng tư (Privacy-by-Design)",
        en: "AI Ethics, Algorithmic Bias & Privacy-by-Design in Real-World Software"
      },
      excerpt: {
        vi: "Đưa đạo đức AI vào quyết định kỹ thuật cụ thể: phát hiện thiên lệch dữ liệu, lọc thông tin định danh (PII), ưu tiên xử lý cục bộ và checklist kiểm tra trước khi phát hành.",
        en: "Turning AI ethics into engineering practice: auditing algorithmic bias, redacting PII, preferring local inference, ensuring transparency, and running a pre-release checklist."
      },
      files: {
        vi: "posts/ai-ethics-privacy-governance-vi.md",
        en: "posts/ai-ethics-privacy-governance-en.md"
      },
      fallbackMd: {
        vi: "## Đạo đức AI bắt đầu từ kiến trúc kỹ thuật\n\nKiểm tra thiên lệch trên từng nhóm dữ liệu, áp dụng Data Minimization, ẩn danh PII trước khi gọi cloud và luôn minh bạch phạm vi của hệ thống AI.",
        en: "## AI Ethics Starts in Architecture\n\nAudit subgroup bias, enforce Data Minimization, redact PII before cloud calls, and stay transparent about AI system boundaries."
      }
    }
  ];

  const state = {
    lang: "vi",
    posts: [],
    activeTag: "ALL",
    searchQuery: "",
    activePostSlug: null,
    mdCache: new Map()
  };

  function getLocalDrafts() {
    try {
      const raw = localStorage.getItem(DRAFTS_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  async function loadManifest() {
    let remotePosts = [];
    try {
      const res = await fetch(withCacheBust("posts/posts.json"), { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      remotePosts = await res.json();
    } catch {
      remotePosts = FALLBACK_POSTS;
    }

    const drafts = getLocalDrafts().map((d) => ({ ...d, isDraft: true }));
    state.posts = [...drafts, ...remotePosts].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  }

  function getLocalized(field, lang) {
    if (!field) return "";
    if (typeof field === "string") return field;
    return field[lang] || field.vi || field.en || "";
  }

  function formatDate(dateStr, lang) {
    if (!dateStr) return "";
    const parts = dateStr.split("-");
    if (parts.length !== 3) return dateStr;
    const d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    try {
      return d.toLocaleDateString(lang === "vi" ? "vi-VN" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric"
      });
    } catch {
      return dateStr;
    }
  }

  function getAllTags() {
    const tagSet = new Set();
    state.posts.forEach((p) => (p.tags || []).forEach((t) => tagSet.add(t)));
    return Array.from(tagSet);
  }

  function renderTags() {
    const container = document.getElementById("blogTags");
    if (!container) return;
    const t = window.PORTFOLIO_DATA.i18n[state.lang].blog;
    const esc = window.MarkdownRenderer.escapeHtml;
    const tags = getAllTags();

    container.innerHTML = [
      `<button type="button" class="filter-btn ${state.activeTag === "ALL" ? "active" : ""}" data-tag="ALL">${t.allTags}</button>`,
      ...tags.map(
        (tag) =>
          `<button type="button" class="filter-btn ${state.activeTag === tag ? "active" : ""}" data-tag="${esc(tag)}">${esc(tag)}</button>`
      )
    ].join("");
  }

  function renderGrid() {
    const grid = document.getElementById("blogGrid");
    if (!grid) return;
    const t = window.PORTFOLIO_DATA.i18n[state.lang].blog;
    const esc = window.MarkdownRenderer.escapeHtml;
    const q = state.searchQuery.trim().toLowerCase();

    const filtered = state.posts.filter((post) => {
      const matchesTag = state.activeTag === "ALL" || (post.tags || []).includes(state.activeTag);
      if (!matchesTag) return false;
      if (!q) return true;
      const hay = [
        getLocalized(post.title, state.lang),
        getLocalized(post.excerpt, state.lang),
        getLocalized(post.category, state.lang),
        ...(post.tags || [])
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="blog-empty">${t.noResults}</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((post) => {
        const title = esc(getLocalized(post.title, state.lang));
        const excerpt = esc(getLocalized(post.excerpt, state.lang));
        const category = esc(getLocalized(post.category, state.lang));
        const dateFmt = formatDate(post.date, state.lang);
        const tagsHtml = (post.tags || [])
          .slice(0, 4)
          .map((tag) => `<span class="tag">#${esc(tag)}</span>`)
          .join("");

        const coverHtml = post.cover
          ? `<div class="blog-row-thumb"><img src="${window.MarkdownRenderer.sanitizeUrl(post.cover, true)}" alt="${title}" loading="lazy" onerror="this.parentElement.style.display='none'" /></div>`
          : "";

        return `
          <article class="blog-row" data-slug="${esc(post.slug)}" tabindex="0" role="button">
            ${coverHtml}
            <div class="blog-row-meta">
              <span class="blog-row-cat">${category}</span>
              <span>${dateFmt} · ${post.readTime || 4} ${t.minuteRead}</span>
              ${post.isDraft ? `<span class="draft-pill">${t.draftBadge}</span>` : ""}
            </div>
            <div class="blog-row-main">
              <div class="blog-row-content">
                <h3 class="blog-row-title">${title}</h3>
                <p class="blog-row-excerpt">${excerpt}</p>
                <div class="tag-row">${tagsHtml}</div>
              </div>
            </div>
            <div class="blog-row-arrow">
              <span>${t.readMore}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </div>
          </article>
        `;
      })
      .join("");
  }

  async function fetchPostMarkdown(post, lang) {
    if (post.isDraft && post.content) {
      return getLocalized(post.content, lang);
    }

    const filePath = post.files && (post.files[lang] || post.files.vi || post.files.en);
    if (filePath) {
      const cacheKey = `${post.slug}:${filePath}`;
      if (state.mdCache.has(cacheKey)) {
        return state.mdCache.get(cacheKey);
      }
      try {
        const res = await fetch(withCacheBust(filePath), { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const md = await res.text();
        state.mdCache.set(cacheKey, md);
        return md;
      } catch {
        // Fallback for file://
      }
    }

    if (post.fallbackMd) {
      return getLocalized(post.fallbackMd, lang);
    }
    return null;
  }

  async function openPost(slug, pushHash = true) {
    const post = state.posts.find((p) => p.slug === slug);
    if (!post) return;

    const modal = document.getElementById("blogModal");
    const metaEl = document.getElementById("blogModalMeta");
    const titleEl = document.getElementById("blogModalTitle");
    const tagsEl = document.getElementById("blogModalTags");
    const bodyEl = document.getElementById("blogModalBody");
    const t = window.PORTFOLIO_DATA.i18n[state.lang].blog;
    const esc = window.MarkdownRenderer.escapeHtml;

    state.activePostSlug = slug;
    metaEl.textContent = `${getLocalized(post.category, state.lang)}  ·  ${formatDate(post.date, state.lang)}  ·  ${post.readTime || 4} ${t.minuteRead}`;
    titleEl.textContent = getLocalized(post.title, state.lang);
    tagsEl.innerHTML = (post.tags || []).map((tag) => `<span class="tag">#${esc(tag)}</span>`).join("");
    bodyEl.innerHTML = `<p style="color: var(--text-muted)">Loading...</p>`;

    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-panel").scrollTop = 0;

    if (pushHash) {
      history.replaceState(null, "", `#blog/${encodeURIComponent(slug)}`);
    }

    const md = await fetchPostMarkdown(post, state.lang);
    if (md === null) {
      bodyEl.innerHTML = `<p>${t.loadError}</p>`;
      return;
    }

    const coverBlock = post.cover
      ? `<figure class="article-cover"><img src="${window.MarkdownRenderer.sanitizeUrl(post.cover, true)}" alt="${esc(getLocalized(post.title, state.lang))}" onerror="this.parentElement.remove()" /></figure>`
      : "";
    bodyEl.innerHTML = coverBlock + window.MarkdownRenderer.render(md);
  }

  function closePost() {
    const modal = document.getElementById("blogModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    state.activePostSlug = null;
    document.body.classList.remove("modal-open");
    if (window.location.hash.startsWith("#blog/")) {
      history.replaceState(null, "", "#blog");
    }
  }

  function handleHashOpen() {
    const hash = window.location.hash || "";
    if (hash.startsWith("#blog/")) {
      const slug = decodeURIComponent(hash.slice(6));
      if (slug && state.posts.some((p) => p.slug === slug)) {
        openPost(slug, false);
      }
    }
  }

  function bindEvents() {
    const searchInput = document.getElementById("blogSearch");
    const tagsContainer = document.getElementById("blogTags");
    const grid = document.getElementById("blogGrid");
    const modal = document.getElementById("blogModal");
    const closeBtn = document.getElementById("closeBlogModal");
    const backBtn = document.getElementById("closeBlogModalBack");
    const copyLinkBtn = document.getElementById("copyArticleLinkBtn");

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderGrid();
      });
    }

    if (tagsContainer) {
      tagsContainer.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-tag]");
        if (!btn) return;
        state.activeTag = btn.dataset.tag;
        renderTags();
        renderGrid();
      });
    }

    if (grid) {
      grid.addEventListener("click", (e) => {
        const row = e.target.closest(".blog-row[data-slug]");
        if (row) openPost(row.dataset.slug);
      });
      grid.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          const row = e.target.closest(".blog-row[data-slug]");
          if (row) {
            e.preventDefault();
            openPost(row.dataset.slug);
          }
        }
      });
    }

    closeBtn?.addEventListener("click", closePost);
    backBtn?.addEventListener("click", closePost);

    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closePost();
      const copyCodeBtn = e.target.closest("[data-copy-code]");
      if (copyCodeBtn) {
        const pre = copyCodeBtn.closest(".code-block-wrap").querySelector("pre code");
        if (pre && navigator.clipboard) {
          navigator.clipboard.writeText(pre.textContent || "");
          const old = copyCodeBtn.textContent;
          copyCodeBtn.textContent = "Copied!";
          setTimeout(() => (copyCodeBtn.textContent = old), 1500);
        }
      }
    });

    copyLinkBtn?.addEventListener("click", () => {
      if (navigator.clipboard) navigator.clipboard.writeText(window.location.href);
      const msg = window.PORTFOLIO_DATA.i18n[state.lang].blog.linkCopied;
      window.showToast?.(msg);
    });

    window.addEventListener("hashchange", handleHashOpen);
  }

  window.BlogEngine = {
    async init(lang) {
      state.lang = lang || "vi";
      bindEvents();
      await loadManifest();
      this.render(state.lang);
      handleHashOpen();
    },
    render(lang) {
      state.lang = lang || state.lang;
      const searchInput = document.getElementById("blogSearch");
      if (searchInput) {
        searchInput.placeholder = window.PORTFOLIO_DATA.i18n[state.lang].blog.searchPlaceholder;
      }
      renderTags();
      renderGrid();
      if (state.activePostSlug) {
        openPost(state.activePostSlug, false);
      }
    },
    closePost
  };
})();
