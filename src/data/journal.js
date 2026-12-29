/**
 * Engineering Journal entries.
 * To publish a new entry, add an object to the top of `JOURNAL_ENTRIES`.
 * Keep dates ISO-like and content structured with simple block objects so
 * you never need to touch HTML or CSS to write.
 */
export const JOURNAL_ENTRIES = [
  {
    slug: "zero-dependency-digital-hq",
    date: "2026-12-29",
    displayDate: "29 Dec 2026",
    category: "Build Log",
    readTime: "3 min",
    title: "Building a modular personal site without a framework or bundler",
    excerpt:
      "Why I structured this site with native ES modules, CSS custom properties, a lightweight Node validation script, and GitHub Actions instead of reaching for heavy tooling.",
    tags: ["Architecture", "GitHub Pages", "ES Modules"],
    body: [
      {
        type: "p",
        text: "Earlier versions of this site lived inside a single growing HTML file. That was fast for prototyping, but editing a project description meant scrolling past hundreds of lines of CSS and JavaScript.",
      },
      {
        type: "p",
        text: "For this rebuild, the goal was simple: make adding a project or writing a journal entry as straightforward as editing a single JavaScript data file — without introducing dependencies I don't need yet.",
      },
      {
        type: "h2",
        text: "How the pieces fit together",
      },
      {
        type: "ul",
        items: [
          "src/styles/ splits design tokens, base accessibility rules, layout shell, and components into separate readable files.",
          "src/data/ holds site links, projects, journal entries, and off-duty topics in plain JS modules.",
          "src/components/ and src/pages/ separate reusable UI (canvas field, audio synth, flight horizon) from page assembly.",
          "scripts/build.mjs checks every JS module for syntax errors, verifies data integrity and local asset paths, and outputs dist/ for GitHub Pages.",
        ],
      },
      {
        type: "quote",
        text: "If you can't open a file six months later and understand how it works in two minutes, the abstraction is probably too heavy for a personal site.",
      },
      {
        type: "h2",
        text: "Lesson learned",
      },
      {
        type: "p",
        text: "Using native ES modules works cleanly on GitHub Pages with .nojekyll enabled, and pairing it with a GitHub Actions workflow gives real build checks on every push while staying completely transparent to learn from.",
      },
    ],
  },
  {
    slug: "fluidworks-v3-rebrand-and-fallbacks",
    date: "2026-12-28",
    displayDate: "28 Dec 2026",
    category: "Build Log",
    readTime: "4 min",
    title: "FluidWorks v3.0: GPU fallbacks, audio waveforms, and keeping package IDs stable",
    excerpt:
      "Notes from evolving Fluidia into FluidWorks v3.0 — handling varying Android OpenGL ES 3.0 capabilities and wiring live waveform capture with microphone fallback.",
    tags: ["FluidWorks", "OpenGL ES 3.0", "Android"],
    body: [
      {
        type: "p",
        text: "Renaming a project sounds cosmetic until you realize Android identifies installed apps by package name. For FluidWorks v3.0.0 (formerly Fluidia / Fluids), keeping com.fluidmotion.app and existing preference keys stable ensured upgrades stayed seamless in place.",
      },
      {
        type: "h2",
        text: "Designing for hardware differences",
      },
      {
        type: "p",
        text: "In FluidRenderer.java, floating-point textures (GL_RGBA16F) look great for smooth advection and dye dissipation, but not every mobile GPU behaves the same way. Adding a fallback chain — GL_RGBA16F to GL_RGBA8 down to VBO-only particles — keeps the simulation usable instead of failing outright.",
      },
      {
        type: "h2",
        text: "Music-reactive waveforms",
      },
      {
        type: "p",
        text: "AudioReactor.java captures a 64-sample waveform from Android's Visualizer(0) API for system/Spotify playback, with automatic fallback to the microphone when needed. Driving five waveform styles (Ribbon, Circle, Mirror, Spectrum, Drift) alongside Fluid Wave Currents made the motion feel immediately alive.",
      },
      {
        type: "h2",
        text: "What's next",
      },
      {
        type: "p",
        text: "Documenting real device screenshots inside the repository and continuing to narrow the gap between the OpenGL ES 3.0 Android edition and the 2D canvas web companion.",
      },
    ],
  },
  {
    slug: "calm-focus-software-notes",
    date: "2026-12-26",
    displayDate: "26 Dec 2026",
    category: "Design",
    readTime: "2 min",
    title: "Why I'm wary of guilt-driven productivity apps",
    excerpt:
      "Design notes feeding into OcusFocus and Dreamwork: building attention tools that reduce cognitive noise rather than adding more warnings and charts.",
    tags: ["HCI", "OcusFocus", "Design"],
    body: [
      {
        type: "p",
        text: "Many screen-time and focus apps try to change behavior using red indicators, broken streaks, and aggressive reminders. Personally, that usually adds anxiety instead of clarity.",
      },
      {
        type: "p",
        text: "Working on the zen timer inside FluidWorks (6 calm dial styles and optional breath cadence) reinforced a simpler idea: good focus software should feel quiet and disappear once you settle into a task.",
      },
      {
        type: "p",
        text: "That's the core constraint guiding OcusFocus — and eventually how Dreamwork connects desktop and phone workflows without demanding constant maintenance.",
      },
    ],
  },
  {
    slug: "modular-c-lab-practice",
    date: "2026-11-16",
    displayDate: "16 Nov 2026",
    category: "Learning",
    readTime: "2 min",
    title: "Small C exercises and breaking problems into input, compute, output",
    excerpt:
      "Reflections from working through a set of foundational C lab problems — separating input, logic, and display functions early builds cleaner habits.",
    tags: ["C", "Fundamentals", "Coursework"],
    body: [
      {
        type: "p",
        text: "Even on tiny coursework exercises (like the C problem set in Adithya-Hariharan-labathon-), splitting code into clear input(), compute, and output() functions makes bugs much easier to isolate.",
      },
      {
        type: "p",
        text: "It's the exact same instinct that carries over to larger projects: isolate state, isolate rendering, and keep side effects easy to trace.",
      },
    ],
  },
];

export const JOURNAL_CATEGORIES = ["All", "Build Log", "Design", "Learning"];
