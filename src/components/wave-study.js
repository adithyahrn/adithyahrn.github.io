/**
 * Original procedural sine-wave interference study for Visual Experimentation.
 */
export function mountWaveStudy(container) {
  if (!container) return () => {};

  let freq = 4;
  let phase = 0.8;

  container.innerHTML = `
    <canvas class="synth-scope" style="height:130px;width:100%;" width="560" height="130" aria-label="Interactive wave interference canvas"></canvas>
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:0.9rem;margin-top:0.85rem;">
      <div class="slider-control" style="margin:0;">
        <label for="wv-freq"><span>Harmonics</span><span class="mono" data-freq-val>${freq}</span></label>
        <input id="wv-freq" type="range" min="1" max="10" step="1" value="${freq}">
      </div>
      <div class="slider-control" style="margin:0;">
        <label for="wv-phase"><span>Phase Shift</span><span class="mono" data-phase-val>${phase.toFixed(1)}</span></label>
        <input id="wv-phase" type="range" min="0" max="6.28" step="0.1" value="${phase}">
      </div>
    </div>
  `;

  const canvas = container.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const freqInput = container.querySelector("#wv-freq");
  const phaseInput = container.querySelector("#wv-phase");
  const freqVal = container.querySelector("[data-freq-val]");
  const phaseVal = container.querySelector("[data-phase-val]");

  function draw() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.fillStyle = "#090a0c";
    ctx.fillRect(0, 0, w, h);

    const lines = 5;
    for (let l = 0; l < lines; l++) {
      const alpha = l === 2 ? 0.95 : 0.22 + l * 0.08;
      ctx.strokeStyle = l === 2 ? "#D9F24E" : `rgba(240, 236, 227, ${alpha})`;
      ctx.lineWidth = l === 2 ? 1.8 : 1;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const t = (x / w) * Math.PI * 2;
        const y =
          h / 2 +
          Math.sin(t * freq + phase + l * 0.32) * 24 +
          Math.cos(t * (freq * 0.5) - phase * 0.7 + l * 0.45) * 14;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  }

  freqInput.addEventListener("input", () => {
    freq = Number(freqInput.value);
    freqVal.textContent = String(freq);
    draw();
  });

  phaseInput.addEventListener("input", () => {
    phase = Number(phaseInput.value);
    phaseVal.textContent = phase.toFixed(1);
    draw();
  });

  draw();
  return () => {};
}
