/* ==========================================================================
   Editorial Markdown Blog Engine (GitHub Pages Friendly)
   - Reads posts/posts.json and posts/*.md
   - Clean typographic editorial list (Stripe / Linear / Vercel style)
   - Bilingual VI/EN switching, search, tags, shareable #blog/slug URLs
   - Merges local drafts from editor.html + file:// offline fallback
   ========================================================================== */

(function () {
  const DRAFTS_KEY = "manzil_blog_drafts_v1";

  const FALLBACK_POSTS = [
    {
      slug: "smart-guardian-ai-camera",
      date: "2026-11-18",
      readTime: 6,
      theme: "cyan",
      category: { vi: "AI & Computer Vision", en: "AI & Computer Vision" },
      tags: ["AI", "Computer Vision", "YOLOv8", "OpenVINO"],
      title: {
        vi: "Xây dựng AI Camera giảm báo động giả: Kết hợp YOLOv8, OpenVINO và Cloud GenAI",
        en: "Building Low-False-Alarm AI Cameras: Combining YOLOv8, OpenVINO, and Cloud GenAI"
      },
      excerpt: {
        vi: "Cách mình thiết kế kiến trúc xác minh hai lớp cho Guardian Security AI để nhận diện thời gian thực trên phần cứng phổ thông mà vẫn hạn chế tối đa cảnh báo nhầm.",
        en: "How I architected a two-stage verification pipeline in Guardian Security AI for real-time edge inference while dramatically minimizing false alerts."
      },
      files: {
        vi: "posts/smart-guardian-ai-camera-vi.md",
        en: "posts/smart-guardian-ai-camera-en.md"
      },
      fallbackMd: {
        vi: "## Bài toán thực tế của Camera AI\n\nCác mô hình phát hiện vật thể thời gian thực như **YOLOv8** chạy rất nhanh, nhưng ngoài đời thực dễ phát sinh **báo động giả**.\n\n## Kiến trúc hai lớp trong Guardian Security AI\n\n1. **Lớp biên (Edge):** Dùng YOLOv8 + Pose Estimation tối ưu bằng **OpenVINO**.\n2. **Lớp xác minh (Cloud GenAI):** Gửi snapshot để kiểm chứng ngữ cảnh trước khi gửi cảnh báo Telegram.",
        en: "## The Real-World Challenge of AI Cameras\n\nFast detectors like **YOLOv8** need contextual verification to stay trustworthy in uncontrolled environments.\n\n## Two-Stage Architecture\n\n1. **Edge Layer:** YOLOv8 + Pose Estimation via **OpenVINO**.\n2. **Cloud Verification:** Multimodal GenAI double-checks snapshots before dispatching Telegram alerts."
      }
    },
    {
      slug: "ai-edtech-psychology",
      date: "2026-11-26",
      readTime: 5,
      theme: "violet",
      category: { vi: "EdTech & Tâm lý học AI", en: "EdTech & Psychology AI" },
      tags: ["AI", "EdTech", "Psychology", "NLP"],
      title: {
        vi: "Khi AI chạm tới Giáo dục & Tâm lý học: Từ cá nhân hóa học tập đến công nghệ thấu cảm",
        en: "When AI Meets Education & Psychology: From Adaptive Learning to Empathetic Systems"
      },
      excerpt: {
        vi: "Những bài học kỹ thuật và đạo đức thiết kế khi phát triển AI MaxEdu và ứng dụng AI hỗ trợ phân tích tâm lý — nơi trải nghiệm con người quan trọng ngang thuật toán.",
        en: "Engineering and design lessons from building AI MaxEdu and AI for psychology — where human empathy and privacy matter just as much as model accuracy."
      },
      files: {
        vi: "posts/ai-edtech-psychology-vi.md",
        en: "posts/ai-edtech-psychology-en.md"
      },
      fallbackMd: {
        vi: "## Công nghệ phục vụ nhận thức & cảm xúc\n\nKhi phát triển **AI MaxEdu** và **AI cho Tâm lý học**, việc gọi mô hình chỉ là phần nhỏ; thiết kế luồng tương tác hữu ích và tôn trọng quyền riêng tư mới là thử thách cốt lõi.",
        en: "## Engineering for Cognition & Emotion\n\nWhen building **AI MaxEdu** and **AI for Psychology**, calling a model API is trivial — designing helpful, privacy-respecting human workflows is the real craft."
      }
    },
    {
      slug: "security-mindset-software-gamedev",
      date: "2026-12-03",
      readTime: 5,
      theme: "emerald",
      category: { vi: "Software · Security · Game", en: "Software · Security · Game" },
      tags: ["Security", "Software", "Game Dev", "SEO"],
      title: {
        vi: "Tư duy đa lĩnh vực: Vì sao An toàn thông tin giúp viết Phần mềm và Game tốt hơn",
        en: "The Multi-Disciplinary Edge: How Security Thinking Elevates Software and Game Engineering"
      },
      excerpt: {
        vi: "Góc nhìn thực tế về cách kết hợp nền tảng An toàn thông tin, kỹ thuật phần mềm và phát triển game tạo nên những hệ thống bền vững, tối ưu và khó bị phá vỡ.",
        en: "Practical reflections on how blending Information Security, Software Engineering, and Game Development leads to more resilient, optimized systems."
      },
      files: {
        vi: "posts/security-mindset-software-gamedev-vi.md",
        en: "posts/security-mindset-software-gamedev-en.md"
      },
      fallbackMd: {
        vi: "## Sức mạnh của tư duy giao thoa\n\nLàm song song Phần mềm, An toàn thông tin và Game giúp kết hợp kỷ luật phòng thủ với tư duy tối ưu hiệu năng từng mili-giây.",
        en: "## Cross-Disciplinary Leverage\n\nWorking across Software, Security, and Game Development pairs defensive rigor with real-time performance discipline."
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
      const res = await fetch("posts/posts.json", { cache: "no-store" });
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
          <article class="blog-row ${post.cover ? "blog-row-has-thumb" : ""}" data-slug="${esc(post.slug)}" tabindex="0" role="button">
            <div class="blog-row-meta">
              <span>${dateFmt}</span>
              <span class="blog-row-cat">${category}</span>
              <span>${post.readTime || 4} ${t.minuteRead}</span>
              ${post.isDraft ? `<span class="draft-pill">${t.draftBadge}</span>` : ""}
            </div>
            <div class="blog-row-main">
              ${coverHtml}
              <div class="blog-row-content">
                <h3 class="blog-row-title">${title}</h3>
                <p class="blog-row-excerpt">${excerpt}</p>
                <div class="tag-row">${tagsHtml}</div>
              </div>
            </div>
            <div class="blog-row-arrow" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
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
        const res = await fetch(filePath, { cache: "no-store" });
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
