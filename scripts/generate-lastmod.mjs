// Writes src/lib/lastmod.json: the real "content last changed" time of every
// static, category and tool URL, read from git history. The sitemap imports the
// file, because the production build has no git history to read.
// Run after changing page content, before committing: npm run lastmod
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 1e8 });
const OUT = "src/lib/lastmod.json";

/** Unix time of every line of a file; uncommitted lines count as now. */
function blame(path) {
  const times = [];
  const byCommit = new Map();
  let commit;
  for (const line of git("blame", "--line-porcelain", "--", path).split("\n")) {
    const header = line.match(/^([0-9a-f]{40}) \d+ \d+/);
    if (header) commit = header[1];
    else if (line.startsWith("author-time ")) byCommit.set(commit, Number(line.slice(12)));
    else if (line.startsWith("\t")) times.push({ text: line.slice(1).replace(/\r$/, ""), time: byCommit.get(commit) });
  }
  return times;
}

/** Latest time inside each `  "id": { ... },` (or `  id: { ... },`) entry. */
function entryTimes(path) {
  const result = {};
  let id = null;
  for (const { text, time } of blame(path)) {
    const open = text.match(/^ {2}"?([a-z0-9-]+)"?: \{/);
    if (open) id = open[1];
    if (id) result[id] = Math.max(result[id] ?? 0, time);
    if (/^ {2}\},?/.test(text)) id = null;
  }
  return result;
}

const fileTime = (...paths) => Number(git("log", "-1", "--format=%at", "--", ...paths).trim());
const iso = (seconds) => new Date(seconds * 1000).toISOString();

const sources = [entryTimes("src/lib/toolSeo.ts"), entryTimes("src/lib/toolGuides.ts")];
const registry = blame("src/lib/tools.ts");
const paths = {};
// A category page lists its tools, so it changes with their entries (and its own copy).
const categories = entryTimes("src/lib/categoryContent.ts");

for (const { text, time } of registry) {
  const match = text.match(/^\s*\{ id: "([a-z0-9-]+)",/);
  if (!match || /isPremium: true/.test(text)) continue;
  const id = match[1];
  const category = text.match(/category: "([a-z-]+)"/)?.[1];
  if (category) categories[category] = Math.max(categories[category] ?? 0, time);
  const extra = id === "invoice-generator" ? fileTime("src/components/invoice/InvoiceGuideContent.tsx") : 0;
  paths[`/tools/${id}`] = iso(Math.max(time, extra, ...sources.map((s) => s[id] ?? 0)));
}

for (const [category, time] of Object.entries(categories)) paths[`/category/${category}`] = iso(time);

const pages = {
  "": "src/app/page.tsx",
  "/tools": "src/app/tools/ToolsListClient.tsx",
  "/tools/calculators": "src/app/tools/calculators/page.tsx",
  "/tools/pdf-tools": "src/app/tools/pdf-tools/page.tsx",
  "/about": "src/app/about/page.tsx",
  "/changelog": "src/app/changelog/page.tsx",
  "/api-docs": "src/app/api-docs/page.tsx",
  "/contact": "src/app/contact",
  "/privacy": "src/app/privacy/page.tsx",
  "/terms": "src/app/terms/page.tsx",
  "/pricing": "src/app/pricing/page.tsx",
};
for (const [url, path] of Object.entries(pages)) paths[url] = iso(fileTime(path));

writeFileSync(OUT, JSON.stringify(paths, null, 2) + "\n");
console.log(`${Object.keys(paths).length} URLs written to ${OUT}`);
