/* ==========================================================================
   Main Controller — Bright Commercial Tech Studio
   - Light-first with Dark Mode toggle (manzil_theme_v3)
   - Interactive 3D Hero Showcase & Smooth Card Tilt (desktop pointer only)
   - Animated Number Counters, Capabilities Marquee, Visual Product Mockups
   - Bilingual VI/EN switcher, Project filters/modal, Contact actions
   ========================================================================== */

(function () {
  const LANG_KEY = "manzil_lang_v1";
  const THEME_KEY = "manzil_theme_v3";

  let currentLang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "vi";
  let activeShowcaseKey = "vision";
  let activeProjectFilter = "all";
  let openProjectId = null;

  const isTouchDevice = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const DOMAIN_ICONS = {
    vision: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    code: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    shield: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`,
    gamepad: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><circle cx="15.5" cy="13" r="0.8" fill="currentColor"/><circle cx="18" cy="11" r="0.8" fill="currentColor"/><rect width="20" height="12" x="2" y="6" rx="4"/></svg>`
  };

  /* Rich Commercial Mini-UI Visuals for Hero Showcase & All 6 Project Cards */
  const SHOWCASE_PREVIEWS = {
    vision: `
      <div class="mini-ui" style="max-width:none;">
        <div class="mini-ui-bar"><span>GUARDIAN CAM · RTSP LIVE</span><span class="mini-pill mp-green">OpenVINO 32 FPS</span></div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:0.78rem;">
          <span style="font-weight:600;color:var(--text);">YOLOv8 + Pose Detection</span>
          <span class="mini-pill mp-blue">Cloud AI Verified</span>
        </div>
        <div class="mini-prog"><span style="width:94%"></span></div>
      </div>
    `,
    software: `
      <div class="mini-ui" style="max-width:none;">
        <div class="mini-ui-bar"><span>SOFTWARE &amp; SEO SUITE</span><span class="mini-pill mp-blue">Web · Desktop</span></div>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;font-size:0.73rem;text-align:center;">
          <div style="padding:7px;border-radius:8px;background:var(--bg-soft);font-weight:700;">Web UI</div>
          <div style="padding:7px;border-radius:8px;background:var(--bg-soft);font-weight:700;">C# / .NET</div>
          <div style="padding:7px;border-radius:8px;background:var(--bg-soft);font-weight:700;color:var(--primary);">SEO Tool</div>
        </div>
      </div>
    `,
    security: `
      <div class="mini-ui" style="max-width:none;">
        <div class="mini-ui-bar"><span>SECURITY CHECK · APPSEC</span><span class="mini-pill mp-violet">Protected</span></div>
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.78rem;font-weight:600;">
          <span>Auth · Input Filter · Logs</span>
          <span style="color:#059669;">100% OK</span>
        </div>
        <div class="mini-prog"><span style="width:100%;background:linear-gradient(90deg,#7c3aed,#2563eb)"></span></div>
      </div>
    `,
    game: `
      <div class="mini-ui" style="max-width:none;">
        <div class="mini-ui-bar"><span>GAME ENGINE · LOOP</span><span class="mini-pill mp-amber">60 FPS</span></div>
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.78rem;font-weight:600;">
          <span>Physics · AI NPC · Controls</span>
          <span style="color:var(--primary);">16.6ms</span>
        </div>
        <div class="mini-prog"><span style="width:88%;background:linear-gradient(90deg,#d97706,#2563eb)"></span></div>
      </div>
    `
  };

  const PROJECT_VISUALS = {
    maxedu: `
      <div class="mini-ui">
        <div class="mini-ui-bar"><span>AI MaxEdu</span><span class="mini-pill mp-blue">AI Tutor</span></div>
        <div style="font-size:0.76rem;font-weight:600;color:var(--text);margin-bottom:6px;">Lộ trình ôn luyện thông minh</div>
        <div class="mini-prog"><span style="width:86%"></span></div>
        <div style="display:flex;justify-content:space-between;font-size:0.68rem;color:var(--text-muted);">
          <span>Giải thích từng bước</span><span style="color:#2563eb;font-weight:700;">86%</span>
        </div>
      </div>
    `,
    camera: `
      <div class="mini-ui">
        <div class="mini-ui-bar"><span>SMART_GUARDIAN</span><span class="mini-pill mp-green">LIVE</span></div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
          <span style="font-size:0.75rem;font-weight:700;">YOLOv8 + OpenVINO</span>
          <span class="mini-pill mp-blue">Telegram Alert</span>
        </div>
        <div style="height:26px;border-radius:7px;border:1.5px dashed #2563eb;background:var(--primary-soft);display:flex;align-items:center;justify-content:center;font-family:var(--font-mono);font-size:0.66rem;font-weight:600;color:var(--primary);">
          [ Pose + Cloud AI Check ]
        </div>
      </div>
    `,
    psychology: `
      <div class="mini-ui">
        <div class="mini-ui-bar"><span>Mind AI</span><span class="mini-pill mp-violet">NLP</span></div>
        <svg viewBox="0 0 220 44" width="100%" height="44" fill="none" aria-hidden="true">
          <path d="M4 34 C 34 32, 48 16, 82 20 C 114 24, 136 10, 174 14 C 194 16, 206 10, 216 8" stroke="#7c3aed" stroke-width="2.6" stroke-linecap="round"/>
          <circle cx="82" cy="20" r="3.5" fill="#7c3aed"/>
          <circle cx="174" cy="14" r="3.5" fill="#2563eb"/>
        </svg>
        <div style="font-size:0.68rem;color:var(--text-muted);text-align:right;">Phân tích cảm xúc · Riêng tư</div>
      </div>
    `,
    software: `
      <div class="mini-ui">
        <div class="mini-ui-bar"><span>Eudumanage · Apps</span><span class="mini-pill mp-green">.NET / PySide6</span></div>
        <div style="display:grid;gap:6px;">
          <div style="height:9px;width:92%;border-radius:4px;background:var(--bg-soft);"></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;">
            <div style="height:22px;border-radius:6px;background:rgba(5,150,105,0.12);border:1px solid rgba(5,150,105,0.22);"></div>
            <div style="height:22px;border-radius:6px;background:rgba(37,99,235,0.1);border:1px solid rgba(37,99,235,0.2);"></div>
          </div>
        </div>
      </div>
    `,
    seo: `
      <div class="mini-ui">
        <div class="mini-ui-bar"><span>SEO Traffic Google</span><span class="mini-pill mp-amber">+Traffic</span></div>
        <div style="display:flex;align-items:flex-end;gap:6px;height:44px;padding-top:6px;">
          <span style="flex:1;height:38%;border-radius:4px;background:#fde68a;"></span>
          <span style="flex:1;height:52%;border-radius:4px;background:#fcd34d;"></span>
          <span style="flex:1;height:66%;border-radius:4px;background:#fbbf24;"></span>
          <span style="flex:1;height:82%;border-radius:4px;background:#f59e0b;"></span>
          <span style="flex:1;height:100%;border-radius:4px;background:#2563eb;"></span>
        </div>
      </div>
    `,
    game: `
      <div class="mini-ui">
        <div class="mini-ui-bar"><span>Game Dev Lab</span><span class="mini-pill mp-rose">60 FPS</span></div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:0.74rem;font-weight:700;margin-bottom:7px;">
          <span>Gameplay &amp; AI NPC</span>
          <span style="color:#e11d48;">2D / 3D</span>
        </div>
        <div class="mini-prog"><span style="width:92%;background:linear-gradient(90deg,#e11d48,#f59e0b)"></span></div>
      </div>
    `
  };

  /* -------------------- Toast -------------------- */
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
  }
  window.showToast = showToast;

  function resolveKey(obj, path) {
    return path.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : null), obj);
  }

  /* -------------------- Light / Dark Theme -------------------- */
  function syncThemeIcons(theme) {
    const sun = document.querySelector("#themeToggle .icon-sun");
    const moon = document.querySelector("#themeToggle .icon-moon");
    if (sun && moon) {
      sun.hidden = theme !== "dark";
      moon.hidden = theme === "dark";
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0b1120" : "#ffffff");
    }
  }

  function setTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    syncThemeIcons(next);
  }

  /* -------------------- Smooth 3D Tilt on Desktop -------------------- */
  function bindTiltCards() {
    if (isTouchDevice || prefersReducedMotion) return;
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".tilt-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-py * 6).toFixed(2);
      const ry = (px * 6).toFixed(2);
      card.style.transform = `perspective(950px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });

    document.addEventListener("mouseout", (e) => {
      const card = e.target.closest(".tilt-card");
      if (card && !card.contains(e.relatedTarget)) {
        card.style.transform = "";
      }
    });
  }

  /* -------------------- Animated Number Counter -------------------- */
  let countersAnimated = false;
  function animateStats(stats) {
    const container = document.getElementById("showcaseStats");
    if (!container) return;

    container.innerHTML = stats
      .map(
        (s) => `
          <div class="stat-item">
            <span class="stat-num" data-target="${s.num}" data-suffix="${s.suffix}">${prefersReducedMotion || countersAnimated ? s.num + s.suffix : "0" + s.suffix}</span>
            <span class="stat-lbl">${s.label}</span>
          </div>
        `
      )
      .join("");

    if (prefersReducedMotion || countersAnimated) return;
    countersAnimated = true;

    const nums = container.querySelectorAll(".stat-num");
    const duration = 900;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      nums.forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const suffix = el.dataset.suffix || "";
        el.textContent = `${Math.round(target * eased)}${suffix}`;
      });
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* -------------------- Render Hero Showcase & Marquee -------------------- */
  function renderHeroShowcase(t) {
    const tabsEl = document.getElementById("showcaseTabs");
    const tabs = t.hero.showcaseTabs;
    const current = tabs.find((item) => item.key === activeShowcaseKey) || tabs[0];

    if (tabsEl) {
      tabsEl.innerHTML = tabs
        .map(
          (tab) => `
            <button type="button" class="showcase-tab ${tab.key === current.key ? "active" : ""}" data-showcase="${tab.key}" role="tab" aria-selected="${tab.key === current.key}">
              ${tab.label}
            </button>
          `
        )
        .join("");
    }

    document.getElementById("showcasePreview").innerHTML = SHOWCASE_PREVIEWS[current.key] || SHOWCASE_PREVIEWS.vision;
    document.getElementById("showcaseTitle").textContent = current.title;
    document.getElementById("showcaseDesc").textContent = current.desc;
    document.getElementById("showcaseTags").innerHTML = current.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");

    animateStats(t.hero.stats);

    const marqueeEl = document.getElementById("marqueeTrack");
    if (marqueeEl) {
      const itemsHtml = t.hero.marquee.map((m) => `<span class="marquee-pill"><i></i>${m}</span>`).join("");
      marqueeEl.innerHTML = itemsHtml + itemsHtml;
    }
  }

  /* -------------------- Render About Pillars -------------------- */
  function renderAboutPillars(t) {
    const el = document.getElementById("aboutPillars");
    if (!el) return;
    el.innerHTML = t.about.pillars
      .map(
        (p) => `
          <div class="card card-interactive pillar-card">
            <span class="pillar-icon">${p.idx}</span>
            <div>
              <h3 class="pillar-title">${p.title}</h3>
              <p class="pillar-desc">${p.desc}</p>
            </div>
          </div>
        `
      )
      .join("");
  }

  /* -------------------- Render Domains -------------------- */
  function renderDomains(t) {
    const el = document.getElementById("domainsGrid");
    if (!el) return;
    el.innerHTML = t.domains.items
      .map(
        (d) => `
          <article class="card card-interactive tilt-card domain-card">
            <div class="domain-top">
              <div class="domain-icon ${d.tone}">${DOMAIN_ICONS[d.icon] || DOMAIN_ICONS.code}</div>
              <span class="domain-num">${d.num}</span>
            </div>
            <h3 class="domain-title">${d.title}</h3>
            <p class="domain-desc">${d.desc}</p>
            <div class="tag-row">
              ${d.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");
  }

  /* -------------------- Render Visual Project Cards -------------------- */
  function renderProjects(t) {
    const filtersEl = document.getElementById("projectFilters");
    const gridEl = document.getElementById("projectsGrid");
    if (!filtersEl || !gridEl) return;

    filtersEl.innerHTML = t.projects.filters
      .map(
        (f) => `
          <button type="button" class="filter-btn ${activeProjectFilter === f.key ? "active" : ""}" data-filter="${f.key}" role="tab" aria-selected="${activeProjectFilter === f.key}">
            ${f.label}
          </button>
        `
      )
      .join("");

    const filtered = t.projects.items.filter(
      (item) => activeProjectFilter === "all" || item.categories.includes(activeProjectFilter)
    );

    gridEl.innerHTML = filtered
      .map(
        (p) => `
          <article class="card card-interactive tilt-card project-card" data-project-id="${p.id}" tabindex="0" role="button">
            <div class="project-visual ${p.tone}">
              ${PROJECT_VISUALS[p.visual] || ""}
            </div>
            <div class="project-body">
              <span class="project-cat">${p.tag}</span>
              <h3 class="project-title">${p.title}</h3>
              <p class="project-summary">${p.summary}</p>
              <div class="tag-row">
                ${p.stack.slice(0, 3).map((s) => `<span class="tag">${s}</span>`).join("")}
              </div>
              <div class="project-foot">
                <span class="project-cta">
                  <span>${t.projects.viewDetail}</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </span>
                <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="project-gh" aria-label="${t.projects.viewGithub}" title="${t.projects.viewGithub}" data-stop-modal="true">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
                </a>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  /* -------------------- Project Modal -------------------- */
  function openProjectModal(projectId) {
    const t = window.PORTFOLIO_DATA.i18n[currentLang];
    const project = t.projects.items.find((p) => p.id === projectId);
    if (!project) return;

    openProjectId = projectId;
    const modal = document.getElementById("projectModal");
    document.getElementById("projectModalTag").textContent = project.tag;
    document.getElementById("projectModalTitle").textContent = project.title;
    document.getElementById("projectModalSubtitle").textContent = project.subtitle;
    document.getElementById("projectModalDetails").textContent = project.details;
    document.getElementById("projectModalHighlightsLabel").textContent = t.projects.modalHighlights;
    document.getElementById("projectModalHighlights").innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join("");
    document.getElementById("projectModalStackLabel").textContent = t.projects.modalStack;
    document.getElementById("projectModalStack").innerHTML = project.stack.map((s) => `<span class="tag">${s}</span>`).join("");
    document.getElementById("projectModalGithub").href = project.github;
    document.getElementById("projectModalGithubLabel").textContent = t.projects.viewGithub;
    document.getElementById("closeProjectModalBtn").textContent = t.projects.modalClose;

    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeProjectModal() {
    const modal = document.getElementById("projectModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    openProjectId = null;
    document.body.classList.remove("modal-open");
  }

  /* -------------------- Language Switch -------------------- */
  function applyLanguage(lang) {
    currentLang = lang === "en" ? "en" : "vi";
    localStorage.setItem(LANG_KEY, currentLang);

    const t = window.PORTFOLIO_DATA.i18n[currentLang];
    document.documentElement.lang = currentLang;
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const val = resolveKey(t, el.dataset.i18n);
      if (typeof val === "string") el.textContent = val;
    });

    const nameIn = document.getElementById("senderName");
    const subIn = document.getElementById("senderSubject");
    const msgIn = document.getElementById("senderMessage");
    if (nameIn) nameIn.placeholder = t.contact.fieldNamePh;
    if (subIn) subIn.placeholder = t.contact.fieldSubjectPh;
    if (msgIn) msgIn.placeholder = t.contact.fieldMessagePh;

    renderHeroShowcase(t);
    renderAboutPillars(t);
    renderDomains(t);
    renderProjects(t);

    if (openProjectId) openProjectModal(openProjectId);
    window.BlogEngine?.render(currentLang);
  }

  /* -------------------- Scroll Progress, Reveal & Scrollspy -------------------- */
  function initScroll() {
    const progress = document.getElementById("scrollProgress");
    const navbar = document.getElementById("navbar");
    const sections = Array.from(document.querySelectorAll("section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-link[href^='#']"));

    const onScroll = () => {
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && total > 0) {
        progress.style.width = `${Math.min(100, (y / total) * 100)}%`;
      }
      navbar?.classList.toggle("scrolled", y > 16);

      const offset = y + 135;
      let activeId = "";
      sections.forEach((sec) => {
        if (offset >= sec.offsetTop) activeId = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    } else {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
    }
  }

  /* -------------------- Events -------------------- */
  function bindEvents() {
    document.getElementById("themeToggle")?.addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme") || "light";
      setTheme(curr === "dark" ? "light" : "dark");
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
      const isOpen = nav.classList.toggle("open");
      toggle.classList.toggle("open", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav?.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeDrawer();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) closeDrawer();
    });

    document.getElementById("showcaseTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-showcase]");
      if (!btn) return;
      activeShowcaseKey = btn.dataset.showcase;
      renderHeroShowcase(window.PORTFOLIO_DATA.i18n[currentLang]);
    });

    document.getElementById("projectFilters")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      activeProjectFilter = btn.dataset.filter;
      renderProjects(window.PORTFOLIO_DATA.i18n[currentLang]);
    });

    const projectsGrid = document.getElementById("projectsGrid");
    projectsGrid?.addEventListener("click", (e) => {
      if (e.target.closest("[data-stop-modal]")) return;
      const card = e.target.closest("[data-project-id]");
      if (card) openProjectModal(card.dataset.projectId);
    });
    projectsGrid?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-project-id]");
        if (card) {
          e.preventDefault();
          openProjectModal(card.dataset.projectId);
        }
      }
    });

    const projectModal = document.getElementById("projectModal");
    document.getElementById("closeProjectModal")?.addEventListener("click", closeProjectModal);
    document.getElementById("closeProjectModalBtn")?.addEventListener("click", closeProjectModal);
    projectModal?.addEventListener("click", (e) => {
      if (e.target === projectModal) closeProjectModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        closeProjectModal();
        window.BlogEngine?.closePost();
      }
    });

    document.getElementById("copyEmailBtn")?.addEventListener("click", () => {
      const email = window.PORTFOLIO_DATA.profile.email;
      if (navigator.clipboard) navigator.clipboard.writeText(email);
      showToast(window.PORTFOLIO_DATA.i18n[currentLang].contact.copied);
    });

    document.getElementById("contactForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const subject = document.getElementById("senderSubject").value.trim();
      const message = document.getElementById("senderMessage").value.trim();
      const email = window.PORTFOLIO_DATA.profile.email;

      const fullSubject = `[Liên hệ] ${subject}`;
      const fullBody =
        currentLang === "vi"
          ? `Chào Đức Mạnh,\n\nMình là ${name}.\n\n${message}\n\n---\nGửi từ manzilnguyen.github.io`
          : `Hi Duc Manh,\n\nMy name is ${name}.\n\n${message}\n\n---\nSent via manzilnguyen.github.io`;

      window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(fullBody)}`;
    });
  }

  /* -------------------- Init -------------------- */
  document.addEventListener("DOMContentLoaded", async () => {
    const savedTheme = document.documentElement.getAttribute("data-theme") || "light";
    syncThemeIcons(savedTheme);
    bindTiltCards();
    bindEvents();
    initScroll();
    applyLanguage(currentLang);
    if (window.BlogEngine) {
      await window.BlogEngine.init(currentLang);
    }
  });
})();
