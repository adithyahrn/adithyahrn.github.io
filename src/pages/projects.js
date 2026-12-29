import { PROJECTS, PROJECT_CATEGORIES } from "../data/projects.js";
import { mountCanvasField } from "../components/canvas-field.js";
import { ICONS, escapeHtml } from "../components/icons.js";

function statusClass(tone) {
  if (tone === "active") return "status--active";
  if (tone === "dev") return "status--dev";
  if (tone === "concept") return "status--concept";
  return "status--planned";
}

function renderListCard(p) {
  if (p.layout === "feature") {
    return `
      <article class="project-feature" data-cat="${escapeHtml(p.category)}">
        <div class="project-feature-body">
          <div>
            <div class="project-top">
              <span class="eyebrow">${escapeHtml(p.index)} · ${escapeHtml(p.category)}</span>
              <span class="status ${statusClass(p.statusTone)}">${escapeHtml(p.status)}</span>
            </div>
            <h2 class="project-title">${escapeHtml(p.name)}</h2>
            ${p.formerName ? `<p class="mono" style="margin-top:0.3rem;font-size:0.72rem;color:var(--text-muted);">${escapeHtml(p.formerName)}</p>` : ""}
            <p class="project-summary">${escapeHtml(p.summary)}</p>
            <div class="tag-row" style="margin-top:1.15rem;">
              ${p.stack.slice(0, 5).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
          </div>
          <div class="project-foot">
            <a class="btn btn--primary" href="#/projects/${p.slug}">Project breakdown ${ICONS.arrowRight}</a>
            ${p.repoUrl ? `<a class="text-link" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">Repository ${ICONS.arrowUpRight}</a>` : ""}
          </div>
        </div>
        <div class="project-feature-visual" id="projects-fluid-mount"></div>
      </article>
    `;
  }

  if (p.layout === "blueprint") {
    return `
      <article class="project-blueprint" data-cat="${escapeHtml(p.category)}">
        <div>
          <div class="project-top">
            <span class="eyebrow eyebrow--muted">${escapeHtml(p.index)} · ${escapeHtml(p.category)}</span>
            <span class="status ${statusClass(p.statusTone)}">${escapeHtml(p.status)}</span>
          </div>
          <h2 class="project-title">${escapeHtml(p.name)}</h2>
          <p class="project-summary">${escapeHtml(p.summary)}</p>
          <div class="project-foot" style="margin-top:1.35rem;">
            <a class="text-link" href="#/projects/${p.slug}">View concept notes ${ICONS.arrowRight}</a>
            <span class="mono" style="font-size:0.7rem;color:var(--text-muted);">No public repo yet</span>
          </div>
        </div>
        <div class="split-matrix">
          <div>
            <h4>Current</h4>
            <ul>${(p.implemented || []).map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
          </div>
          <div>
            <h4>Planned</h4>
            <ul>${(p.planned || []).map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
          </div>
        </div>
      </article>
    `;
  }

  return `
    <article class="project-editorial" data-cat="${escapeHtml(p.category)}">
      <div>
        <div class="project-top">
          <span class="eyebrow eyebrow--muted">${escapeHtml(p.index)} · ${escapeHtml(p.category)}</span>
          <span class="status ${statusClass(p.statusTone)}">${escapeHtml(p.status)}</span>
        </div>
        <h2 class="project-title">${escapeHtml(p.name)}</h2>
        <p class="project-summary">${escapeHtml(p.summary)}</p>
      </div>
      <div class="project-foot">
        <a class="text-link" href="#/projects/${p.slug}">Open details ${ICONS.arrowRight}</a>
        ${
          p.repoUrl
            ? `<a class="text-link" href="${p.repoUrl}" target="_blank" rel="noopener noreferrer">Repo ${ICONS.arrowUpRight}</a>`
            : `<span class="mono" style="font-size:0.7rem;color:var(--text-muted);">Private / Unreleased</span>`
        }
      </div>
    </article>
  `;
}

function renderDetail(slug) {
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) {
    return `
      <div class="route-view">
        <section class="page-intro">
          <div class="container">
            <span class="eyebrow eyebrow--muted">Not found</span>
            <h1>Project not found.</h1>
            <p class="lead">That project slug doesn't exist in <code>src/data/projects.js</code>.</p>
            <div style="margin-top:1.75rem;">
              <a class="btn" href="#/projects">${ICONS.arrowLeft} Back to projects</a>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  return `
    <div class="route-view">
      <section class="page-intro">
        <div class="container">
          <div style="margin-bottom:1.25rem;">
            <a class="text-link" href="#/projects">${ICONS.arrowLeft} All projects</a>
          </div>
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.75rem;">
            <span class="eyebrow">${escapeHtml(project.index)} · ${escapeHtml(project.category)}</span>
            <span class="status ${statusClass(project.statusTone)}">${escapeHtml(project.status)}</span>
          </div>
          <h1>${escapeHtml(project.name)}</h1>
          <p class="lead">${escapeHtml(project.summary)}</p>
          <div class="hero-actions">
            ${
              project.repoUrl
                ? `<a class="btn btn--primary" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub repository ${ICONS.arrowUpRight}</a>`
                : `<span class="btn btn--ghost" aria-disabled="true">No public repository yet</span>`
            }
            ${
              project.demoUrl
                ? `<a class="btn" href="${project.demoUrl}" target="_blank" rel="noopener noreferrer">Live demo ${ICONS.arrowUpRight}</a>`
                : ""
            }
          </div>
        </div>
      </section>

      <div class="container">
        <div class="detail-meta-strip">
          <div class="detail-meta-cell">
            <div class="detail-meta-label">Status</div>
            <div class="detail-meta-value">${escapeHtml(project.status)}</div>
          </div>
          <div class="detail-meta-cell">
            <div class="detail-meta-label">Category</div>
            <div class="detail-meta-value">${escapeHtml(project.category)}</div>
          </div>
          <div class="detail-meta-cell">
            <div class="detail-meta-label">Timeline</div>
            <div class="detail-meta-value">${escapeHtml(project.timeframe)}</div>
          </div>
          ${
            project.formerName
              ? `<div class="detail-meta-cell"><div class="detail-meta-label">History</div><div class="detail-meta-value">${escapeHtml(project.formerName)}</div></div>`
              : ""
          }
        </div>

        <div class="detail-grid">
          <div>
            ${
              project.hasInteractivePreview
                ? `<div class="detail-block"><div id="detail-fluid-mount"></div><p class="mono" style="margin-top:0.65rem;font-size:0.7rem;color:var(--text-muted);">${escapeHtml(project.demoNote)}</p></div>`
                : `<div class="detail-block"><h2>Demo &amp; Screenshots</h2><p class="prose">${escapeHtml(project.screenshotNote)}</p></div>`
            }

            <div class="detail-block">
              <h2>Overview</h2>
              <div class="prose">
                ${project.overview.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}
              </div>
            </div>

            <div class="detail-block">
              <h2>Objectives</h2>
              <ul class="detail-list">
                ${project.objectives.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </div>

            <div class="detail-block">
              <h2>Key Details &amp; Scope</h2>
              <ul class="detail-list">
                ${project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </div>

            ${
              project.implemented || project.planned
                ? `
                  <div class="detail-block">
                    <h2>Implemented vs Planned</h2>
                    <div class="split-matrix">
                      <div>
                        <h4>Implemented today</h4>
                        <ul>${(project.implemented || []).map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
                      </div>
                      <div>
                        <h4>Planned next</h4>
                        <ul>${(project.planned || []).map((i) => `<li>${escapeHtml(i)}</li>`).join("")}</ul>
                      </div>
                    </div>
                  </div>
                `
                : ""
            }

            <div class="detail-block">
              <h2>Technical Challenges</h2>
              <ul class="detail-list">
                ${project.challenges.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </div>

            ${
              project.evolution
                ? `
                  <div class="detail-block">
                    <h2>Evolution</h2>
                    <div class="fact-table">
                      ${project.evolution
                        .map(
                          (ev) => `
                            <div class="fact-row">
                              <span class="fact-label">${escapeHtml(ev.version)}</span>
                              <span class="fact-val" style="color:var(--text-secondary);">${escapeHtml(ev.note)}</span>
                            </div>
                          `
                        )
                        .join("")}
                    </div>
                  </div>
                `
                : ""
            }
          </div>

          <aside class="detail-sidebar">
            <div class="spec-card">
              <h3>Technology Stack</h3>
              <div class="tag-row">
                ${project.stack.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>

            ${
              project.architecture
                ? `
                  <div class="spec-card">
                    <h3>Repository Architecture</h3>
                    <div class="arch-flow">
                      ${project.architecture
                        .map(
                          (node) => `
                            <div class="arch-node">
                              ${escapeHtml(node.module)}
                              <span>${escapeHtml(node.role)}</span>
                            </div>
                          `
                        )
                        .join("")}
                    </div>
                  </div>
                `
                : ""
            }

            <div class="spec-card">
              <h3>Media &amp; Verification Note</h3>
              <p style="font-size:0.86rem;color:var(--text-secondary);line-height:1.6;">
                ${escapeHtml(project.screenshotNote)}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  `;
}

export function render(slug) {
  if (slug) return renderDetail(slug);

  const feature = PROJECTS.filter((p) => p.layout === "feature");
  const pair = PROJECTS.filter((p) => p.layout === "pair");
  const blueprints = PROJECTS.filter((p) => p.layout === "blueprint");

  return `
    <div class="route-view">
      <section class="page-intro">
        <div class="container">
          <span class="eyebrow">Selected &amp; Ongoing Work</span>
          <h1>Projects</h1>
          <p class="lead">
            A living index of what I have shipped, what is actively evolving, and what is still at the concept stage. Planned ideas are clearly separated from implemented code.
          </p>
          <div class="filter-bar" style="margin-top:1.75rem;" role="group" aria-label="Filter projects by category">
            ${PROJECT_CATEGORIES.map(
              (cat, i) =>
                `<button type="button" class="filter-btn" data-filter="${escapeHtml(cat)}" aria-pressed="${i === 0 ? "true" : "false"}">${escapeHtml(cat)}</button>`
            ).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="showcase-layout" id="projects-grid">
            ${feature.map(renderListCard).join("")}
            <div class="project-pair" data-pair-wrap>
              ${pair.map(renderListCard).join("")}
            </div>
            ${blueprints.map(renderListCard).join("")}
          </div>
        </div>
      </section>
    </div>
  `;
}

export function mount(root, slug) {
  const cleanups = [];

  if (slug) {
    const mountTarget = root.querySelector("#detail-fluid-mount");
    if (mountTarget) {
      cleanups.push(
        mountCanvasField(mountTarget, {
          particles: 145,
          label: "FLUIDWORKS · 2D BROWSER APPROXIMATION",
          tall: true,
        })
      );
    }
    return () => cleanups.forEach((fn) => fn());
  }

  const fluidMount = root.querySelector("#projects-fluid-mount");
  if (fluidMount) {
    cleanups.push(
      mountCanvasField(fluidMount, {
        particles: 100,
        label: "2D PREVIEW · NOT GLES 3.0",
      })
    );
  }

  const filterBtns = Array.from(root.querySelectorAll("[data-filter]"));
  const cards = Array.from(root.querySelectorAll("[data-cat]"));
  const pairWrap = root.querySelector("[data-pair-wrap]");

  filterBtns.forEach((btn) => {
    const onClick = () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      cards.forEach((card) => {
        const show = cat === "All" || card.dataset.cat === cat;
        card.style.display = show ? "" : "none";
      });
      if (pairWrap) {
        const visibleInPair = Array.from(pairWrap.querySelectorAll("[data-cat]")).some(
          (c) => c.style.display !== "none"
        );
        pairWrap.style.display = visibleInPair ? "" : "none";
      }
    };
    btn.addEventListener("click", onClick);
    cleanups.push(() => btn.removeEventListener("click", onClick));
  });

  return () => cleanups.forEach((fn) => fn());
}
