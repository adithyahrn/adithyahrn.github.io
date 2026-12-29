/**
 * Minimalist playable Web Audio 1-octave keyboard with live waveform scope.
 * Click keys or press A S D F G H J K on desktop.
 */
const NOTES = [
  { note: "C4", freq: 261.63, key: "a" },
  { note: "D4", freq: 293.66, key: "s" },
  { note: "E4", freq: 329.63, key: "d" },
  { note: "F4", freq: 349.23, key: "f" },
  { note: "G4", freq: 392.0, key: "g" },
  { note: "A4", freq: 440.0, key: "h" },
  { note: "B4", freq: 493.88, key: "j" },
  { note: "C5", freq: 523.25, key: "k" },
];

export function mountAudioSynth(container) {
  if (!container) return () => {};

  let audioCtx = null;
  let analyser = null;
  let waveform = "triangle";
  let rafId = null;

  container.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.6rem;margin-bottom:0.65rem;">
      <div class="field-modes" role="group" aria-label="Oscillator waveform">
        <button type="button" class="mini-btn" data-wave="sine" aria-pressed="false">Sine</button>
        <button type="button" class="mini-btn" data-wave="triangle" aria-pressed="true">Triangle</button>
        <button type="button" class="mini-btn" data-wave="sawtooth" aria-pressed="false">Saw</button>
      </div>
      <span class="field-readout" data-note>Tap keys or press A–K</span>
    </div>
    <canvas class="synth-scope" width="520" height="68" aria-label="Audio waveform oscilloscope"></canvas>
    <div class="keyboard" role="group" aria-label="Playable keyboard notes" style="margin-top:0.65rem;">
      ${NOTES.map(
        (n) => `
          <button type="button" class="key" data-freq="${n.freq}" data-note="${n.note}" data-key="${n.key}">
            <span>${n.note}</span>
            <span class="kb-hint">${n.key.toUpperCase()}</span>
          </button>
        `
      ).join("")}
    </div>
  `;

  const scope = container.querySelector(".synth-scope");
  const sCtx = scope.getContext("2d");
  const noteLabel = container.querySelector("[data-note]");
  const keys = Array.from(container.querySelectorAll(".key"));

  function drawIdleLine() {
    sCtx.fillStyle = "#090a0c";
    sCtx.fillRect(0, 0, scope.width, scope.height);
    sCtx.strokeStyle = "rgba(217, 242, 78, 0.35)";
    sCtx.lineWidth = 1.5;
    sCtx.beginPath();
    sCtx.moveTo(0, scope.height / 2);
    sCtx.lineTo(scope.width, scope.height / 2);
    sCtx.stroke();
  }

  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      audioCtx = new AC();
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyser.connect(audioCtx.destination);
      drawScope();
    }
    if (audioCtx.state === "suspended") audioCtx.resume();
    return true;
  }

  function drawScope() {
    if (!analyser) return;
    const buffer = new Uint8Array(analyser.frequencyBinCount);
    analyser.getByteTimeDomainData(buffer);

    sCtx.fillStyle = "#090a0c";
    sCtx.fillRect(0, 0, scope.width, scope.height);
    sCtx.strokeStyle = "#D9F24E";
    sCtx.lineWidth = 1.75;
    sCtx.beginPath();

    const slice = scope.width / buffer.length;
    for (let i = 0; i < buffer.length; i++) {
      const v = buffer[i] / 128;
      const y = (v * scope.height) / 2;
      if (i === 0) sCtx.moveTo(0, y);
      else sCtx.lineTo(i * slice, y);
    }
    sCtx.stroke();
    rafId = requestAnimationFrame(drawScope);
  }

  function playNote(btn) {
    if (!btn || !ensureAudio()) return;
    const freq = Number(btn.dataset.freq);
    const label = btn.dataset.note;
    noteLabel.textContent = `${label} · ${Math.round(freq)} Hz · ${waveform}`;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = waveform;
    osc.frequency.value = freq;

    const now = audioCtx.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);

    osc.connect(gain);
    gain.connect(analyser);
    osc.start(now);
    osc.stop(now + 0.58);

    btn.classList.add("is-down");
    setTimeout(() => btn.classList.remove("is-down"), 180);
  }

  keys.forEach((btn) => {
    btn.addEventListener("pointerdown", () => playNote(btn));
  });

  container.querySelectorAll("[data-wave]").forEach((btn) => {
    btn.addEventListener("click", () => {
      waveform = btn.dataset.wave;
      container.querySelectorAll("[data-wave]").forEach((b) =>
        b.setAttribute("aria-pressed", String(b === btn))
      );
    });
  });

  const onKeyDown = (e) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    const btn = keys.find((k) => k.dataset.key === e.key.toLowerCase());
    if (btn) playNote(btn);
  };
  document.addEventListener("keydown", onKeyDown);

  drawIdleLine();

  return () => {
    document.removeEventListener("keydown", onKeyDown);
    if (rafId !== null) cancelAnimationFrame(rafId);
    if (audioCtx) audioCtx.close().catch(() => {});
  };
}
