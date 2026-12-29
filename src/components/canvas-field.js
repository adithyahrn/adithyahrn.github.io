/**
 * Interactive HiDPI particle & flow-field canvas.
 * Reports REAL runtime metrics (FPS, particle count, pointer coords) — no fabricated numbers.
 */
export function mountCanvasField(container, options = {}) {
  if (!container) return () => {};

  const particleCount = options.particles || 120;
  const label = options.label || "FLOW FIELD · 2D APPROXIMATION";
  const tall = Boolean(options.tall);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  container.innerHTML = `
    <div class="field-panel">
      <div class="field-head">
        <span>${label}</span>
        <span class="field-readout" data-fps>${reduced ? "STATIC" : "-- FPS"}</span>
      </div>
      <div class="field-canvas-wrap ${tall ? "field-canvas-wrap--tall" : ""}">
        <canvas aria-label="Interactive flow-field particle simulation"></canvas>
      </div>
      <div class="field-foot">
        <div class="field-modes" role="group" aria-label="Simulation mode">
          <button type="button" class="mini-btn" data-mode="drift" aria-pressed="true">Drift</button>
          <button type="button" class="mini-btn" data-mode="swirl" aria-pressed="false">Swirl</button>
          <button type="button" class="mini-btn" data-mode="repel" aria-pressed="false">Repel</button>
          <button type="button" class="mini-btn" data-action="burst">Pulse</button>
          <button type="button" class="mini-btn" data-action="reset">Reset</button>
        </div>
        <span class="field-readout" data-meta>${particleCount} PTS · —</span>
      </div>
    </div>
  `;

  const canvas = container.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const fpsEl = container.querySelector("[data-fps]");
  const metaEl = container.querySelector("[data-meta]");

  let width = 0;
  let height = 0;
  let mode = "drift";
  let rafId = null;
  let lastTime = performance.now();
  let frameCount = 0;
  let fpsTimer = lastTime;

  const pointer = { x: 0, y: 0, vx: 0, vy: 0, active: false };
  let dots = [];

  function initDots() {
    dots = Array.from({ length: particleCount }, (_, i) => {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const a = Math.sin(x * 0.0085) * 1.4 + Math.cos(y * 0.0085) * 1.4;
      return {
        x,
        y,
        px: x,
        py: y,
        vx: Math.cos(a) * 1.4,
        vy: Math.sin(a) * 1.4,
        r: i % 5 === 0 ? 2.2 : 1.35,
        color: i % 4 === 0 ? "#D9F24E" : i % 7 === 0 ? "#F0ECE3" : "#7E8796",
      };
    });
  }

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (dots.length === 0) {
      initDots();
      // Pre-step a few frames so trails look immediately alive on first paint
      step(false);
      for (let i = 0; i < 14; i++) step(true);
      return;
    }
    step(false);
  }

  function pulse(cx = width / 2, cy = height / 2) {
    for (const p of dots) {
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const force = (Math.max(0, 220 - dist) / 220) * 6.5;
      p.vx += (dx / dist) * force;
      p.vy += (dy / dist) * force;
    }
    if (reduced) step(true);
  }

  function step(animate) {
    if (!width || !height) return;
    ctx.fillStyle = animate ? "rgba(9, 10, 12, 0.14)" : "#090a0c";
    ctx.fillRect(0, 0, width, height);

    // Subtle coordinate crosshair grid
    ctx.strokeStyle = "rgba(240, 236, 227, 0.04)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();

    for (const p of dots) {
      p.px = p.x;
      p.py = p.y;

      if (animate) {
        // Curl-like trigonometric drift field
        const angle = Math.sin(p.x * 0.0085) * 1.4 + Math.cos(p.y * 0.0085) * 1.4;
        p.vx += Math.cos(angle) * 0.045;
        p.vy += Math.sin(angle) * 0.045;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.5 && dist < 120) {
            const f = (120 - dist) / 120;
            const nx = dx / dist;
            const ny = dy / dist;
            if (mode === "swirl") {
              p.vx += -ny * f * 0.65 - nx * f * 0.08;
              p.vy += nx * f * 0.65 - ny * f * 0.08;
            } else if (mode === "repel") {
              p.vx += nx * f * 0.68 + pointer.vx * f * 0.16;
              p.vy += ny * f * 0.68 + pointer.vy * f * 0.16;
            } else {
              p.vx += pointer.vx * f * 0.25;
              p.vy += pointer.vy * f * 0.25;
            }
          }
        }

        p.vx *= 0.96;
        p.vy *= 0.96;
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) { p.x = width; p.px = p.x; }
        if (p.x > width) { p.x = 0; p.px = p.x; }
        if (p.y < 0) { p.y = height; p.py = p.y; }
        if (p.y > height) { p.y = 0; p.py = p.y; }
      }

      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.r * 1.1;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(p.px, p.py);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }

    if (animate) {
      pointer.vx *= 0.88;
      pointer.vy *= 0.88;
    }
  }

  function loop(now) {
    if (document.hidden) {
      rafId = null;
      return;
    }
    step(true);
    frameCount += 1;
    if (now - fpsTimer >= 600) {
      const fps = Math.round((frameCount * 1000) / (now - fpsTimer));
      fpsEl.textContent = `${fps} FPS`;
      frameCount = 0;
      fpsTimer = now;
    }
    lastTime = now;
    rafId = requestAnimationFrame(loop);
  }

  function start() {
    if (!reduced && !document.hidden && rafId === null) {
      fpsTimer = performance.now();
      frameCount = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  const onMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    const nx = e.clientX - rect.left;
    const ny = e.clientY - rect.top;
    if (pointer.active) {
      pointer.vx = (nx - pointer.x) * 0.35;
      pointer.vy = (ny - pointer.y) * 0.35;
    } else {
      pointer.vx = 0;
      pointer.vy = 0;
    }
    pointer.x = nx;
    pointer.y = ny;
    pointer.active = true;
    metaEl.textContent = `${particleCount} PTS · ${Math.round(nx)}, ${Math.round(ny)}`;
    if (reduced) step(true);
  };

  const onLeave = () => {
    pointer.active = false;
    metaEl.textContent = `${particleCount} PTS · —`;
  };

  const onDown = (e) => {
    const rect = canvas.getBoundingClientRect();
    pulse(e.clientX - rect.left, e.clientY - rect.top);
  };

  const onVis = () => {
    if (document.hidden && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else {
      start();
    }
  };

  container.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      mode = btn.dataset.mode;
      container.querySelectorAll("[data-mode]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b === btn))
      );
    });
  });

  container.querySelector("[data-action='burst']").addEventListener("click", () => pulse());
  container.querySelector("[data-action='reset']").addEventListener("click", () => {
    initDots();
    step(false);
  });

  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("pointerdown", onDown);
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", onVis);

  resize();
  start();

  return () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    canvas.removeEventListener("pointermove", onMove);
    canvas.removeEventListener("pointerleave", onLeave);
    canvas.removeEventListener("pointerdown", onDown);
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", onVis);
  };
}
