/**
 * Original interactive SVG Artificial Horizon (Attitude Indicator).
 * Drag directly on the dial or adjust pitch/bank sliders.
 */
export function mountFlightInstrument(container) {
  if (!container) return () => {};

  let pitch = 4;
  let roll = -8;
  let dragging = false;
  let startX = 0;
  let startY = 0;
  let startPitch = 0;
  let startRoll = 0;

  container.innerHTML = `
    <div class="horizon-stage">
      <div class="horizon-dial" data-dial role="img" aria-label="Interactive artificial horizon instrument">
        <svg viewBox="0 0 220 220" width="220" height="220">
          <defs>
            <clipPath id="ah-clip">
              <circle cx="110" cy="110" r="106"/>
            </clipPath>
          </defs>
          <g clip-path="url(#ah-clip)">
            <g data-horizon>
              <rect x="-120" y="-180" width="460" height="290" fill="#17202B"/>
              <rect x="-120" y="110" width="460" height="290" fill="#1C1A16"/>
              <line x1="-120" y1="110" x2="340" y2="110" stroke="#F0ECE3" stroke-width="1.5"/>
              <g stroke="#F0ECE3" stroke-opacity="0.55" stroke-width="1">
                <line x1="88" y1="88" x2="132" y2="88"/>
                <line x1="96" y1="66" x2="124" y2="66"/>
                <line x1="88" y1="132" x2="132" y2="132"/>
                <line x1="96" y1="154" x2="124" y2="154"/>
              </g>
            </g>
          </g>
          <!-- Outer bank ticks -->
          <g stroke="#A1A5AE" stroke-opacity="0.45" stroke-width="1">
            <line x1="110" y1="8" x2="110" y2="19"/>
            <line x1="59" y1="22" x2="64" y2="30"/>
            <line x1="161" y1="22" x2="156" y2="30"/>
            <line x1="22" y1="59" x2="30" y2="64"/>
            <line x1="198" y1="59" x2="190" y2="64"/>
          </g>
          <!-- Fixed aircraft reference symbol -->
          <g stroke="#D9F24E" stroke-width="2.2" stroke-linecap="round">
            <line x1="68" y1="110" x2="94" y2="110"/>
            <line x1="94" y1="110" x2="94" y2="117"/>
            <line x1="126" y1="110" x2="152" y2="110"/>
            <line x1="126" y1="110" x2="126" y2="117"/>
            <circle cx="110" cy="110" r="2.2" fill="#D9F24E"/>
          </g>
        </svg>
      </div>

      <div>
        <div class="slider-control">
          <label for="ah-pitch"><span>Pitch</span><span class="mono" data-pitch-val>${pitch}°</span></label>
          <input id="ah-pitch" type="range" min="-25" max="25" value="${pitch}">
        </div>
        <div class="slider-control">
          <label for="ah-roll"><span>Bank</span><span class="mono" data-roll-val>${roll}°</span></label>
          <input id="ah-roll" type="range" min="-45" max="45" value="${roll}">
        </div>
        <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;margin-top:0.5rem;">
          <button type="button" class="mini-btn" data-reset>Level wings</button>
          <span class="field-readout">Drag dial or use sliders</span>
        </div>
      </div>
    </div>
  `;

  const horizon = container.querySelector("[data-horizon]");
  const dial = container.querySelector("[data-dial]");
  const pitchInput = container.querySelector("#ah-pitch");
  const rollInput = container.querySelector("#ah-roll");
  const pitchVal = container.querySelector("[data-pitch-val]");
  const rollVal = container.querySelector("[data-roll-val]");

  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  function update() {
    const py = pitch * 2.1;
    horizon.setAttribute("transform", `rotate(${-roll} 110 110) translate(0 ${py})`);
    pitchInput.value = String(Math.round(pitch));
    rollInput.value = String(Math.round(roll));
    pitchVal.textContent = `${pitch > 0 ? "+" : ""}${Math.round(pitch)}°`;
    rollVal.textContent = `${roll > 0 ? "+" : ""}${Math.round(roll)}°`;
  }

  pitchInput.addEventListener("input", () => {
    pitch = Number(pitchInput.value);
    update();
  });

  rollInput.addEventListener("input", () => {
    roll = Number(rollInput.value);
    update();
  });

  container.querySelector("[data-reset]").addEventListener("click", () => {
    pitch = 0;
    roll = 0;
    update();
  });

  const onDown = (e) => {
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    startPitch = pitch;
    startRoll = roll;
    dial.setPointerCapture?.(e.pointerId);
  };

  const onMove = (e) => {
    if (!dragging) return;
    roll = clamp(startRoll + (e.clientX - startX) * 0.45, -45, 45);
    pitch = clamp(startPitch + (e.clientY - startY) * 0.35, -25, 25);
    update();
  };

  const onUp = () => {
    dragging = false;
  };

  dial.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);

  update();

  return () => {
    dial.removeEventListener("pointerdown", onDown);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
  };
}
