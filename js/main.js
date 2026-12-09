/* ==========================================================================
   Main Portfolio Controller — Precision Industrial Tech Edition
   - Dark / Light Theme toggle (persisted)
   - Bilingual VI / EN engine (persisted)
   - Live Vietnam GMT+7 Clock
   - Interactive Hero Focus Bench with bespoke technical vector schematics
   - Asymmetric 12-Col Bento Domains + Flagship Blueprint Projects
   - Full mobile/tablet/desktop navigation & accessibility support
   ========================================================================== */

(function () {
  const LANG_KEY = "manzil_lang_v1";
  const THEME_KEY = "manzil_theme_v2";

  let currentLang = localStorage.getItem(LANG_KEY) === "en" ? "en" : "vi";
  let activeBenchKey = "vision";
  let activeProjectFilter = "all";
  let openProjectId = null;

  /* -------------------- Bespoke Crisp Icons & Vector Schematics -------------------- */
  const DOMAIN_ICONS = {
    vision: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="2.8"/><path d="M4 4h3M4 4v3M20 4h-3M20 4v3M4 20h3M4 20v-3M20 20h-3M20 20v-3"/></svg>`,
    code: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" x2="10" y1="4" y2="20"/></svg>`,
    shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`,
    gamepad: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="6" x2="10" y1="12" y2="12"/><line x1="8" x2="8" y1="10" y2="14"/><circle cx="15.5" cy="13" r="0.8" fill="currentColor"/><circle cx="18" cy="11" r="0.8" fill="currentColor"/><rect width="20" height="12" x="2" y="6" rx="4"/></svg>`
  };

  const BENCH_SCHEMATICS = {
    vision: `
      <svg class="schematic-svg" viewBox="0 0 360 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="14" width="112" height="68" rx="6" stroke="currentColor" stroke-opacity="0.22"/>
        <path d="M22 30V22H30M110 30V22H102M22 66V74H30M110 66V74H102" stroke="var(--accent)" stroke-width="1.6"/>
        <rect x="34" y="28" width="38" height="40" rx="2" stroke="var(--accent)" stroke-dasharray="3 2" stroke-width="1.3"/>
        <circle cx="53" cy="39" r="4" stroke="currentColor" stroke-opacity="0.85" stroke-width="1.4"/>
        <path d="M53 43V56M46 48H60M53 56L47 64M53 56L59 64" stroke="currentColor" stroke-opacity="0.7" stroke-width="1.3"/>
        <text x="76" y="38" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="8">0.94</text>
        <path d="M126 48H154" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4"/>
        <polygon points="154,45 160,48 154,51" fill="currentColor" fill-opacity="0.45"/>
        <rect x="164" y="24" width="76" height="48" rx="6" stroke="currentColor" stroke-opacity="0.25"/>
        <text x="202" y="45" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">OpenVINO</text>
        <text x="202" y="59" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="7.5">YOLOv8 EDGE</text>
        <path d="M244 48H268" stroke="var(--accent)" stroke-width="1.4"/>
        <polygon points="268,45 274,48 268,51" fill="var(--accent)"/>
        <rect x="278" y="24" width="72" height="48" rx="6" stroke="var(--accent)" stroke-opacity="0.75"/>
        <text x="314" y="45" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">GenAI</text>
        <text x="314" y="59" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="7.5">2ND VERIFY</text>
      </svg>
    `,
    software: `
      <svg class="schematic-svg" viewBox="0 0 360 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="16" width="96" height="64" rx="6" stroke="currentColor" stroke-opacity="0.24"/>
        <line x1="14" y1="30" x2="110" y2="30" stroke="currentColor" stroke-opacity="0.16"/>
        <rect x="24" y="40" width="44" height="6" rx="2" fill="currentColor" fill-opacity="0.24"/>
        <rect x="24" y="52" width="70" height="5" rx="2" fill="currentColor" fill-opacity="0.14"/>
        <rect x="24" y="63" width="32" height="7" rx="2" fill="var(--accent)"/>
        <path d="M114 48H140" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4"/>
        <rect x="144" y="18" width="92" height="60" rx="6" stroke="var(--accent)" stroke-opacity="0.7"/>
        <text x="190" y="44" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">CORE ENGINE</text>
        <text x="190" y="58" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="7.5">API · SEO · CLI</text>
        <path d="M240 48H264" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4"/>
        <rect x="268" y="20" width="78" height="24" rx="5" stroke="currentColor" stroke-opacity="0.25"/>
        <text x="307" y="35" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8">SQL / DATA</text>
        <rect x="268" y="52" width="78" height="24" rx="5" stroke="currentColor" stroke-opacity="0.25"/>
        <text x="307" y="67" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="8">WORKFLOWS</text>
      </svg>
    `,
    security: `
      <svg class="schematic-svg" viewBox="0 0 360 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="24" width="76" height="48" rx="6" stroke="currentColor" stroke-opacity="0.24"/>
        <text x="52" y="46" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="8">TRAFFIC</text>
        <text x="52" y="59" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8">INPUTS</text>
        <path d="M94 48H132" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4"/>
        <polygon points="180,14 224,28 224,55 180,82 136,55 136,28" stroke="var(--accent)" stroke-width="1.6"/>
        <path d="M168 48L176 56L194 38" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M228 48H266" stroke="var(--accent)" stroke-width="1.4"/>
        <rect x="270" y="24" width="76" height="48" rx="6" stroke="currentColor" stroke-opacity="0.24"/>
        <text x="308" y="46" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600">AUDITED</text>
        <text x="308" y="59" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="7.5">LOG &amp; ALERT</text>
      </svg>
    `,
    game: `
      <svg class="schematic-svg" viewBox="0 0 360 96" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="24" width="84" height="48" rx="6" stroke="currentColor" stroke-opacity="0.24"/>
        <text x="60" y="45" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">INPUT</text>
        <text x="60" y="58" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="7.5">CTRL / CV</text>
        <path d="M106 48H132" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4"/>
        <rect x="136" y="18" width="96" height="60" rx="6" stroke="var(--accent)" stroke-opacity="0.75"/>
        <text x="184" y="43" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">SIM + AI NPC</text>
        <text x="184" y="58" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="7.5">FSM / 16.6ms</text>
        <path d="M236 48H262" stroke="var(--accent)" stroke-width="1.4"/>
        <rect x="266" y="24" width="76" height="48" rx="6" stroke="currentColor" stroke-opacity="0.24"/>
        <text x="304" y="45" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">RENDER</text>
        <text x="304" y="58" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="7.5">60 FPS LOOP</text>
      </svg>
    `
  };

  const PROJECT_BLUEPRINTS = {
    maxedu: `
      <svg class="schematic-svg" viewBox="0 0 420 88" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="14" width="110" height="60" rx="6" stroke="currentColor" stroke-opacity="0.22"/>
        <text x="65" y="40" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">LEARNER</text>
        <text x="65" y="55" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="7.5">PROGRESS MAP</text>
        <path d="M124 44H152" stroke="var(--accent)" stroke-width="1.4"/>
        <rect x="156" y="10" width="118" height="68" rx="6" stroke="var(--accent)" stroke-opacity="0.75"/>
        <text x="215" y="38" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="600">AI MAXEDU</text>
        <text x="215" y="54" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="7.5">SOCRATIC TUTOR</text>
        <path d="M278 44H306" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4"/>
        <rect x="310" y="14" width="100" height="60" rx="6" stroke="currentColor" stroke-opacity="0.22"/>
        <text x="360" y="40" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">ADAPTIVE</text>
        <text x="360" y="55" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="7.5">STUDY PATH</text>
      </svg>
    `,
    camera: `
      <svg class="schematic-svg" viewBox="0 0 420 88" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="12" width="118" height="64" rx="6" stroke="currentColor" stroke-opacity="0.22"/>
        <path d="M20 26V19H27M118 26V19H111M20 62V69H27M118 62V69H111" stroke="var(--accent)" stroke-width="1.5"/>
        <text x="69" y="42" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">RTSP / CAM</text>
        <text x="69" y="56" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="7.5">YOLOv8 + POSE</text>
        <path d="M132 44H156" stroke="currentColor" stroke-opacity="0.35" stroke-width="1.4"/>
        <rect x="160" y="14" width="104" height="60" rx="6" stroke="var(--accent)" stroke-opacity="0.75"/>
        <text x="212" y="41" text-anchor="middle" fill="var(--accent)" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">CLOUD AI</text>
        <text x="212" y="55" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="7.5">FALSE-ALARM CUT</text>
        <path d="M268 44H292" stroke="var(--accent)" stroke-width="1.4"/>
        <rect x="296" y="14" width="114" height="60" rx="6" stroke="currentColor" stroke-opacity="0.22"/>
        <text x="353" y="41" text-anchor="middle" fill="currentColor" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">TELEGRAM</text>
        <text x="353" y="55" text-anchor="middle" fill="var(--text-muted)" font-family="JetBrains Mono, monospace" font-size="7.5">VIDEO EVIDENCE</text>
      </svg>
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

  /* -------------------- Theme Switcher (Dark / Light) -------------------- */
  function syncThemeIcons(theme) {
    const sun = document.querySelector("#themeToggle .icon-sun");
    const moon = document.querySelector("#themeToggle .icon-moon");
    if (sun && moon) {
      sun.hidden = theme === "light";
      moon.hidden = theme !== "light";
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#f6f6f4" : "#09090b");
    }
  }

  function setTheme(theme) {
    const next = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem(THEME_KEY, next);
    syncThemeIcons(next);
    window.redrawDotMatrix?.();
  }

  /* -------------------- Live Vietnam Clock -------------------- */
  function startClock() {
    const el = document.getElementById("liveClock");
    if (!el) return;
    const update = () => {
      try {
        el.textContent = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Ho_Chi_Minh",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false
        }).format(new Date());
      } catch {
        el.textContent = new Date().toTimeString().slice(0, 8);
      }
    };
    update();
    setInterval(update, 1000);
  }

  /* -------------------- Render Hero Focus Bench -------------------- */
  function renderHeroBench(t) {
    const tabsEl = document.getElementById("benchTabs");
    const metricsEl = document.getElementById("benchMetrics");
    const tabs = t.hero.benchTabs;
    const current = tabs.find((item) => item.key === activeBenchKey) || tabs[0];

    if (tabsEl) {
      tabsEl.innerHTML = tabs
        .map(
          (tab) => `
            <button type="button" class="bench-tab ${tab.key === current.key ? "active" : ""}" data-bench="${tab.key}" role="tab" aria-selected="${tab.key === current.key}">
              ${tab.short}
            </button>
          `
        )
        .join("");
    }

    const schem = document.getElementById("benchSchematic");
    if (schem) schem.innerHTML = BENCH_SCHEMATICS[current.key] || BENCH_SCHEMATICS.vision;
    const titleEl = document.getElementById("benchStageTitle");
    if (titleEl) titleEl.textContent = current.title;
    const descEl = document.getElementById("benchStageDesc");
    if (descEl) descEl.textContent = current.desc;
    const tagsEl = document.getElementById("benchStageTags");
    if (tagsEl) {
      tagsEl.innerHTML = current.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");
    }

    if (metricsEl) {
      metricsEl.innerHTML = t.hero.metrics
        .map(
          (m) => `
            <div class="bench-metric">
              <span class="bench-metric-val">${m.value}</span>
              <span class="bench-metric-lbl">${m.label}</span>
            </div>
          `
        )
        .join("");
    }
  }

  /* -------------------- Render About Pillars -------------------- */
  function renderAboutPillars(t) {
    const el = document.getElementById("aboutPillars");
    if (!el) return;
    el.innerHTML = t.about.pillars
      .map(
        (p) => `
          <div class="pillar-row">
            <span class="pillar-idx">${p.idx}</span>
            <div>
              <h3 class="pillar-title">${p.title}</h3>
              <p class="pillar-desc">${p.desc}</p>
            </div>
          </div>
        `
      )
      .join("");
  }

  /* -------------------- Render 12-Col Bento Domains -------------------- */
  function renderDomains(t) {
    const el = document.getElementById("domainsGrid");
    if (!el) return;
    el.innerHTML = t.domains.items
      .map(
        (d) => `
          <article class="bento-cell ${d.wide ? "bento-wide" : "bento-narrow"}">
            <div class="bento-head">
              <div class="bento-icon">${DOMAIN_ICONS[d.icon] || DOMAIN_ICONS.code}</div>
              <span class="bento-num">${d.num}</span>
            </div>
            <h3 class="bento-title">${d.title}</h3>
            <p class="bento-desc">${d.desc}</p>
            <div class="bento-visual">
              <span>${d.pipelineLeft}</span>
              <span class="bento-visual-accent">${d.pipelineRight}</span>
            </div>
            <div class="tag-row">
              ${d.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");
  }

  /* -------------------- Render Projects (Flagship + Secondary) -------------------- */
  function projectCardMarkup(p, t, isFlagshipCard) {
    const bp = isFlagshipCard && p.blueprint && PROJECT_BLUEPRINTS[p.blueprint]
      ? `<div class="project-blueprint" aria-hidden="true">${PROJECT_BLUEPRINTS[p.blueprint]}</div>`
      : "";
    return `
      <article class="project-card ${isFlagshipCard ? "project-card-flagship" : ""}" data-project-id="${p.id}" tabindex="0" role="button">
        ${bp}
        <div class="project-top">
          <span class="project-cat">${p.tag}</span>
          <span class="project-index-num">${p.index}</span>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-sub">${p.subtitle}</p>
        <p class="project-summary">${p.summary}</p>
        <div class="tag-row">
          ${p.stack.slice(0, 4).map((s) => `<span class="tag">${s}</span>`).join("")}
        </div>
        <div class="project-foot">
          <span class="project-cta">
            <span>${t.projects.viewDetail}</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </span>
          <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="project-gh" aria-label="${t.projects.viewGithub}" title="${t.projects.viewGithub}" data-stop-modal="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>
          </a>
        </div>
      </article>
    `;
  }

  function renderProjects(t) {
    const filtersEl = document.getElementById("projectFilters");
    const container = document.getElementById("projectsContainer");
    if (!filtersEl || !container) return;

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

    if (activeProjectFilter === "all") {
      const flagships = filtered.filter((p) => p.flagship);
      const rest = filtered.filter((p) => !p.flagship);
      container.innerHTML = `
        <div class="projects-flagship">${flagships.map((p) => projectCardMarkup(p, t, true)).join("")}</div>
        <div class="projects-secondary">${rest.map((p) => projectCardMarkup(p, t, false)).join("")}</div>
      `;
    } else {
      container.innerHTML = `
        <div class="projects-secondary">${filtered.map((p) => projectCardMarkup(p, t, Boolean(p.flagship))).join("")}</div>
      `;
    }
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

    renderHeroBench(t);
    renderAboutPillars(t);
    renderDomains(t);
    renderProjects(t);

    if (openProjectId) openProjectModal(openProjectId);
    window.BlogEngine?.render(currentLang);
  }

  /* -------------------- Scroll Progress, Reveal & Scrollspy -------------------- */
  function initScroll() {
    const progress = document.getElementById("scrollProgress");
    const sections = Array.from(document.querySelectorAll("section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-link[href^='#']"));

    const onScroll = () => {
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && total > 0) {
        progress.style.width = `${Math.min(100, (y / total) * 100)}%`;
      }

      const offset = y + 130;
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
    // Theme toggle
    document.getElementById("themeToggle")?.addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme") || "dark";
      setTheme(curr === "dark" ? "light" : "dark");
    });

    // Language switch
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    // Mobile nav drawer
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
      if (window.innerWidth > 860) closeDrawer();
    });

    // Interactive Hero Bench tabs
    document.getElementById("benchTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-bench]");
      if (!btn) return;
      activeBenchKey = btn.dataset.bench;
      renderHeroBench(window.PORTFOLIO_DATA.i18n[currentLang]);
    });

    // Project filters
    document.getElementById("projectFilters")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      activeProjectFilter = btn.dataset.filter;
      renderProjects(window.PORTFOLIO_DATA.i18n[currentLang]);
    });

    // Project cards open modal
    const projectsContainer = document.getElementById("projectsContainer");
    projectsContainer?.addEventListener("click", (e) => {
      if (e.target.closest("[data-stop-modal]")) return;
      const card = e.target.closest("[data-project-id]");
      if (card) openProjectModal(card.dataset.projectId);
    });
    projectsContainer?.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-project-id]");
        if (card) {
          e.preventDefault();
          openProjectModal(card.dataset.projectId);
        }
      }
    });

    // Close modals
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

    // Copy email
    document.getElementById("copyEmailBtn")?.addEventListener("click", () => {
      const email = window.PORTFOLIO_DATA.profile.email;
      if (navigator.clipboard) navigator.clipboard.writeText(email);
      showToast(window.PORTFOLIO_DATA.i18n[currentLang].contact.copied);
    });

    // Quick message form
    document.getElementById("contactForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const subject = document.getElementById("senderSubject").value.trim();
      const message = document.getElementById("senderMessage").value.trim();
      const email = window.PORTFOLIO_DATA.profile.email;

      const fullSubject = `[Portfolio] ${subject}`;
      const fullBody =
        currentLang === "vi"
          ? `Xin chào Đức Mạnh,\n\nMình là ${name}.\n\n${message}\n\n---\nGửi từ manzilnguyen.github.io`
          : `Hi Duc Manh,\n\nMy name is ${name}.\n\n${message}\n\n---\nSent via manzilnguyen.github.io`;

      window.location.href = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(fullSubject)}&body=${encodeURIComponent(fullBody)}`;
    });
  }

  /* -------------------- Bootstrap -------------------- */
  document.addEventListener("DOMContentLoaded", async () => {
    const savedTheme = document.documentElement.getAttribute("data-theme") || "dark";
    syncThemeIcons(savedTheme);
    startClock();
    bindEvents();
    initScroll();
    applyLanguage(currentLang);
    if (window.BlogEngine) {
      await window.BlogEngine.init(currentLang);
    }
  });
})();
