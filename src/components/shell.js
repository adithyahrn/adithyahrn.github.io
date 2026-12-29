import { SITE } from "../data/site.js";
import { ICONS, escapeHtml } from "./icons.js";

let toastTimer = null;

export function showToast(message) {
  const el = document.getElementById("site-toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

export async function copyEmailToClipboard(triggerBtn) {
  const original = triggerBtn ? triggerBtn.textContent : "";
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(SITE.email);
    } else {
      const input = document.createElement("input");
      input.value = SITE.email;
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(input);
      if (!ok) throw new Error("execCommand failed");
    }
    if (triggerBtn) triggerBtn.textContent = "Copied";
    showToast(`Copied ${SITE.email}`);
  } catch {
    showToast(`Email: ${SITE.email}`);
  }
  if (triggerBtn) {
    setTimeout(() => { triggerBtn.textContent = original; }, 1800);
  }
}

export function renderHeader() {
  const navLinks = SITE.nav
    .map(
      (item) =>
        `<a class="nav-link" href="${item.href}" data-route="${item.id}">${escapeHtml(item.label)}</a>`
    )
    .join("");

  return `
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand-mark" href="#/" data-route="home" aria-label="${escapeHtml(SITE.name)} — Home">
          <span class="brand-glyph">${escapeHtml(SITE.monogram)}</span>
          <span class="brand-label">${escapeHtml(SITE.name)}</span>
        </a>

        <nav class="primary-nav" aria-label="Primary">
          ${navLinks}
          <span class="nav-indicator" id="nav-indicator" aria-hidden="true"></span>
        </nav>

        <div class="header-meta" aria-label="Location and local time">
          <span class="status-dot" aria-hidden="true"></span>
          <span>BLR</span>
          <span id="header-clock">--:-- IST</span>
        </div>

        <button class="menu-toggle" type="button" id="menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="Toggle navigation menu">
          ${ICONS.menu}
        </button>
      </div>
    </header>
  `;
}

export function renderMobileDrawer() {
  const links = SITE.nav
    .map(
      (item, i) => `
        <a class="mobile-nav-link" href="${item.href}" data-route="${item.id}">
          <span>${escapeHtml(item.label)}</span>
          <span class="idx">0${i + 1}</span>
        </a>
      `
    )
    .join("");

  return `
    <div class="mobile-drawer" id="mobile-drawer" aria-hidden="true">
      <nav class="mobile-nav-list" aria-label="Mobile navigation">
        ${links}
      </nav>
      <div class="mobile-drawer-meta">
        <span>${escapeHtml(SITE.location)} · ${escapeHtml(SITE.coordinates)}</span>
        <span>${escapeHtml(SITE.email)}</span>
      </div>
    </div>
  `;
}

export function renderFooter() {
  const links = SITE.social
    .map(
      (s) =>
        `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)} ↗</a>`
    )
    .join("");

  return `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <span>© 2026 ${escapeHtml(SITE.name)}</span>
          <span> · ${escapeHtml(SITE.location)}</span>
        </div>
        <div class="footer-links">
          ${links}
          <a href="#/contact">Contact</a>
        </div>
      </div>
    </footer>
  `;
}

export function syncNavState(routeId) {
  const desktopLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link"));
  const indicator = document.getElementById("nav-indicator");

  desktopLinks.forEach((link) => {
    if (link.dataset.route === routeId) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (indicator) {
    const active = desktopLinks.find((l) => l.dataset.route === routeId);
    if (active && active.offsetWidth > 0) {
      indicator.style.width = `${active.offsetWidth}px`;
      indicator.style.transform = `translateX(${active.offsetLeft}px)`;
    }
  }

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    if (link.dataset.route === routeId) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

export function initClock() {
  const el = document.getElementById("header-clock");
  if (!el) return () => {};

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const update = () => {
    el.textContent = `${formatter.format(new Date())} IST`;
  };
  update();
  const id = setInterval(update, 30000);
  return () => clearInterval(id);
}

export function initMobileDrawer() {
  const btn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!btn || !drawer) return () => {};

  const setOpen = (open) => {
    btn.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.classList.toggle("open", open);
    btn.innerHTML = open ? ICONS.close : ICONS.menu;
    document.body.style.overflow = open ? "hidden" : "";
  };

  btn.addEventListener("click", () => {
    const isOpen = btn.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  const onKey = (e) => {
    if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      btn.focus();
    }
  };
  document.addEventListener("keydown", onKey);

  return () => {
    setOpen(false);
    document.removeEventListener("keydown", onKey);
  };
}
