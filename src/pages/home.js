import { SITE } from "../data/site.js";
import { PROJECTS } from "../data/projects.js";
import { JOURNAL_ENTRIES } from "../data/journal.js";
import { mountCanvasField } from "../components/canvas-field.js";
import { copyEmailToClipboard } from "../components/shell.js";
import { ICONS, escapeHtml } from "../components/icons.js";

export function render() {
  const latest = JOURNAL_ENTRIES[0];
  const fluidworks = PROJECTS.find((p) => p.slug === "fluidworks");

  return `
    <div class="route-view">
      <section class="hero">
        <div class="container hero-grid">
          <div>
            <div class="hero-coord">
              <span>${escapeHtml(SITE.roleLine)}</span>
              <span>${escapeHtml(SITE.location)}</span>
            </div>

            <h1>
              ${escapeHtml(SITE.name.split(" ")[0])}<br>
              <span class="serif">${escapeHtml(SITE.name.split(" ")[1] || "")}</span>
            </h1>

            <p class="hero-statement">
              An engineering student exploring how software, machine learning, and interactive interfaces fit together. I learn by building real experiments, writing down what breaks, and refining the work over time.
            </p>

            <div class="hero-actions">
              <a class="btn btn--primary" href="#/projects">Explore projects ${ICONS.arrowRight}</a>
              <a class="btn" href="#/journal">Read journal</a>
              <button class="btn btn--ghost" type="button" data-copy-email>Copy email</button>
            </div>

            <div class="hero-interests" aria-label="Current interests">
              ${SITE.interestsLine.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}
            </div>
          </div>

          <div id="home-field-mount"></div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="eyebrow">Directory</span>
              <h2 class="section-title">Navigate the headquarters.</h2>
            </div>
            <span class="mono" style="font-size:0.72rem;color:var(--text-muted);">${PROJECTS.length} projects · ${JOURNAL_ENTRIES.length} journal entries</span>
          </div>

          <div class="index-grid">
            <a class="index-cell" href="#/projects">
              <div class="index-num"><span>01 / PROJECTS</span><span class="arrow">${ICONS.arrowUpRight}</span></div>
              <div>
                <h3>Projects</h3>
                <p>FluidWorks, OcusFocus, Dreamwork &amp; ATLAS — honest status and technical breakdowns.</p>
              </div>
            </a>

            <a class="index-cell" href="#/journal">
              <div class="index-num"><span>02 / JOURNAL</span><span class="arrow">${ICONS.arrowUpRight}</span></div>
              <div>
                <h3>Journal</h3>
                <p>Engineering notes, build logs, experiments, and lessons from coursework.</p>
              </div>
            </a>

            <a class="index-cell" href="#/about">
              <div class="index-num"><span>03 / ABOUT</span><span class="arrow">${ICONS.arrowUpRight}</span></div>
              <div>
                <h3>About</h3>
                <p>How I approach learning, what I'm studying, and why I build things from scratch.</p>
              </div>
            </a>

            <a class="index-cell" href="#/off-duty">
              <div class="index-num"><span>04 / OFF-DUTY</span><span class="arrow">${ICONS.arrowUpRight}</span></div>
              <div>
                <h3>Off-Duty</h3>
                <p>Aviation horizon instrument, playable synth keyboard, hardware &amp; wave studies.</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="project-pair">
            <article class="project-editorial" data-reveal>
              <div>
                <div class="project-top">
                  <span class="eyebrow">Active build</span>
                  <span class="status status--active">${escapeHtml(fluidworks.status)}</span>
                </div>
                <h2 class="project-title">${escapeHtml(fluidworks.name)}</h2>
                <p class="project-summary">${escapeHtml(fluidworks.summary)}</p>
              </div>
              <div class="project-foot">
                <a class="text-link" href="#/projects/fluidworks">Read case study ${ICONS.arrowRight}</a>
                <a class="text-link" href="${fluidworks.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ${ICONS.arrowUpRight}</a>
              </div>
            </article>

            <article class="project-editorial" data-reveal>
              <div>
                <div class="project-top">
                  <span class="eyebrow">Latest journal entry</span>
                  <span class="journal-date">${escapeHtml(latest.displayDate)}</span>
                </div>
                <h2 class="project-title" style="font-size:1.55rem;">${escapeHtml(latest.title)}</h2>
                <p class="project-summary">${escapeHtml(latest.excerpt)}</p>
              </div>
              <div class="project-foot">
                <a class="text-link" href="#/journal/${latest.slug}">Read entry ${ICONS.arrowRight}</a>
                <span class="journal-time">${escapeHtml(latest.readTime)} read</span>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function mount(root) {
  const cleanups = [];
  cleanups.push(
    mountCanvasField(root.querySelector("#home-field-mount"), {
      particles: 110,
      label: "INTERACTIVE FIELD · 2D SANDBOX",
    })
  );
  root.querySelectorAll("[data-copy-email]").forEach((btn) => {
    const handler = () => copyEmailToClipboard(btn);
    btn.addEventListener("click", handler);
    cleanups.push(() => btn.removeEventListener("click", handler));
  });
  return () => cleanups.forEach((fn) => fn());
}
