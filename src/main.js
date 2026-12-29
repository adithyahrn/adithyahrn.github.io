import { SITE } from "./data/site.js";
import { PROJECTS } from "./data/projects.js";
import { JOURNAL_ENTRIES } from "./data/journal.js";
import {
  renderHeader,
  renderMobileDrawer,
  renderFooter,
  syncNavState,
  initClock,
  initMobileDrawer,
} from "./components/shell.js";
import { initCursor } from "./components/cursor.js";

import * as homePage from "./pages/home.js";
import * as projectsPage from "./pages/projects.js";
import * as journalPage from "./pages/journal.js";
import * as aboutPage from "./pages/about.js";
import * as offdutyPage from "./pages/offduty.js";
import * as contactPage from "./pages/contact.js";

const ROUTE_ORDER = ["home", "projects", "journal", "about", "off-duty", "contact"];
const PAGE_MODULES = {
  home: homePage,
  projects: projectsPage,
  journal: journalPage,
  about: aboutPage,
  "off-duty": offdutyPage,
  contact: contactPage,
};

let currentRouteId = null;
let unmountPage = () => {};
let revealObserver = null;

function parseHash(rawHash = location.hash) {
  const cleaned = rawHash.replace(/^#\/?/, "").trim();
  if (!cleaned) return { id: "home", param: null };
  const [segment, ...rest] = cleaned.split("/").filter(Boolean);
  const param = rest.length > 0 ? decodeURIComponent(rest.join("/")) : null;

  if (segment === "projects") return { id: "projects", param };
  if (segment === "journal") return { id: "journal", param };
  if (segment === "about") return { id: "about", param: null };
  if (segment === "off-duty" || segment === "offduty") return { id: "off-duty", param: null };
  if (segment === "contact") return { id: "contact", param: null };
  return { id: "home", param: null };
}

function getPageTitle(id, param) {
  if (id === "home") return `${SITE.name} — Digital Headquarters`;
  if (id === "projects" && param) {
    const p = PROJECTS.find((item) => item.slug === param);
    return p ? `${p.name} — ${SITE.name}` : `Projects — ${SITE.name}`;
  }
  if (id === "journal" && param) {
    const e = JOURNAL_ENTRIES.find((item) => item.slug === param);
    return e ? `${e.title} — ${SITE.name}` : `Journal — ${SITE.name}`;
  }
  const navItem = SITE.nav.find((n) => n.id === id);
  return navItem ? `${navItem.label} — ${SITE.name}` : SITE.name;
}

function triggerSweep(fromId, toId) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const curtain = document.getElementById("sweep-curtain");
  if (!curtain || reduced || !fromId || fromId === toId) return;

  const fromIdx = ROUTE_ORDER.indexOf(fromId);
  const toIdx = ROUTE_ORDER.indexOf(toId);
  const cls = toIdx >= fromIdx ? "go-next" : "go-prev";

  curtain.classList.remove("go-next", "go-prev");
  void curtain.offsetWidth;
  curtain.classList.add(cls);
}

function setupReveals(root) {
  if (revealObserver) revealObserver.disconnect();
  const els = Array.from(root.querySelectorAll("[data-reveal]"));
  if (!els.length) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  // Reveal elements already inside or near the initial viewport right away
  const fold = window.innerHeight * 1.15;
  const deferred = [];
  els.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= fold) {
      el.classList.add("is-visible");
    } else {
      deferred.push(el);
    }
  });

  if (!deferred.length) return;

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 140px 0px" }
  );
  deferred.forEach((el) => revealObserver.observe(el));
}

function renderRoute(options = { sweep: true }) {
  const main = document.getElementById("site-main");
  if (!main) return;

  const { id, param } = parseHash();
  const page = PAGE_MODULES[id] || homePage;

  try {
    unmountPage();
  } catch {
    // Keep navigation resilient even if a component teardown throws.
  }

  if (options.sweep) {
    triggerSweep(currentRouteId, id);
  }

  try {
    main.innerHTML = page.render(param);
    document.title = getPageTitle(id, param);
    syncNavState(id);
    currentRouteId = id;

    unmountPage = page.mount ? page.mount(main, param) || (() => {}) : () => {};
    setupReveals(main);
    window.scrollTo({ top: 0, behavior: "auto" });
  } catch (err) {
    console.error("Route render failed:", err);
    main.innerHTML = `
      <section class="page-intro">
        <div class="container">
          <span class="eyebrow eyebrow--muted">Render error</span>
          <h1>Something went wrong loading this view.</h1>
          <p class="lead">Return to the homepage or open the browser console for details.</p>
          <div style="margin-top:1.5rem;">
            <a class="btn btn--primary" href="#/">Go home</a>
          </div>
        </div>
      </section>
    `;
  }
}

function boot() {
  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = `
    <a class="skip-link" href="#site-main">Skip to main content</a>
    <div class="boot-line" aria-hidden="true"><span id="boot-bar"></span></div>
    <div class="sweep-curtain" id="sweep-curtain" aria-hidden="true"></div>
    <div class="site-frame">
      ${renderHeader()}
      ${renderMobileDrawer()}
      <main id="site-main" class="site-main" tabindex="-1"></main>
      ${renderFooter()}
    </div>
    <div id="site-toast" class="toast" role="status" aria-live="polite"></div>
  `;

  const bootBar = document.getElementById("boot-bar");
  requestAnimationFrame(() => {
    if (bootBar) bootBar.style.transform = "scaleX(1)";
    setTimeout(() => {
      if (bootBar && bootBar.parentElement) bootBar.parentElement.style.opacity = "0";
    }, 320);
  });

  initClock();
  initMobileDrawer();
  initCursor();

  renderRoute({ sweep: false });

  window.addEventListener("hashchange", () => renderRoute({ sweep: true }));
  window.addEventListener("resize", () => syncNavState(currentRouteId || "home"));

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => syncNavState(currentRouteId || "home"));
  }
}

boot();
