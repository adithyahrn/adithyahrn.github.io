import { JOURNAL_ENTRIES, JOURNAL_CATEGORIES } from "../data/journal.js";
import { ICONS, escapeHtml } from "../components/icons.js";

function renderBlock(block) {
  if (block.type === "h2") return `<h2>${escapeHtml(block.text)}</h2>`;
  if (block.type === "quote") return `<blockquote>${escapeHtml(block.text)}</blockquote>`;
  if (block.type === "ul") {
    return `<ul>${block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }
  return `<p>${escapeHtml(block.text)}</p>`;
}

function renderEntryDetail(slug) {
  const entry = JOURNAL_ENTRIES.find((e) => e.slug === slug);
  if (!entry) {
    return `
      <div class="route-view">
        <section class="page-intro">
          <div class="container">
            <span class="eyebrow eyebrow--muted">Not found</span>
            <h1>Entry not found.</h1>
            <p class="lead">Add or edit journal entries inside <code>src/data/journal.js</code>.</p>
            <div style="margin-top:1.75rem;">
              <a class="btn" href="#/journal">${ICONS.arrowLeft} Back to journal</a>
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
            <a class="text-link" href="#/journal">${ICONS.arrowLeft} All entries</a>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem 1.25rem;align-items:center;">
            <span class="eyebrow">${escapeHtml(entry.category)}</span>
            <span class="journal-date">${escapeHtml(entry.displayDate)}</span>
            <span class="journal-time">${escapeHtml(entry.readTime)} read</span>
          </div>
          <h1 style="max-width:22ch;">${escapeHtml(entry.title)}</h1>
          <p class="lead">${escapeHtml(entry.excerpt)}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <article class="article-body">
            ${entry.body.map(renderBlock).join("")}
          </article>
          <div class="tag-row" style="margin-top:2rem;">
            ${entry.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </div>
      </section>
    </div>
  `;
}

export function render(slug) {
  if (slug) return renderEntryDetail(slug);

  return `
    <div class="route-view">
      <section class="page-intro">
        <div class="container">
          <span class="eyebrow">Engineering Log</span>
          <h1>Journal</h1>
          <p class="lead">
            Field notes on what I am learning, technical experiments, problems encountered, and small discoveries along the way. To publish a new entry, add one object to <code>src/data/journal.js</code>.
          </p>
          <div class="filter-bar" style="margin-top:1.75rem;" role="group" aria-label="Filter journal entries">
            ${JOURNAL_CATEGORIES.map(
              (cat, i) =>
                `<button type="button" class="filter-btn" data-jfilter="${escapeHtml(cat)}" aria-pressed="${i === 0 ? "true" : "false"}">${escapeHtml(cat)}</button>`
            ).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="journal-table">
            ${JOURNAL_ENTRIES.map(
              (entry) => `
                <a class="journal-row" href="#/journal/${entry.slug}" data-jcat="${escapeHtml(entry.category)}">
                  <span class="journal-date">${escapeHtml(entry.displayDate)}</span>
                  <span class="journal-cat">${escapeHtml(entry.category)}</span>
                  <div>
                    <div class="journal-title">${escapeHtml(entry.title)}</div>
                    <p class="journal-excerpt">${escapeHtml(entry.excerpt)}</p>
                  </div>
                  <span class="journal-time">${escapeHtml(entry.readTime)}</span>
                </a>
              `
            ).join("")}
          </div>
        </div>
      </section>
    </div>
  `;
}

export function mount(root, slug) {
  if (slug) return () => {};

  const buttons = Array.from(root.querySelectorAll("[data-jfilter]"));
  const rows = Array.from(root.querySelectorAll("[data-jcat]"));
  const cleanups = [];

  buttons.forEach((btn) => {
    const onClick = () => {
      const cat = btn.dataset.jfilter;
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      rows.forEach((row) => {
        row.style.display = cat === "All" || row.dataset.jcat === cat ? "" : "none";
      });
    };
    btn.addEventListener("click", onClick);
    cleanups.push(() => btn.removeEventListener("click", onClick));
  });

  return () => cleanups.forEach((fn) => fn());
}
