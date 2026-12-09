/* ==========================================================================
   MaxLLM Interactive Controller
   - 3 tabs (Prompts / Free LLMs & APIs / Local Models) with URL hash sync
   - Search, Category & RAM filtering, 1-click Copy Prompt / Ollama Command
   - Synced Light/Dark theme (manzil_theme_v4) & Bilingual VI/EN (manzil_lang_v1)
   ========================================================================== */

(function () {
  const LANG_KEY = "manzil_lang_v1";
  const THEME_KEY = "manzil_theme_v4";
  const data = window.MAXLLM_DATA;

  const state = {
    lang: localStorage.getItem(LANG_KEY) === "en" ? "en" : "vi",
    tab: "prompts", // "prompts" | "free" | "local"
    subFilter: "all",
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
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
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

  /* -------------------- UI Translation & Rendering -------------------- */
  function getUi() {
    return data.ui[state.lang];
  }

  function getCategoryLabel(catKey) {
    const found = data.promptCategories.find((c) => c.key === catKey);
    return found ? found[state.lang] : catKey;
  }

  function renderSubFilters() {
    const el = document.getElementById("hubSubFilters");
    if (!el) return;
    let list = [];
    if (state.tab === "prompts") list = data.promptCategories;
    else if (state.tab === "free") list = data.freeCategories;
    else list = data.localRamFilters;

    el.innerHTML = list
      .map(
        (f) => `
          <button type="button" class="filter-btn ${state.subFilter === f.key ? "active" : ""}" data-sub="${f.key}" role="tab" aria-selected="${state.subFilter === f.key}">
            ${esc(f[state.lang])}
          </button>
        `
      )
      .join("");
  }

  function getPromptText(p) {
    if (!p || !p.prompt) return "";
    return typeof p.prompt === "string" ? p.prompt : (p.prompt.en || p.prompt.vi || "");
  }

  function renderGrid() {
    const grid = document.getElementById("hubGrid");
    const guide = document.getElementById("localGuide");
    const ui = getUi();
    const q = state.search.trim().toLowerCase();

    if (!grid) return;
    if (guide) guide.hidden = state.tab !== "local";
    grid.classList.toggle("hub-grid-2", state.tab === "local");

    if (state.tab === "prompts") {
      const items = data.prompts.filter((p) => {
        if (state.subFilter !== "all" && p.category !== state.subFilter) return false;
        if (!q) return true;
        const hay = [p.title[state.lang], p.desc[state.lang], getPromptText(p), ...p.models, getCategoryLabel(p.category)].join(" ").toLowerCase();
        return hay.includes(q);
      });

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
              <div class="prompt-snippet">${esc(getPromptText(p))}</div>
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
      const items = data.freeLlms.filter((f) => {
        if (state.subFilter !== "all" && !f.categories.includes(state.subFilter)) return false;
        if (!q) return true;
        const hay = [f.name, f.badge, f.desc[state.lang], ...f.tags].join(" ").toLowerCase();
        return hay.includes(q);
      });

      if (!items.length) {
        grid.innerHTML = `<div class="hub-empty">${esc(ui.noResults)}</div>`;
        return;
      }

      grid.innerHTML = items
        .map(
          (f) => `
            <article class="hub-card">
              <div class="hub-card-top">
                <span class="hub-cat-pill">${esc(f.badge)}</span>
              </div>
              <h3 class="hub-card-title">${esc(f.name)}</h3>
              <p class="hub-card-desc">${esc(f.desc[state.lang])}</p>
              <div class="tag-row">
                ${f.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
              </div>
              <div class="hub-card-foot">
                <a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer" class="mini-btn mini-btn-accent" style="width:100%;">
                  <span>${esc(ui.openSite)}</span>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
                </a>
              </div>
            </article>
          `
        )
        .join("");
      return;
    }

    // Local Models tab
    const items = data.localModels.filter((m) => {
      if (state.subFilter !== "all" && m.ramTier !== state.subFilter) return false;
      if (!q) return true;
      const hay = [m.name, m.ramLabel, m.size, m.role[state.lang], m.desc[state.lang], m.cmd, ...m.tags].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (!items.length) {
      grid.innerHTML = `<div class="hub-empty">${esc(ui.noResults)}</div>`;
      return;
    }

    grid.innerHTML = items
      .map(
        (m) => `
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
            <div class="cmd-box">
              <code>$ ${esc(m.cmd)}</code>
              <button type="button" class="cmd-copy" data-copy-cmd="${esc(m.cmd)}">${esc(ui.copyCmd)}</button>
            </div>
          </article>
        `
      )
      .join("");
  }

  function openPromptModal(id) {
    const p = data.prompts.find((item) => item.id === id);
    if (!p) return;
    const ui = getUi();
    state.openPromptId = id;

    document.getElementById("promptModalCat").textContent = getCategoryLabel(p.category);
    document.getElementById("promptModalTitle").textContent = p.title[state.lang];
    document.getElementById("promptModalDesc").textContent = p.desc[state.lang];
    document.getElementById("promptModalText").textContent = getPromptText(p);
    document.getElementById("promptModalModelsLabel").textContent = ui.modalModels;
    document.getElementById("promptModalModels").innerHTML = p.models.map((m) => `<span class="tag">${esc(m)}</span>`).join("");
    document.getElementById("promptModalCopyLabel").textContent = ui.copyPrompt;
    document.getElementById("closePromptModalBtn").textContent = ui.close;

    const modal = document.getElementById("promptModal");
    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closePromptModal() {
    const modal = document.getElementById("promptModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    state.openPromptId = null;
    document.body.classList.remove("modal-open");
  }

  function switchTab(nextTab, syncHash = true) {
    if (!["prompts", "free", "local"].includes(nextTab)) return;
    state.tab = nextTab;
    state.subFilter = "all";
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
    renderGrid();

    if (syncHash) {
      const hashMap = { prompts: "#prompts", free: "#free-llms", local: "#local-models" };
      history.replaceState(null, "", hashMap[nextTab]);
    }
  }

  function updateSearchPlaceholder() {
    const ui = getUi();
    const searchEl = document.getElementById("hubSearch");
    if (!searchEl) return;
    if (state.tab === "prompts") searchEl.placeholder = ui.searchPrompts;
    else if (state.tab === "free") searchEl.placeholder = ui.searchFree;
    else searchEl.placeholder = ui.searchLocal;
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

    const guideSteps = document.getElementById("localGuideSteps");
    if (guideSteps) {
      guideSteps.innerHTML = ui.guideSteps.map((s) => `<li>${s}</li>`).join("");
    }

    updateSearchPlaceholder();
    renderSubFilters();
    renderGrid();

    if (state.openPromptId) openPromptModal(state.openPromptId);
  }

  function initCounts() {
    document.getElementById("countPrompts").textContent = data.prompts.length;
    document.getElementById("tabCountPrompts").textContent = data.prompts.length;
    document.getElementById("countFree").textContent = data.freeLlms.length;
    document.getElementById("tabCountFree").textContent = data.freeLlms.length;
    document.getElementById("countLocal").textContent = data.localModels.length;
    document.getElementById("tabCountLocal").textContent = data.localModels.length;
  }

  function bindEvents() {
    document.getElementById("themeToggle")?.addEventListener("click", () => {
      const curr = document.documentElement.getAttribute("data-theme") || "light";
      setTheme(curr === "dark" ? "light" : "dark");
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });

    // Mobile drawer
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

    // Scroll progress bar
    const progress = document.getElementById("scrollProgress");
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && total > 0) progress.style.width = `${Math.min(100, (y / total) * 100)}%`;
      navbar?.classList.toggle("scrolled", y > 24);
    }, { passive: true });

    // Main 3 tabs
    document.getElementById("hubTabs")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tab]");
      if (btn) switchTab(btn.dataset.tab);
    });

    // Sub-filters
    document.getElementById("hubSubFilters")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sub]");
      if (!btn) return;
      state.subFilter = btn.dataset.sub;
      renderSubFilters();
      renderGrid();
    });

    // Search
    document.getElementById("hubSearch")?.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderGrid();
    });

    // Grid actions (Copy Prompt, Open Modal, Copy Ollama Cmd)
    const grid = document.getElementById("hubGrid");
    grid?.addEventListener("click", (e) => {
      const copyPromptBtn = e.target.closest("[data-copy-prompt]");
      if (copyPromptBtn) {
        const p = data.prompts.find((item) => item.id === copyPromptBtn.dataset.copyPrompt);
        if (p) copyText(getPromptText(p), getUi().copiedPrompt);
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

    // Modal controls
    const modal = document.getElementById("promptModal");
    document.getElementById("closePromptModal")?.addEventListener("click", closePromptModal);
    document.getElementById("closePromptModalBtn")?.addEventListener("click", closePromptModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closePromptModal();
    });

    document.getElementById("promptModalCopyBtn")?.addEventListener("click", () => {
      const p = data.prompts.find((item) => item.id === state.openPromptId);
      if (p) copyText(getPromptText(p), getUi().copiedPrompt);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeDrawer();
        closePromptModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    const savedTheme = document.documentElement.getAttribute("data-theme") || "light";
    syncThemeIcons(savedTheme);
    initCounts();
    bindEvents();

    const hash = window.location.hash;
    if (hash === "#free-llms") state.tab = "free";
    else if (hash === "#local-models") state.tab = "local";

    applyLanguage(state.lang);
    switchTab(state.tab, false);
  });
})();
