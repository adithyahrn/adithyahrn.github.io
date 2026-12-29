import { OFFDUTY_TOPICS } from "../data/offduty.js";
import { SITE } from "../data/site.js";
import { mountFlightInstrument } from "../components/flight-instrument.js";
import { mountAudioSynth } from "../components/audio-synth.js";
import { mountWaveStudy } from "../components/wave-study.js";
import { ICONS, escapeHtml } from "../components/icons.js";

export function render() {
  const { aviation, flightSim, music, hardware, visuals } = OFFDUTY_TOPICS;
  const spotify = SITE.social.find((s) => s.id === "spotify");

  return `
    <div class="route-view">
      <section class="page-intro">
        <div class="container">
          <span class="eyebrow">Beyond Programming</span>
          <h1>Off-Duty</h1>
          <p class="lead">
            Original interactive studies built around the things I spend time thinking about away from coursework — aviation instruments, sound synthesis, hardware constraints, and simple procedural visuals.
          </p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="offduty-grid">
            <article class="instrument-card od-span-7" data-reveal>
              <div>
                <span class="eyebrow">Instrument 01 · Interactive</span>
                <h2 style="margin-top:0.55rem;">${escapeHtml(aviation.title)}</h2>
                <p style="margin-top:0.5rem;">${escapeHtml(aviation.description)}</p>
              </div>
              <div id="flight-instrument-mount"></div>
              <ul class="detail-list" style="font-size:0.88rem;">
                ${aviation.notes.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
              </ul>
            </article>

            <article class="instrument-card od-span-5" data-reveal>
              <div>
                <span class="eyebrow eyebrow--muted">Systems &amp; Sim</span>
                <h2 style="margin-top:0.55rem;">${escapeHtml(flightSim.title)}</h2>
                <p style="margin-top:0.5rem;">${escapeHtml(flightSim.description)}</p>
              </div>

              <div style="border-top:1px solid var(--line);padding-top:1.15rem;margin-top:auto;">
                <span class="eyebrow eyebrow--muted">Silicon &amp; OS</span>
                <h3 style="margin-top:0.55rem;font-size:1.2rem;">${escapeHtml(hardware.title)}</h3>
                <p style="margin-top:0.4rem;">${escapeHtml(hardware.description)}</p>
              </div>
            </article>

            <article class="instrument-card od-span-7" data-reveal>
              <div>
                <span class="eyebrow">Instrument 02 · Web Audio</span>
                <h2 style="margin-top:0.55rem;">${escapeHtml(music.title)}</h2>
                <p style="margin-top:0.5rem;">${escapeHtml(music.description)}</p>
              </div>

              <div id="audio-synth-mount"></div>

              <div style="border-top:1px solid var(--line);padding-top:1rem;">
                <div class="filter-bar" role="group" aria-label="Listening genres">
                  ${music.genres
                    .map(
                      (g, i) =>
                        `<button type="button" class="filter-btn" data-genre="${g.id}" aria-pressed="${i === 0 ? "true" : "false"}">${escapeHtml(g.label)}</button>`
                    )
                    .join("")}
                </div>
                <p id="genre-note" style="margin-top:0.75rem;font-size:0.88rem;color:var(--text-secondary);">
                  ${escapeHtml(music.genres[0].note)}
                </p>
                ${
                  spotify
                    ? `<div style="margin-top:0.85rem;"><a class="text-link" href="${spotify.url}" target="_blank" rel="noopener noreferrer">Open Spotify profile ${ICONS.arrowUpRight}</a></div>`
                    : ""
                }
              </div>
            </article>

            <article class="instrument-card od-span-5" data-reveal>
              <div>
                <span class="eyebrow">Instrument 03 · Procedural</span>
                <h2 style="margin-top:0.55rem;">${escapeHtml(visuals.title)}</h2>
                <p style="margin-top:0.5rem;">${escapeHtml(visuals.description)}</p>
              </div>
              <div id="wave-study-mount"></div>
            </article>
          </div>
        </div>
      </section>
    </div>
  `;
}

export function mount(root) {
  const cleanups = [
    mountFlightInstrument(root.querySelector("#flight-instrument-mount")),
    mountAudioSynth(root.querySelector("#audio-synth-mount")),
    mountWaveStudy(root.querySelector("#wave-study-mount")),
  ];

  const noteEl = root.querySelector("#genre-note");
  const buttons = Array.from(root.querySelectorAll("[data-genre]"));
  buttons.forEach((btn) => {
    const onClick = () => {
      const g = OFFDUTY_TOPICS.music.genres.find((item) => item.id === btn.dataset.genre);
      if (!g) return;
      buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      if (noteEl) noteEl.textContent = g.note;
    };
    btn.addEventListener("click", onClick);
    cleanups.push(() => btn.removeEventListener("click", onClick));
  });

  return () => cleanups.forEach((fn) => fn());
}
