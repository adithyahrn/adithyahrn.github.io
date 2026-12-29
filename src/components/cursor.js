/**
 * Precision desktop cursor (subtle rotating delta chevron).
 * Automatically skipped on touchscreens and when prefers-reduced-motion is active.
 */
export function initCursor() {
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!fine || reduced) return () => {};

  const el = document.createElement("div");
  el.className = "custom-cursor";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `
    <svg viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="11" stroke="#F0ECE3" stroke-opacity="0.22" stroke-width="1"/>
      <path d="M25 16L10 10.5L13.5 16L10 21.5L25 16Z" fill="#D9F24E" stroke="#0B0C0E" stroke-width="1" stroke-linejoin="round"/>
    </svg>
  `;
  document.body.appendChild(el);

  let tx = -100, ty = -100;
  let cx = -100, cy = -100;
  let angle = -0.35;
  let active = false;
  let rafId = null;

  function shortestAngle(from, to) {
    let diff = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return from + diff;
  }

  function tick() {
    if (!document.hidden && active) {
      const dx = tx - cx;
      const dy = ty - cy;
      const dist = Math.hypot(dx, dy);
      cx += dx * 0.28;
      cy += dy * 0.28;
      if (dist > 0.7) {
        const targetAngle = Math.atan2(dy, dx);
        angle = shortestAngle(angle, targetAngle) * 0.25 + angle * 0.75;
      }
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotate(${angle}rad)`;
    }
    rafId = requestAnimationFrame(tick);
  }

  const onMove = (e) => {
    tx = e.clientX;
    ty = e.clientY;
    if (!active) {
      active = true;
      cx = tx;
      cy = ty;
      document.body.classList.add("has-custom-cursor");
      el.classList.add("visible");
    }
    const overInteractive = Boolean(e.target.closest("a, button, input, summary, [role='button'], .horizon-dial"));
    el.classList.toggle("hovering", overInteractive);
  };

  const onLeave = () => el.classList.remove("visible");
  const onEnter = () => { if (active) el.classList.add("visible"); };

  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);
  document.addEventListener("pointerenter", onEnter);
  rafId = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener("pointermove", onMove);
    document.removeEventListener("pointerleave", onLeave);
    document.removeEventListener("pointerenter", onEnter);
    document.body.classList.remove("has-custom-cursor");
    el.remove();
  };
}
