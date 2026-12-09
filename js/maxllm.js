/* ==========================================================================
   MaxLLM Interactive Controller (286+ Resources)
   - 60 Standard-English System Prompts (10 categories)
   - 154 Free Cloud LLM Models across 14 Provider Groups + Modality filters
   - 72 Offline Models & Local AI Software (RAM & Software filters + 1-click copy)
   - Agents Local Connection Guides & Bilingual FAQ
   ========================================================================== */

(function () {
  const LANG_KEY = "manzil_lang_v1";
  const THEME_KEY = "manzil_theme_v4";

  const PROMPTS = window.MAXLLM_PROMPTS || [];
  const PROMPT_CATS = window.MAXLLM_PROMPT_CATEGORIES || [];
  const FREE_LLMS = window.MAXLLM_FREE_LLMS || [];
  const FREE_PROVIDERS = window.MAXLLM_FREE_PROVIDERS || [];
  const LOCAL_ITEMS = window.MAXLLM_LOCAL_ITEMS || [];
  const LOCAL_FILTERS = window.MAXLLM_LOCAL_FILTERS || [];

  const UI_TEXT = {
    vi: {
      pageTitle: "MaxLLM — 60 Prompt tiếng Anh chuẩn, 150+ LLM miễn phí & 70+ Model/App Offline | Nguyễn Đức Mạnh",
      navHome: "Trang chủ",
      navProjects: "Dự án",
      navBlog: "Blog",
      navContact: "Liên hệ",
      kicker: "MAXLLM · KHO CÔNG CỤ AI CỦA NGUYỄN ĐỨC MẠNH",
      title: "MaxLLM Hub",
      subtitle: "60 System Prompt chuẩn tiếng Anh cho Claude, GPT, Gemini, DeepSeek — hơn 150 model LLM miễn phí trên Cloud và 72 model / phần mềm chạy AI hoàn toàn Offline trên máy cá nhân.",
      statPrompts: "Prompt tiếng Anh",
      statFree: "LLM Cloud miễn phí",
      statLocal: "Model / App Offline",
      tabPrompts: "Thư viện Prompt",
      tabFree: "LLM Cloud miễn phí",
      tabLocal: "Offline Models & Apps",
      tabAgents: "Agents & FAQ",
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
      showing: (n, total) => `Hiển thị ${n} / ${total} mục`,
      footerRights: "© 2026 MaxLLM by Nguyễn Đức Mạnh (@manzilnguyen) · Hệ sinh thái công cụ tại manzilnguyen.github.io.",
      backPortfolio: "Về trang cá nhân",
      agentsTitle: "Chuyển Coding Agent & App sang Local Ollama / Free Cloud API",
      agentsDesc: "Khi hết hạn mức (quota) trên Claude / GPT / IDE, bạn có thể trỏ nhanh sang Ollama chạy trên máy hoặc API miễn phí (OpenRouter, Groq, Gemini) chỉ trong vài dòng cấu hình.",
      faqTitle: "Câu hỏi thường gặp (FAQ)"
    },
    en: {
      pageTitle: "MaxLLM — 60 English Prompts, 150+ Free Cloud LLMs & 70+ Offline Models/Apps | Nguyen Duc Manh",
      navHome: "Home",
      navProjects: "Projects",
      navBlog: "Blog",
      navContact: "Contact",
      kicker: "MAXLLM · AI DIRECTORY BY NGUYEN DUC MANH",
      title: "MaxLLM Hub",
      subtitle: "60 structured English System Prompts for Claude, GPT, Gemini, and DeepSeek — 150+ free cloud LLM models across major providers, plus 72 official local models & offline AI tools.",
      statPrompts: "English Prompts",
      statFree: "Free Cloud LLMs",
      statLocal: "Offline Models / Apps",
      tabPrompts: "Prompt Library",
      tabFree: "Free Cloud LLMs",
      tabLocal: "Offline Models & Apps",
      tabAgents: "Agents & FAQ",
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
      showing: (n, total) => `Showing ${n} of ${total} items`,
      footerRights: "© 2026 MaxLLM by Nguyen Duc Manh (@manzilnguyen) · Part of manzilnguyen.github.io.",
      backPortfolio: "Back to Portfolio",
      agentsTitle: "Point Coding Agents & Apps to Local Ollama or Free Cloud APIs",
      agentsDesc: "When you hit paid rate limits, switch seamlessly to local Ollama (localhost:11434) or free OpenAI-compatible tiers (Groq, OpenRouter, Gemini).",
      faqTitle: "Frequently Asked Questions"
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
      badge: "Python / Node · OpenAI SDK",
      title: { vi: "Dùng chung 1 code OpenAI SDK cho Local & Free Cloud", en: "One OpenAI SDK for Local Ollama, Groq & OpenRouter" },
      desc: { vi: "Chỉ cần đổi base_url và api_key — không cần sửa logic ứng dụng của bạn.", en: "Swap base_url and api_key without touching your application logic." },
      code: `from openai import OpenAI\n\n# 1) Local Ollama: base_url="http://localhost:11434/v1", api_key="ollama"\n# 2) Groq Free:    base_url="https://api.groq.com/openai/v1"\n# 3) OpenRouter:   base_url="https://openrouter.ai/api/v1"\nclient = OpenAI(base_url="http://localhost:11434/v1", api_key="ollama")\nresp = client.chat.completions.create(\n    model="qwen2.5-coder:7b",\n    messages=[{"role": "user", "content": "Hello!"}]\n)`
    },
    {
      badge: "Windows PowerShell · Setup",
      title: { vi: "Cài đặt nhanh bộ đôi Ollama + Model phổ biến", en: "Quick Windows Setup: Ollama + Starter Models" },
      desc: { vi: "Dùng lệnh winget chính thức từ Microsoft, an toàn và không bị phần mềm diệt virus báo nhầm.", en: "Uses official Microsoft winget packages — clean and antivirus-friendly." },
      code: `winget install Ollama.Ollama\n# Máy 8GB RAM:\nollama run gemma3:4b\nollama run qwen2.5-coder:3b\n# Máy 16GB RAM:\nollama run qwen2.5-coder:7b\nollama run deepseek-r1:7b`
    }
  ];

  const FAQS = [
    {
      q: { vi: "Tại sao toàn bộ 60 System Prompt đều viết bằng tiếng Anh?", en: "Why are all 60 System Prompts written in English?" },
      a: { vi: "Các mô hình AI (Claude, GPT, Gemini, DeepSeek, Qwen, Llama) tuân thủ cấu trúc chỉ dẫn tiếng Anh chính xác và ít tốn token hơn. Mọi prompt đều có dòng 'Respond in the same language the user writes in' nên bạn cứ chat tiếng Việt bình thường, AI vẫn trả lời tiếng Việt rất mượt.", en: "Modern LLMs follow structured English instructions more reliably and token-efficiently. Every prompt includes 'Respond in the same language the user writes in' so multilingual chats work seamlessly." }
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
      q: { vi: "Ollama và LM Studio khác nhau thế nào?", en: "What is the difference between Ollama and LM Studio?" },
      a: { vi: "Ollama gọn nhẹ qua dòng lệnh, rất hợp để lập trình viên chạy nền và nối API vào VS Code / Python / Open WebUI. LM Studio có giao diện trực quan giúp chọn tải model Hugging Face bằng 1 click, xem trực tiếp lượng RAM/VRAM chiếm dụng và trò chuyện ngay.", en: "Ollama is a lightweight CLI/daemon ideal for developers integrating local APIs into code and IDEs. LM Studio offers a polished desktop GUI for browsing Hugging Face models, monitoring VRAM, and chatting immediately." }
    }
  ];

  const state = {
    lang: localStorage.getItem(LANG_KEY) === "en" ? "en" : "vi",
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
    localStorage.setItem(THEME_KEY, next);
    syncThemeIcons(next);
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
      agentsPanel.innerHTML = `
        <div>
          <h2 class="section-title" style="font-size:clamp(1.45rem,2.6vw,2rem);margin-bottom:8px;">${esc(ui.agentsTitle)}</h2>
          <p class="section-desc" style="margin:0 0 22px;max-width:700px;">${esc(ui.agentsDesc)}</p>
          <div class="agents-grid">
            ${AGENT_CARDS.map(
              (c, idx) => `
                <article class="agent-card">
                  <div class="hub-card-top">
                    <span class="hub-cat-pill">${esc(c.badge)}</span>
                    <button type="button" class="mini-btn" data-copy-agent="${idx}">${esc(ui.copyCmd)}</button>
                  </div>
                  <h3 class="hub-card-title">${esc(c.title[state.lang])}</h3>
                  <p class="hub-card-desc">${esc(c.desc[state.lang])}</p>
                  <pre><code>${esc(c.code)}</code></pre>
                </article>
              `
            ).join("")}
          </div>
        </div>
        <div>
          <h2 class="section-title" style="font-size:clamp(1.45rem,2.6vw,2rem);margin:12px 0 18px;">${esc(ui.faqTitle)}</h2>
          <div class="faq-list">
            ${FAQS.map(
              (f, i) => `
                <details class="faq-item" ${i === 0 ? "open" : ""}>
                  <summary>${esc(f.q[state.lang])}</summary>
                  <p>${esc(f.a[state.lang])}</p>
                </details>
              `
            ).join("")}
          </div>
        </div>
      `;
      return;
    }

    controlsShell.hidden = false;
    grid.hidden = false;
    agentsPanel.hidden = true;
    grid.classList.toggle("hub-grid-2", state.tab === "local");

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
      const map = { prompts: "#prompts", free: "#free-llms", local: "#local-models", agents: "#agents" };
      history.replaceState(null, "", map[nextTab]);
    }
  }

  function applyLanguage(lang) {
    state.lang = lang === "en" ? "en" : "vi";
    localStorage.setItem(LANG_KEY, state.lang);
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
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && total > 0) progress.style.width = `${Math.min(100, (y / total) * 100)}%`;
      navbar?.classList.toggle("scrolled", y > 24);
    }, { passive: true });

    document.getElementById("hubTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tab]");
      if (btn) switchTab(btn.dataset.tab);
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
    else if (hash === "#agents") state.tab = "agents";

    applyLanguage(state.lang);
    switchTab(state.tab, false);
  });
})();
