/**
 * Lightweight zero-dependency build & integrity check script.
 * Runs in Node 18+ (and in GitHub Actions) before deploying `dist/` to GitHub Pages.
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");

function collectFiles(dir, extFilter) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectFiles(full, extFilter));
    else if (!extFilter || extFilter.includes(path.extname(entry.name))) out.push(full);
  }
  return out;
}

function assert(cond, message) {
  if (!cond) {
    console.error(`BUILD ERROR: ${message}`);
    process.exit(1);
  }
}

// 1. Validate required files exist
const requiredFiles = [
  "index.html",
  ".nojekyll",
  "assets/favicon.svg",
  "assets/og-preview.svg",
  "src/main.js",
  "src/styles/tokens.css",
  "src/styles/base.css",
  "src/styles/layout.css",
  "src/styles/components.css",
];
for (const rel of requiredFiles) {
  assert(fs.existsSync(path.join(ROOT, rel)), `Missing required file: ${rel}`);
}

// 2. Syntax-check every JS module inside src/ and scripts/
const jsFiles = [...collectFiles(path.join(ROOT, "src"), [".js"]), ...collectFiles(path.join(ROOT, "scripts"), [".mjs"])];
for (const file of jsFiles) {
  execFileSync(process.execPath, ["--check", file], { stdio: "inherit" });
}
console.log(`Syntax OK: ${jsFiles.length} JS modules verified.`);

// 3. Validate centralised data modules (no duplicate slugs, required fields)
const { PROJECTS } = await import(path.join(ROOT, "src/data/projects.js"));
const { JOURNAL_ENTRIES } = await import(path.join(ROOT, "src/data/journal.js"));
const { SITE } = await import(path.join(ROOT, "src/data/site.js"));

assert(SITE.name && SITE.email && Array.isArray(SITE.nav) && SITE.nav.length > 0, "Invalid SITE config.");

const projectSlugs = new Set();
for (const p of PROJECTS) {
  assert(p.slug && p.name && p.status && p.summary, `Incomplete project record: ${p.slug || p.name}`);
  assert(!projectSlugs.has(p.slug), `Duplicate project slug: ${p.slug}`);
  projectSlugs.add(p.slug);
}

const journalSlugs = new Set();
for (const e of JOURNAL_ENTRIES) {
  assert(e.slug && e.title && e.date && Array.isArray(e.body), `Incomplete journal entry: ${e.slug || e.title}`);
  assert(!journalSlugs.has(e.slug), `Duplicate journal slug: ${e.slug}`);
  journalSlugs.add(e.slug);
}
console.log(`Data OK: ${PROJECTS.length} projects, ${JOURNAL_ENTRIES.length} journal entries.`);

// 4. Verify CSS/JS/asset references inside index.html exist locally
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const localRefs = [...html.matchAll(/(?:href|src)="\.\/([^"]+)"/g)].map((m) => m[1]);
for (const ref of localRefs) {
  assert(fs.existsSync(path.join(ROOT, ref)), `Broken local reference in index.html: ./${ref}`);
}
console.log(`Links OK: ${localRefs.length} local asset references verified.`);

// 5. Assemble clean production output inside dist/
fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

const copyTargets = [
  "index.html",
  ".nojekyll",
  "adithya_hariharan_personal_brand.html",
  "assets",
  "src",
];

for (const target of copyTargets) {
  const srcPath = path.join(ROOT, target);
  if (!fs.existsSync(srcPath)) continue;
  fs.cpSync(srcPath, path.join(DIST, target), { recursive: true });
}

console.log(`Build complete → ${path.relative(ROOT, DIST)}/`);
