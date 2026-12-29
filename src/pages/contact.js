import { SITE } from "../data/site.js";
import { copyEmailToClipboard } from "../components/shell.js";
import { ICONS, escapeHtml } from "../components/icons.js";

export function render() {
  return `
    <div class="route-view">
      <section class="page-intro">
        <div class="container">
          <span class="eyebrow">Direct Channels</span>
          <h1>Contact</h1>
          <p class="lead">
            Always happy to talk about software experiments, AI/ML coursework, interactive interfaces, aviation, or interesting projects to learn from.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="contact-channels">
            ${SITE.social
              .map(
                (s) => `
                  <a class="channel-row" href="${s.url}" target="_blank" rel="noopener noreferrer">
                    <span class="channel-label">${escapeHtml(s.label)}</span>
                    <div>
                      <div class="channel-value">${escapeHtml(s.handle)}</div>
                      <div class="channel-note">${escapeHtml(s.note)}</div>
                    </div>
                    <span aria-hidden="true">${ICONS.arrowUpRight}</span>
                  </a>
                `
              )
              .join("")}

            <div class="channel-row">
              <span class="channel-label">Email</span>
              <div>
                <a class="channel-value" href="mailto:${escapeHtml(SITE.email)}">${escapeHtml(SITE.email)}</a>
                <div class="channel-note">Best channel for direct messages or collaboration notes</div>
              </div>
              <button class="btn" type="button" data-copy-email>Copy</button>
            </div>
          </div>

          <p class="mono" style="margin-top:2rem;font-size:0.72rem;color:var(--text-muted);">
            All contact links are configured in src/data/site.js.
          </p>
        </div>
      </section>
    </div>
  `;
}

export function mount(root) {
  const cleanups = [];
  root.querySelectorAll("[data-copy-email]").forEach((btn) => {
    const handler = () => copyEmailToClipboard(btn);
    btn.addEventListener("click", handler);
    cleanups.push(() => btn.removeEventListener("click", handler));
  });
  return () => cleanups.forEach((fn) => fn());
}
