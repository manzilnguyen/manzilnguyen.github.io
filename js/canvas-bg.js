/* ==========================================================================
   Precision Optical Dot-Matrix Canvas (Hero Background)
   - Crisp monochrome hardware grid; subtle Signal Orange cursor illumination
   - Zero continuous animation cost on touch devices or reduced-motion mode
   ========================================================================== */

(function () {
  const canvas = document.getElementById("dotMatrixCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchOnly = window.matchMedia("(hover: none) and (pointer: coarse)").matches;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let rafId = null;
  let mouse = { x: -9999, y: -9999, active: false };

  function getColors() {
    const styles = getComputedStyle(document.documentElement);
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    return {
      dotBase: styles.getPropertyValue("--dot-color").trim() || (isLight ? "rgba(9,9,11,0.11)" : "rgba(255,255,255,0.11)"),
      accentRgb: isLight ? "224, 65, 16" : "255, 79, 24"
    };
  }

  function draw() {
    rafId = null;
    ctx.clearRect(0, 0, width, height);

    const { dotBase, accentRgb } = getColors();
    const spacing = width < 640 ? 26 : 30;
    const radius = 1.05;
    const influence = 155;

    for (let y = spacing * 0.5; y < height; y += spacing) {
      // Soft vertical fade near bottom edge of hero
      const edgeFade = y > height * 0.72 ? Math.max(0, 1 - (y - height * 0.72) / (height * 0.28)) : 1;
      if (edgeFade <= 0.02) continue;

      for (let x = spacing * 0.5; x < width; x += spacing) {
        let boost = 0;
        if (mouse.active && !prefersReducedMotion && !isTouchOnly) {
          const dist = Math.hypot(x - mouse.x, y - mouse.y);
          if (dist < influence) {
            boost = 1 - dist / influence;
          }
        }

        if (boost > 0.04) {
          const alpha = (0.2 + boost * 0.72) * edgeFade;
          ctx.fillStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius + boost * 1.15, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = edgeFade;
          ctx.fillStyle = dotBase;
          ctx.fillRect(x - 0.85, y - 0.85, 1.7, 1.7);
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  function scheduleDraw() {
    if (!rafId) {
      rafId = requestAnimationFrame(draw);
    }
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    scheduleDraw();
  }

  if (!isTouchOnly && !prefersReducedMotion) {
    const hero = canvas.parentElement;
    hero.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
      scheduleDraw();
    });
    hero.addEventListener("mouseleave", () => {
      mouse.active = false;
      scheduleDraw();
    });
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 140);
  });

  window.redrawDotMatrix = scheduleDraw;
  resize();
})();
