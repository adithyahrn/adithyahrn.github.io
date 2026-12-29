import { SITE } from "../data/site.js";
import { ICONS, escapeHtml } from "../components/icons.js";

export function render() {
  return `
    <div class="route-view">
      <section class="page-intro">
        <div class="container">
          <span class="eyebrow">Personal Profile</span>
          <h1>About</h1>
          <p class="lead">
            I am an engineering student pursuing Computer Science with a specialization in Artificial Intelligence and Machine Learning — still early in the journey, curious about how systems behave, and committed to getting better through real projects.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container about-layout">
          <div class="prose">
            <p>
              This website is a working notebook rather than a finished résumé. I am not an established engineer or AI researcher yet — I am a student building foundational instincts across programming, mathematics, graphics, operating systems, and human-computer interaction.
            </p>
            <p>
              Most of my real learning happens when I take an idea that genuinely interests me — like a touch-sensitive fluid simulation on Android — and follow it through the unglamorous parts: device compatibility bugs, state management, layout rhythm, and writing documentation that actually reflects what exists.
            </p>
            <p>
              Outside software, my attention is drawn to <strong>aviation</strong> and <strong>music</strong>. Both reward the same traits I admire in engineering: precision without unnecessary complexity, thoughtful feedback, and calm composure under constraints.
            </p>
            <p>
              Over the rest of my degree, I plan to keep growing this site with new builds, honest retrospectives in the journal, and experiments in AI/ML, interactive tools, and systems design.
            </p>

            <div class="hero-actions" style="margin-top:2rem;">
              <a class="btn btn--primary" href="#/projects">Browse projects ${ICONS.arrowRight}</a>
              <a class="btn" href="#/off-duty">Visit Off-Duty</a>
            </div>
          </div>

          <aside class="fact-table" aria-label="Snapshot">
            <div class="fact-row">
              <span class="fact-label">Focus</span>
              <span class="fact-val">BTech Computer Science (AI &amp; ML)</span>
            </div>
            <div class="fact-row">
              <span class="fact-label">Location</span>
              <span class="fact-val">${escapeHtml(SITE.location)}</span>
            </div>
            <div class="fact-row">
              <span class="fact-label">Currently Shipping</span>
              <span class="fact-val">FluidWorks (Android + Web PWA)</span>
            </div>
            <div class="fact-row">
              <span class="fact-label">Exploring Next</span>
              <span class="fact-val">OcusFocus, Dreamwork &amp; ATLAS concepts</span>
            </div>
            <div class="fact-row">
              <span class="fact-label">Interests</span>
              <span class="fact-val">Aviation, flight sim, keyboards, sound, OS &amp; hardware</span>
            </div>
          </aside>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="eyebrow">Working Notes</span>
              <h2 class="section-title">Approach to learning.</h2>
            </div>
          </div>

          <div class="principles-grid">
            <article class="principle-cell" data-reveal>
              <span class="mono" style="font-size:0.7rem;color:var(--accent);">01</span>
              <h3>Build to understand</h3>
              <p>Theory clicks faster once you implement a small version, hit a real edge case, and trace why it broke.</p>
            </article>
            <article class="principle-cell" data-reveal>
              <span class="mono" style="font-size:0.7rem;color:var(--accent);">02</span>
              <h3>Keep claims honest</h3>
              <p>Separate working code from early concepts. Progress is more interesting when documented accurately.</p>
            </article>
            <article class="principle-cell" data-reveal>
              <span class="mono" style="font-size:0.7rem;color:var(--accent);">03</span>
              <h3>Design for calm clarity</h3>
              <p>Whether it is a cockpit display or a focus app, remove noise so the important signal stays legible.</p>
            </article>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function mount() {
  return () => {};
}
