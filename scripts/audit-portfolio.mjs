import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];
const warnings = [];

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, acc);
    } else if (/\.(ts|tsx|md|mjs)$/.test(entry.name)) {
      acc.push(full);
    }
  }
  return acc;
}

const srcFiles = walk(path.join(root, "src"));

// 1. Policy: zero SWE / Software Engineer / backend-systems regressions
const sweRegex = /\bSWE\b|software engineer|backend-systems/i;
for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  if (sweRegex.test(content)) {
    errors.push(`Disallowed SWE reference in ${path.relative(root, file)}`);
  }
}

// 2. Policy: visible UI files must stay strictly "undergrad" (no B.Sc./B.Tech in UI)
const degreeRegex = /\bb\.?sc\.?\b|\bb\.?tech\.?\b|\bbachelor\b/i;
const seoAllowlist = new Set([
  path.normalize("src/app/layout.tsx"),
  path.normalize("src/app/llms.txt/route.ts"),
  path.normalize("src/app/api/dossier/route.ts"),
]);
for (const file of srcFiles) {
  const rel = path.normalize(path.relative(root, file));
  if (seoAllowlist.has(rel)) continue;
  const content = fs.readFileSync(file, "utf8");
  if (degreeRegex.test(content)) {
    errors.push(`Degree label leaked into visible file ${rel} (keep UI strictly Undergraduate)`);
  }
}

// 3. SEO backend check: JSON-LD must carry B.Tech in Data Science and AI (DSAI)
const layoutContent = fs.readFileSync(path.join(root, "src/app/layout.tsx"), "utf8");
if (!layoutContent.includes("application/ld+json")) {
  errors.push("Missing application/ld+json structured data in src/app/layout.tsx");
}
if (!layoutContent.includes("B.Tech in Data Science and AI (DSAI)")) {
  errors.push("Missing B.Tech in Data Science and AI (DSAI) credential in JSON-LD");
}

// 4. Key routes must exist
for (const req of [
  "src/app/page.tsx",
  "src/app/brief/page.tsx",
  "src/app/resume/page.tsx",
  "src/app/llms.txt/route.ts",
  "src/app/llms-full.txt/route.ts",
  "src/app/feed.xml/route.ts",
  "src/app/contact.vcf/route.ts",
  "src/app/api/dossier/route.ts",
  "src/app/api/health/route.ts",
  "src/app/api/projects/[slug]/route.ts",
  "src/app/api/rag/route.ts",
  "src/app/api/match/route.ts",
  "src/app/sitemap.ts",
  "src/app/robots.ts",
]) {
  if (!fs.existsSync(path.join(root, req))) {
    errors.push(`Missing required route file: ${req}`);
  }
}

// 5. Ensure no stale static /resume.pdf link exists in src
for (const file of srcFiles) {
  const content = fs.readFileSync(file, "utf8");
  if (content.includes("/resume.pdf")) {
    errors.push(`Stale static /resume.pdf reference found in ${path.relative(root, file)} — use /resume generator instead`);
  }
}

// 6. Verify every skill/experience URL uses https:// or a valid root-relative path, and logos exist
const portfolioData = fs.readFileSync(path.join(root, "src/data/portfolio.ts"), "utf8");
const urlMatches = [...portfolioData.matchAll(/(?:url|companyUrl):\s*"([^"]+)"/g)];
if (urlMatches.length < 30) {
  errors.push(`Expected 30+ verifiable URLs in portfolio.ts, found ${urlMatches.length}`);
}
for (const m of urlMatches) {
  const u = m[1];
  if (!u.startsWith("https://") && !u.startsWith("/")) {
    errors.push(`Invalid non-HTTPS/non-relative URL in portfolio.ts: ${u}`);
  }
}
const logoMatches = [...portfolioData.matchAll(/logo:\s*"([^"]+)"/g)];
for (const m of logoMatches) {
  const logoPath = path.join(root, "public", m[1].replace(/^\//, ""));
  if (!fs.existsSync(logoPath)) {
    errors.push(`Missing startup image asset: public${m[1]}`);
  }
}

// 7. Ensure retired domain does not regress as primary siteUrl
if (portfolioData.includes('siteUrl: "https://ayushtiwari.tech"')) {
  errors.push("SITE.siteUrl regressed to retired domain ayushtiwari.tech — keep https://ayushtiwari.cv.");
}

// 8. Ensure project slugs and OSS repo entries are unique
const slugMatches = [...portfolioData.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const seenSlugs = new Set();
for (const slug of slugMatches) {
  if (seenSlugs.has(slug)) {
    errors.push(`Duplicate project slug in portfolio.ts: ${slug}`);
  }
  seenSlugs.add(slug);
}

const repoMatches = [...portfolioData.matchAll(/repo:\s*"([^"]+)"/g)].map((m) => m[1]);
const seenRepos = new Set();
for (const repo of repoMatches) {
  if (seenRepos.has(repo)) {
    errors.push(`Duplicate OSS repo entry in portfolio.ts: ${repo}`);
  }
  seenRepos.add(repo);
}

const repoUrlMatches = [...portfolioData.matchAll(/repoUrl:\s*"([^"]+)"/g)].map((m) => m[1]);
for (const repoUrl of repoUrlMatches) {
  if (!repoUrl.startsWith("https://")) {
    errors.push(`Non-HTTPS repoUrl in portfolio.ts: ${repoUrl}`);
  }
}

console.log(`Scanned ${srcFiles.length} source files.`);
for (const w of warnings) console.log(`WARN   ${w}`);
if (errors.length > 0) {
  for (const e of errors) console.error(`ERROR  ${e}`);
  process.exit(1);
}
console.log("OK     All portfolio policy, SEO, and route checks passed.");
