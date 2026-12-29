/**
 * Project catalogue.
 * To add a new project, append an object to `PROJECTS` with a unique `slug`.
 * Every field is verified honestly — never put planned features inside `implemented`.
 */
export const PROJECTS = [
  {
    slug: "fluidworks",
    index: "01",
    name: "FluidWorks",
    formerName: "Formerly Fluidia / Fluids",
    layout: "feature",
    category: "Graphics & Apps",
    status: "Active · v3.0.0",
    statusTone: "active",
    timeframe: "Dec 2026 — Present",
    repoUrl: "https://github.com/adithyahrn/Fluidworks",
    demoUrl: null,
    demoNote: "Android app (OpenGL ES 3.0) + offline iOS/Web PWA folder in the repository. No separate hosted web demo URL yet — try the lightweight 2D canvas approximation embedded here.",
    summary:
      "A touch-sensitive fluid motion and particle simulation app for Android (Java, OpenGL ES 3.0, and Live Wallpaper) paired with an offline iOS/Web PWA companion.",
    overview: [
      "FluidWorks began as an experiment in touch-reactive particles and fluid motion under the name Fluidia (and originally Fluids). It has since grown into v3.0.0 with a full Android edition, an interactive Live Wallpaper service, and a companion 2D web PWA inside the same repository.",
      "The Android edition runs OpenGL ES 3.0 Navier-Stokes fluid shaders (FluidShaders.java and FluidRenderer.java) alongside a CPU/VBO particle engine (ParticleEngine.java). Because mobile GPUs vary widely, the renderer includes an automatic fallback path from GL_RGBA16F to GL_RGBA8 down to VBO-only particles.",
      "Note on fidelity: the interactive preview on this page is a lightweight 2D HTML canvas approximation built specifically for this website — not the full OpenGL ES 3.0 Android shader pipeline.",
    ],
    objectives: [
      "Explore real-time fluid simulation and particle physics directly on mobile hardware.",
      "Build responsive multi-touch interaction modes (Swirl, Dye, Pull, Push, Spin, Wall, Erase, Place).",
      "Keep the interface calm and customisable with built-in presets, JSON import/export, and a hideable UI.",
      "Maintain an offline-ready iOS/Web companion sharing the same colour system and presets.",
    ],
    stack: [
      "Java",
      "OpenGL ES 3.0",
      "GLSL Shaders",
      "Android SDK 35",
      "Live Wallpaper Service",
      "Visualizer Audio API",
      "Web Canvas PWA",
    ],
    highlights: [
      "Dual-mode engine: Fluid Only, Particles Only, or Fluid + Particles (Hybrid).",
      "Particle engine supporting up to 6,000 particles with curl-noise drift, wall/text bounce, and X / Y / Quad / 6× Kaleido symmetry.",
      "Music-reactive waveform mode (v2.9–v3.0): 64-sample capture via Android Visualizer(0) with microphone fallback, plus 5 waveform styles (Ribbon, Circle, Mirror, Spectrum, Drift).",
      "Zen focus timer (v2.8) with 6 dial styles, 9 ambience chips, and custom breath cadence.",
      "26 built-in presets, 7 UI surfaces, 12 curated accents, and JSON preset export/import.",
      "Up to 16 field objects (Emitter, Fan, Vortex CW/CCW, Attractor, Repulsor, Black Hole) plus drawable walls.",
    ],
    evolution: [
      { version: "v2.4.2", note: "Fluidia — Android app + iOS/Web PWA companion committed (Dec 24, 2026)." },
      { version: "v2.5.1", note: "Rewrote centered Timer screen and added zen focus effects (Dec 25, 2026)." },
      { version: "v2.8–v2.9", note: "Added Horological Zen Timer styles and early music-reactive waveform mode." },
      { version: "v3.0.0", note: "Rebranded to FluidWorks, added 5 waveform styles, Fluid Wave Currents, and 26 presets (Dec 28, 2026)." },
    ],
    challenges: [
      "Supporting varying Android GPU capabilities without crashing — handled via fallback from GL_RGBA16F floating-point FBOs to GL_RGBA8 to VBO-only particles.",
      "Keeping audio-reactive waveforms working when system audio capture is restricted — handled via automatic fallback from Visualizer(0) to microphone input.",
      "Keeping the Android package ID (com.fluidmotion.app) and preference keys stable during the Fluidia → FluidWorks rebrand so existing installs upgrade in place.",
    ],
    architecture: [
      { module: "MainActivity.java / FluidWallpaperService.java", role: "App shell & interactive Live Wallpaper host sharing active presets." },
      { module: "FluidRenderer.java / FluidShaders.java", role: "OpenGL ES 3.0 Navier-Stokes fluid pipeline and fallback FBO handling." },
      { module: "ParticleEngine.java / FieldObject.java", role: "Up to 6,000 CPU/VBO particles, curl drift, walls, and up to 16 field objects." },
      { module: "AudioReactor.java", role: "64-sample waveform capture (system Visualizer with mic fallback)." },
      { module: "ControlPanelView.java / TimerOverlayView.java", role: "8-tab Tune sheet, zen timer overlays, and hideable UI controls." },
      { module: "Fluidworks-iOS-Web/", role: "Offline-capable 2D canvas PWA companion sharing presets and palette." },
    ],
    hasInteractivePreview: true,
    hasScreenshots: false,
    screenshotNote: "No screenshot PNGs are stored in the Fluidworks repository yet (only app icons). Use the live interactive 2D approximation above, or inspect FluidMotionApp/ and Fluidworks-iOS-Web/ on GitHub.",
  },

  {
    slug: "ocusfocus",
    index: "02",
    name: "OcusFocus",
    formerName: null,
    category: "Productivity & HCI",
    layout: "pair",
    status: "In Development",
    statusTone: "dev",
    timeframe: "Ongoing concept & design",
    repoUrl: null,
    demoUrl: null,
    demoNote: "No public repository or live demo is published yet.",
    summary:
      "A calm attention-management and focus timer concept aimed at replacing guilt-driven screen blockers with intentional, low-noise sessions.",
    overview: [
      "OcusFocus is an ongoing personal project exploring how software can help manage attention without relying on harsh alarms, red warnings, or cluttered dashboards.",
      "At this stage it is still in early development with no public repository published. Its core ideas around calm focus pacing directly connect with the zen timer experiments inside FluidWorks.",
    ],
    objectives: [
      "Design focus rituals that feel quiet and respectful of human attention.",
      "Explore adaptive session pacing rather than rigid, punitive countdown timers.",
      "Keep visual feedback minimal so the tool recedes once deep work begins.",
    ],
    stack: ["To be finalized as the repository matures"],
    highlights: [
      "Focus-first interface philosophy focused on low visual noise.",
      "No fabricated usage stats or published milestones — this page tracks honest progress.",
    ],
    challenges: [
      "Preventing a productivity app from becoming yet another source of notifications and cognitive overhead.",
      "Deciding what minimal session feedback is genuinely useful without turning into noisy analytics.",
    ],
    implemented: [
      "Product concept and attention-friendly UX direction.",
      "Early timer interaction experiments explored alongside FluidWorks' TimerOverlayView.",
    ],
    planned: [
      "Public repository setup once the core prototype stabilizes.",
      "Minimal local session history and keyboard-first controls.",
      "Optional ambient cues and adaptive break pacing.",
    ],
    hasInteractivePreview: false,
    hasScreenshots: false,
    screenshotNote: "No screenshots published yet — still in early design and prototyping.",
  },

  {
    slug: "dreamwork",
    index: "03",
    name: "Dreamwork",
    formerName: null,
    category: "Productivity & HCI",
    layout: "pair",
    status: "Early Concept · Empty Repo",
    statusTone: "concept",
    timeframe: "Repository initialized Dec 2026",
    repoUrl: "https://github.com/adithyahrn/dreamwork",
    demoUrl: null,
    demoNote: "Repository exists on GitHub, currently empty (no committed source code yet).",
    summary:
      "A planned cross-platform productivity, workflow automation, and focus ecosystem targeting Windows and Android.",
    overview: [
      "Dreamwork is a cross-platform project idea described in its GitHub repository as a productivity, workflow automation, and focus ecosystem for Windows and Android.",
      "To stay completely transparent: the public repository was initialized on December 26, 2026, and currently has no source code pushed yet. This entry documents the goal and architectural questions ahead.",
    ],
    objectives: [
      "Bridge focus workflows cleanly between a Windows desktop and an Android phone.",
      "Automate repetitive study and coding routines without adding setup bloat.",
      "Learn cross-platform state synchronization and clean system architecture.",
    ],
    stack: ["Planned for Windows & Android (stack not yet committed)"],
    highlights: [
      "Repository created on GitHub to anchor the project roadmap.",
      "Exploring how Dreamwork and OcusFocus concepts might either complement each other or stay distinct.",
    ],
    challenges: [
      "Scoping a cross-platform ecosystem realistically as a solo engineering student.",
      "Avoiding over-engineering before proving a simple, useful core workflow.",
    ],
    implemented: ["GitHub repository initialized with project description."],
    planned: [
      "Define the smallest useful v0.1 workflow between desktop and Android.",
      "Choose the implementation stack and push initial architecture notes.",
    ],
    hasInteractivePreview: false,
    hasScreenshots: false,
    screenshotNote: "No screenshots yet — repository currently contains no committed code.",
  },

  {
    slug: "atlas",
    index: "04",
    name: "ATLAS",
    formerName: null,
    category: "AI & Agents",
    layout: "blueprint",
    status: "Concept · Pre-Implementation",
    statusTone: "planned",
    timeframe: "Research & architecture stage",
    repoUrl: null,
    demoUrl: null,
    demoNote: "No public repository or working implementation exists yet.",
    summary:
      "An experimental personal AI-agent concept exploring tool-assisted workflows, structured memory, and human-in-the-loop control.",
    overview: [
      "ATLAS is a conceptual exploration into building a personal AI assistant that works transparently alongside its user — strictly separated here into what exists today (concept & scoping) versus what is planned for future study.",
      "As a Computer Science (AI & ML) student, I treat ATLAS as a long-term learning vehicle rather than a finished product. There is no deployed agent or public codebase yet.",
    ],
    objectives: [
      "Understand how agentic loops, tool calling, and structured context actually work under the hood.",
      "Keep humans clearly in the loop with inspectable actions instead of opaque automation.",
      "Grow the system gradually alongside coursework in AI, ML, and systems programming.",
    ],
    stack: ["Not implemented yet — exploring Python, APIs & structured tool schemas"],
    highlights: [
      "Strictly transparent roadmap distinguishing planned ideas from built software.",
      "Designed as an ongoing degree-length learning project.",
    ],
    challenges: [
      "Separating genuinely helpful automation from unreliable or overly complex agent wrappers.",
      "Managing permissions, safety boundaries, and reproducibility when an agent interacts with local tools.",
    ],
    implemented: [
      "Concept notes and problem framing.",
      "Clear boundary between planned capabilities and real code.",
    ],
    planned: [
      "Minimal single-tool CLI prototype for learning structured function calling.",
      "Readable action logs and explicit user confirmation for side effects.",
      "Personal knowledge and study-note retrieval experiments.",
    ],
    hasInteractivePreview: false,
    hasScreenshots: false,
    screenshotNote: "No screenshots — ATLAS is currently at the concept stage.",
  },
];

export const PROJECT_CATEGORIES = ["All", "Graphics & Apps", "Productivity & HCI", "AI & Agents"];
