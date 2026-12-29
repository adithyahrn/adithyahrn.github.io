/**
 * Interests / Off-Duty topics.
 * All visuals are original interactive SVG/Canvas instruments — zero copyrighted imagery.
 */
export const OFFDUTY_TOPICS = {
  aviation: {
    title: "Aviation & Aircraft",
    subtitle: "Physics, redundancy, and glass cockpit clarity",
    description:
      "I am fascinated by how aircraft turn aerodynamics, propulsion, and human composure into reliable everyday travel. Glass cockpits are especially interesting from an interface design perspective: high-contrast typography, zero decoration, and clear spatial orientation when it matters most.",
    notes: [
      "Laminar flow, wing geometry, and control surfaces shaped purely by physics.",
      "Instrument hierarchy: attitude indicators, heading bugs, and energy management.",
      "Global air traffic coordination across sectors and weather systems.",
    ],
  },
  flightSim: {
    title: "Flight Simulation",
    subtitle: "Procedures, systems thinking, and spatial awareness",
    description:
      "Flight simulation combines checklists, navigation, weather reading, and instrument scans into one focused loop. The interactive attitude indicator above lets you drag directly on the dial (or use the sliders) to pitch and bank an original vector horizon.",
  },
  music: {
    title: "Music & Keyboard",
    subtitle: "Playable Web Audio sketchpad + listening rotation",
    description:
      "Music keeps long building sessions moving. Outside listening across EDM, orchestral scores, hip-hop, pop, and rock, I enjoy exploring keyboards and basic sound synthesis — waveforms, envelopes, and how harmonic texture changes mood.",
    genres: [
      { id: "edm", label: "EDM", note: "Forward momentum for active coding and late-night iteration." },
      { id: "orch", label: "Orchestral", note: "Cinematic scale when thinking through architecture or maths." },
      { id: "hiphop", label: "Hip-Hop", note: "Steady groove and rhythm when knocking out bug fixes." },
      { id: "pop", label: "Pop", note: "Clean production and bright resets between deep sessions." },
      { id: "rock", label: "Rock", note: "Raw energy when silence starts feeling too slow." },
    ],
  },
  hardware: {
    title: "Technology, OS & Hardware",
    subtitle: "How software actually meets silicon and screens",
    description:
      "I enjoy digging into operating systems, mobile GPUs, input latency, and display refresh rates. Building FluidWorks reinforced how rewarding it is to work close to graphics APIs and respect hardware constraints instead of assuming infinite compute.",
  },
  visuals: {
    title: "Visual Experimentation",
    subtitle: "Procedural geometry & interference patterns",
    description:
      "Small mathematical functions can produce surprisingly calm visual structures. Tweak the frequency and phase controls on the interference study to see how simple sine waves interact in real time.",
  },
};
