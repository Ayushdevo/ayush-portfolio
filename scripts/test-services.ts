import assert from "node:assert/strict";
import { findProjectBySlug, queryDossier } from "../src/lib/dossierService";
import {
  escapeXml,
  estimateReadingMinutes,
  isSafeHttpUrl,
  sanitizeCsvCell,
  slugify,
  toCsv,
  truncateText,
} from "../src/lib/formatters";
import { computePortfolioStats } from "../src/lib/portfolioStats";
import { buildFeedItems, generateRssXml } from "../src/lib/rssGenerator";
import { generateVcard } from "../src/lib/vcard";

let passed = 0;

function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`PASS  ${name}`);
}

test("formatters: sanitizeCsvCell neutralizes spreadsheet formula injection", () => {
  assert.equal(sanitizeCsvCell("=SUM(A1:A2)"), `"'=SUM(A1:A2)"`);
  assert.equal(sanitizeCsvCell('he said "hi"'), `"he said ""hi"""`);
  const csv = toCsv(["a", "b"], [["+1", "ok"]]);
  assert.equal(csv, `"a","b"\n"'+1","ok"`);
});

test("formatters: escapeXml, reading time, URL safety, truncate, and slugify", () => {
  assert.equal(escapeXml(`<a & "b">`), "&lt;a &amp; &quot;b&quot;&gt;");
  assert.equal(estimateReadingMinutes(""), 0);
  assert.equal(estimateReadingMinutes("word ".repeat(230)), 2);
  assert.equal(isSafeHttpUrl("https://ayushtiwari.cv"), true);
  assert.equal(isSafeHttpUrl("javascript:alert(1)"), false);
  assert.equal(truncateText("hello world", 8), "hello...");
  assert.equal(slugify("Hello, AI & ML!"), "hello-ai-ml");
});

test("portfolioStats: computes consistent project, OSS, and skill totals", () => {
  const stats = computePortfolioStats();
  assert.ok(stats.projectCount >= 4);
  assert.ok(stats.openSourceCount >= 6);
  assert.ok(stats.totalSkills >= 25);
  assert.ok(stats.verifiedUrlCount >= 30);
});

test("dossierService: supports section projection, search filter, and slug lookup", () => {
  const projectsOnly = queryDossier({ section: "projects", q: "sentinel" }) as {
    data: { slug: string }[];
  };
  assert.ok(projectsOnly.data.some((p) => p.slug === "sentinelml"));

  const found = findProjectBySlug("sentinelml");
  assert.ok(found !== null);
  assert.ok(found.estimatedReadingMinutes >= 1);
  assert.equal(findProjectBySlug("does-not-exist"), null);
});

test("rssGenerator: generates valid RSS 2.0 XML covering projects and OSS", () => {
  const items = buildFeedItems();
  assert.ok(items.some((i) => i.category === "Project"));
  assert.ok(items.some((i) => i.category === "Open Source"));
  const xml = generateRssXml();
  assert.ok(xml.includes('<rss version="2.0"'));
  assert.ok(xml.includes("</channel>"));
});

test("vcard: generates valid RFC 6350 BEGIN/END VCARD payload", () => {
  const vcf = generateVcard();
  assert.ok(vcf.startsWith("BEGIN:VCARD\r\n"));
  assert.ok(vcf.includes("VERSION:3.0\r\n"));
  assert.ok(vcf.includes("FN:Ayush Tiwari\r\n"));
  assert.ok(vcf.trimEnd().endsWith("END:VCARD"));
});

console.log(`${passed}/${passed} service and generator tests passed.`);
