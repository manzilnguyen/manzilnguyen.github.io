/* ==========================================================================
   Main Controller — Luxury Editorial Studio
   - Floating Pill Navbar + Scroll Progress + Active Scrollspy
   - Smooth Hero Artwork Scroll Parallax + Magnetic Pill Buttons (desktop)
   - Animated Number Counters + Kinetic Domain Rows + Dark Studio Gallery
   - Bilingual VI/EN switcher & Light/Dark theme toggle (manzil_theme_v4)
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

  let currentLang = safeGetStorage(LANG_KEY) === "en" ? "en" : "vi";
  let activeProjectFilter = "all";
  let openProjectId = null;

  const isTouchDevice = typeof window.matchMedia === "function" && window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  const prefersReducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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

  /* -------------------- Theme -------------------- */
  function syncThemeIcons(theme) {
    const sun = document.querySelector("#themeToggle .icon-sun");
    const moon = document.querySelector("#themeToggle .icon-moon");
    if (sun && moon) {
      sun.hidden = theme !== "dark";
      moon.hidden = theme === "dark";
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0f1117" : "#f4f3ef");
    }
  }

  function setTheme(theme) {
    const next = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", next);
    safeSetStorage(THEME_KEY, next);
    syncThemeIcons(next);
  }

  /* -------------------- Magnetic Pill Buttons (Desktop Only) -------------------- */
  function bindMagneticButtons() {
    if (isTouchDevice || prefersReducedMotion) return;
    document.addEventListener("mousemove", (e) => {
      const btn = e.target.closest(".magnetic");
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    document.addEventListener("mouseout", (e) => {
      const btn = e.target.closest(".magnetic");
      if (btn && !btn.contains(e.relatedTarget)) {
        btn.style.transform = "";
      }
    });
  }

  /* -------------------- Animated Metrics Counter -------------------- */
  let countersDone = false;
  function renderHeroMetrics(t) {
    const el = document.getElementById("heroMetrics");
    if (!el) return;
    el.innerHTML = t.hero.stats
      .map(
        (s) => `
          <div>
            <span class="metric-num" data-target="${s.num}" data-suffix="${s.suffix}">${prefersReducedMotion || countersDone ? s.num + s.suffix : "0" + s.suffix}</span>
            <span class="metric-lbl">${s.label}</span>
          </div>
        `
      )
      .join("");

    const marqueeEl = document.getElementById("marqueeTrack");
    if (marqueeEl) {
      const items = t.hero.marquee
        .map((m) => `<span class="marquee-item"><span class="marquee-sep"></span>${m}</span>`)
        .join("");
      marqueeEl.innerHTML = items + items;
    }

    if (prefersReducedMotion || countersDone) return;
    countersDone = true;

    const nums = el.querySelectorAll(".metric-num");
    const duration = 950;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      nums.forEach((n) => {
        n.textContent = `${Math.round(Number(n.dataset.target) * ease)}${n.dataset.suffix || ""}`;
      });
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* -------------------- Render About Principles -------------------- */
  function renderAboutPillars(t) {
    const el = document.getElementById("aboutPillars");
    if (!el) return;
    el.innerHTML = t.about.pillars
      .map(
        (p) => `
          <div class="principle-row">
            <span class="principle-num">${p.idx}</span>
            <div>
              <h3 class="principle-title">${p.title}</h3>
              <p class="principle-desc">${p.desc}</p>
            </div>
          </div>
        `
      )
      .join("");
  }

  /* -------------------- Render Kinetic Studio Domain Rows -------------------- */
  function renderDomains(t) {
    const el = document.getElementById("domainsGrid");
    if (!el) return;
    el.innerHTML = t.domains.items
      .map(
        (d) => `
          <article class="domain-row">
            <span class="domain-num">${d.num}</span>
            <h3 class="domain-title">${d.title}</h3>
            <div class="domain-detail">
              <p class="domain-desc">${d.desc}</p>
              <div class="tag-row">
                ${d.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
              </div>
            </div>
            <div class="domain-arrow" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
            </div>
          </article>
        `
      )
      .join("");
  }

  /* -------------------- Render Dark Studio Project Gallery -------------------- */
  function renderProjects(t) {
    const filtersEl = document.getElementById("projectFilters");
    const gridEl = document.getElementById("projectsGrid");
    if (!filtersEl || !gridEl) return;

    filtersEl.innerHTML = t.projects.filters
      .map(
        (f) => `
          <button type="button" class="studio-filter-btn ${activeProjectFilter === f.key ? "active" : ""}" data-filter="${f.key}" role="tab" aria-selected="${activeProjectFilter === f.key}">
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
          <article class="project-card" data-project-id="${p.id}" tabindex="0" role="button">
            <div class="project-media">
              <img src="${p.image}" alt="${p.title}" loading="lazy" />
              <span class="project-media-tag">${p.tag}</span>
            </div>
            <div class="project-body">
              <div class="project-title-row">
                <h3 class="project-title">${p.title}</h3>
                <span class="project-arrow-circle" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </span>
              </div>
              <p class="project-summary">${p.summary}</p>
              <div class="project-foot">
                <div class="tag-row">
                  ${p.stack.slice(0, 3).map((s) => `<span class="studio-tag">${s}</span>`).join("")}
                </div>
                <span class="studio-gh-link">
                  <span>${t.projects.viewDetails}</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </span>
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
    const imgEl = document.getElementById("projectModalImage");
    if (imgEl) {
      imgEl.src = project.image;
      imgEl.alt = project.title;
    }
    document.getElementById("projectModalTag").textContent = project.tag;
    document.getElementById("projectModalTitle").textContent = project.title;
    document.getElementById("projectModalSubtitle").textContent = project.subtitle;
    document.getElementById("projectModalDetails").textContent = project.details;
    const overviewEl = document.getElementById("projectModalOverview");
    if (overviewEl) {
      overviewEl.innerHTML = (project.overview || [])
        .map(
          (row) => `
            <div class="modal-overview-item">
              <span class="modal-overview-label">${row.label}</span>
              <strong class="modal-overview-val">${row.value}</strong>
            </div>
          `
        )
        .join("");
    }
    document.getElementById("projectModalHighlightsLabel").textContent = t.projects.modalHighlights;
    document.getElementById("projectModalHighlights").innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join("");
    document.getElementById("projectModalStackLabel").textContent = t.projects.modalStack;
    document.getElementById("projectModalStack").innerHTML = project.stack.map((s) => `<span class="tag">${s}</span>`).join("");
    const contactLabel = document.getElementById("projectModalContactLabel");
    if (contactLabel) contactLabel.textContent = t.projects.modalContactBtn;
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
    safeSetStorage(LANG_KEY, currentLang);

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

    renderHeroMetrics(t);
    renderAboutPillars(t);
    renderDomains(t);
    renderProjects(t);

    if (openProjectId) openProjectModal(openProjectId);
    window.BlogEngine?.render(currentLang);
  }

  /* -------------------- Scroll Progress, Parallax & Reveal -------------------- */
  function initScroll() {
    const progress = document.getElementById("scrollProgress");
    const navbar = document.getElementById("navbar");
    const heroImg = document.getElementById("heroParallaxImg");
    const sections = Array.from(document.querySelectorAll("section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-link[href^='#']"));

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY || window.pageYOffset || 0;
        const total = document.documentElement.scrollHeight - window.innerHeight;
        if (progress && total > 0) {
          progress.style.width = `${Math.min(100, (y / total) * 100)}%`;
        }
        navbar?.classList.toggle("scrolled", y > 24);

        // Smooth subtle parallax on Hero 3D visual (desktop only)
        if (heroImg && !isTouchDevice && !prefersReducedMotion && y < 700) {
          heroImg.style.transform = `scale(1.06) translate3d(0, ${(y * 0.045).toFixed(1)}px, 0)`;
        }

        const offset = y + 145;
        let activeId = "";
        sections.forEach((sec) => {
          if (offset >= sec.offsetTop) activeId = sec.id;
        });
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
        });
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
    const toolDrop = document.getElementById("toolDropdown");
    const toolDropBtn = document.getElementById("toolDropdownBtn");

    const closeDropdown = () => {
      toolDrop?.classList.remove("open");
      toolDropBtn?.setAttribute("aria-expanded", "false");
    };

    toolDropBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const next = toolDrop.classList.toggle("open");
      toolDropBtn.setAttribute("aria-expanded", String(next));
    });

    const navbarEl = document.getElementById("navbar");
    document.addEventListener("click", (e) => {
      if (toolDrop && !toolDrop.contains(e.target)) closeDropdown();
      if (nav?.classList.contains("open") && navbarEl && !navbarEl.contains(e.target)) {
        closeDrawer();
      }
    });

    const closeDrawer = () => {
      nav?.classList.remove("open");
      toggle?.classList.remove("open");
      toggle?.setAttribute("aria-expanded", "false");
      closeDropdown();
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
    document.getElementById("projectModalContact")?.addEventListener("click", () => {
      closeProjectModal();
    });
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
    bindMagneticButtons();
    bindEvents();
    initScroll();
    applyLanguage(currentLang);
    if (window.BlogEngine) {
      await window.BlogEngine.init(currentLang);
    }
  });
})();
