import {
  CAPABILITY_GROUPS,
  EXPERIENCE,
  OPEN_SOURCE_CONTRIBUTIONS,
  PROJECTS,
  SITE,
  TECHNICAL_SKILLS,
} from "@/data/portfolio";
import { EVAL_TAXONOMY } from "@/lib/evalAuditData";

export async function GET() {
  const lines: string[] = [
    `# ${SITE.name} — Full Portfolio Dossier`,
    "",
    `> ${SITE.roleHeadline}. ${SITE.heroLead}`,
    "",
    `Canonical site: ${SITE.siteUrl}`,
    `Compact dossier: ${SITE.siteUrl}/llms.txt`,
    `Structured JSON API: ${SITE.siteUrl}/api/dossier`,
    `Health & corpus stats: ${SITE.siteUrl}/api/health`,
    `RSS feed: ${SITE.siteUrl}/feed.xml`,
    `vCard contact: ${SITE.siteUrl}/contact.vcf`,
    `Last updated: ${SITE.lastUpdated}`,
    "",
    "## Experience",
    ...EXPERIENCE.flatMap((exp) => [
      `### ${exp.role} — ${exp.company} (${exp.period})`,
      `URL: ${exp.companyUrl}`,
      exp.summary,
      ...exp.bullets.map((b) => `- ${b}`),
      `Skills: ${exp.skills.map((s) => s.name).join(", ")}`,
      "",
    ]),
    "## Evaluation Taxonomy (7-Class Audit Framework)",
    ...EVAL_TAXONOMY.map(
      (t) => `- **${t.code}** (${t.name}, severity: ${t.severity}): ${t.definition}`
    ),
    "",
    "## Case Studies (Full Detail)",
    ...PROJECTS.flatMap((p) => [
      `### ${p.title} (${p.year} · ${p.status})`,
      `Role: ${p.roleLabel}`,
      `URL: ${SITE.siteUrl}/work/${p.slug}`,
      `Repository: ${p.githubUrl}`,
      `Stack: ${p.stack.join(", ")}`,
      "",
      `Problem: ${p.problem}`,
      "",
      `Approach: ${p.approach}`,
      "",
      "Architecture:",
      ...p.architecture.map((a) => `- [${a.tag}] ${a.stage}: ${a.detail}`),
      "",
      "Engineering Rigor:",
      ...p.engineeringRigor.map((r) => `- ${r}`),
      "",
      `Results (${p.results.heading}):`,
      ...p.results.rows.map((r) => `- ${r.label}: ${r.value} (${r.context})`),
      `Methodology Note: ${p.results.methodologyNote}`,
      "",
      "Known Limitations:",
      ...p.limitations.map((l) => `- ${l}`),
      "",
    ]),
    "## Open Source Contributions",
    ...OPEN_SOURCE_CONTRIBUTIONS.flatMap((o) => [
      `### ${o.repo} (${o.org} · ${o.area})`,
      `URL: ${o.repoUrl}`,
      o.summary,
      ...o.details.map((d) => `- ${d}`),
      "",
    ]),
    "## Technical Skills",
    ...TECHNICAL_SKILLS.map(
      (c) => `- **${c.label}**: ${c.skills.map((s) => s.name).join(", ")}`
    ),
    "",
    "## Capabilities",
    ...CAPABILITY_GROUPS.flatMap((g) => [
      `### ${g.index}. ${g.title} — ${g.subtitle}`,
      ...g.items.map((item) => `- ${item}`),
      "",
    ]),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
