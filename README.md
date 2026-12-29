# Adithya Hariharan — Personal Digital Headquarters

Live site: **https://adithyahrn.github.io/**

A modular, zero-dependency personal website built with semantic HTML, a structured CSS design system, native ES modules, and interactive browser APIs (Canvas 2D, SVG instruments, and Web Audio) — validated and deployed automatically via GitHub Actions to GitHub Pages.

## Why this architecture?

- Zero framework bloat or build-tool churn: open any file in `src/` and read it directly.
- Strict separation between **content** (`src/data/`), **styling** (`src/styles/`), **interactive components** (`src/components/`), and **pages** (`src/pages/`).
- Automated checks via `scripts/build.mjs` (syntax validation, duplicate-slug/schema checks, local reference checks, and `dist/` assembly).
- Full `prefers-reduced-motion`, keyboard navigation, skip link, semantic landmarks, and responsive mobile drawer support.

## Folder structure

```text
├── index.html                  # Semantic shell, SEO/OG metadata & ES module entry
├── assets/
│   ├── favicon.svg             # Original AH monogram favicon
│   └── og-preview.svg          # Original social share graphic
├── src/
│   ├── styles/
│   │   ├── tokens.css          # Palette, fonts, spacing & motion curves
│   │   ├── base.css            # Reset, typography & accessibility defaults
│   │   ├── layout.css          # Header, mobile drawer, section rhythm & footer
│   │   └── components.css      # Cards, journal reader, instruments & transitions
│   ├── data/
│   │   ├── site.js             # Profile info, nav links, email & social channels
│   │   ├── projects.js         # Project catalogue (add a new project here)
│   │   ├── journal.js          # Engineering Journal entries (add a post here)
│   │   └── offduty.js          # Off-Duty topics & listening notes
│   ├── components/
│   │   ├── shell.js            # Header, mobile drawer, footer, IST clock & toast
│   │   ├── cursor.js           # Precision desktop cursor (auto-disabled on touch)
│   │   ├── canvas-field.js     # Interactive HiDPI flow-field canvas
│   │   ├── flight-instrument.js# Draggable SVG artificial horizon
│   │   ├── audio-synth.js      # Playable Web Audio 1-octave keyboard + scope
│   │   ├── wave-study.js       # Procedural wave interference canvas
│   │   └── icons.js            # Inline SVG icons + HTML escape helper
│   ├── pages/
│   │   ├── home.js
│   │   ├── projects.js         # Index + `#/projects/<slug>` detail pages
│   │   ├── journal.js          # Index + `#/journal/<slug>` reader pages
│   │   ├── about.js
│   │   ├── offduty.js
│   │   └── contact.js
│   └── main.js                 # Hash router, pink neon sweep curtain & reveals
├── scripts/
│   └── build.mjs               # Validation & `dist/` build script
├── .github/workflows/
│   └── deploy.yml              # GitHub Actions Pages deployment workflow
└── adithya_hariharan_personal_brand.html  # Preserved earlier version
```

## How to add a project

1. Open `src/data/projects.js`.
2. Add a new object to `PROJECTS` with a unique `slug`, `index`, `name`, `category`, `status`, `statusTone` (`"active"`, `"dev"`, `"concept"`, or `"planned"`), `summary`, `overview`, `objectives`, `stack`, `highlights`, and `challenges`.
3. Optionally include `implemented` / `planned` arrays to keep current vs. future capabilities transparent, and set `repoUrl: null` if there is no public repo yet.
4. Commit and push to `main` — your project card and `#/projects/<slug>` detail page appear automatically.

## How to add a journal entry

1. Open `src/data/journal.js`.
2. Add a new object at the top of `JOURNAL_ENTRIES` with a unique `slug`, `date`, `displayDate`, `category`, `readTime`, `title`, `excerpt`, `tags`, and a `body` array of blocks (`{ type: "p" | "h2" | "quote", text }` or `{ type: "ul", items: [...] }`).
3. Push to `main` — it appears at the top of both the Journal index and the Home teaser.

## How to run & verify locally

```bash
node scripts/build.mjs
python3 -m http.server 8000 --directory dist
```

Then open `http://localhost:8000`.

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which runs `node scripts/build.mjs`, uploads `dist/`, and publishes to **https://adithyahrn.github.io/** via GitHub Pages.
