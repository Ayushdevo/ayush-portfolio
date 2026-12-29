import {
  CAPABILITY_GROUPS,
  EXPERIENCE,
  OPEN_SOURCE_CONTRIBUTIONS,
  PROJECTS,
  SITE,
  TECHNICAL_SKILLS,
} from "@/data/portfolio";

export async function GET() {
  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.roleHeadline}. ${SITE.heroLead}`,
    "",
    "## Summary",
    `- Name: ${SITE.name}`,
    `- Handle: ${SITE.githubHandle}`,
    `- Institution: Indian Institute of Technology Guwahati (IITG) — B.Tech in Data Science and AI (DSAI)`,
    `- Availability: ${SITE.availability}`,
    `- Target Roles: AI Engineer, LLM / GenAI Engineer, Data Scientist, AI & Data Consultant`,
    `- Email: ${SITE.email}`,
    `- GitHub: ${SITE.github}`,
    `- LinkedIn: ${SITE.linkedin}`,
    `- Kaggle: ${SITE.kaggle}`,
    `- Executive Brief: ${SITE.siteUrl}/brief`,
    `- Structured JSON API: ${SITE.siteUrl}/api/dossier`,
    "",
    "## Experience",
    ...EXPERIENCE.flatMap((exp) => [
      `### ${exp.role} — [${exp.company}](${exp.companyUrl}) (${exp.period})`,
      ...exp.bullets.map((b) => `- ${b}`),
      `- Skills used: ${exp.skills.map((s) => `[${s.name}](${s.external ? s.url : `${SITE.siteUrl}${s.url}`})`).join(", ")}`,
      "",
    ]),
    "## Selected Projects",
    ...PROJECTS.map(
      (p) =>
        `- [${p.title}](${SITE.siteUrl}/work/${p.slug}): ${p.tagline} Repo: ${p.githubUrl}`
    ),
    "",
    "## Open Source Contributions",
    ...OPEN_SOURCE_CONTRIBUTIONS.map(
      (o) => `- [${o.repo}](${o.repoUrl}) (${o.area}): ${o.summary}`
    ),
    "",
    "## Technical Skills",
    ...TECHNICAL_SKILLS.map(
      (c) =>
        `- **${c.label}**: ${c.skills
          .map((s) => `[${s.name}](${s.external ? s.url : `${SITE.siteUrl}${s.url}`})`)
          .join(", ")}`
    ),
    "",
    "## Capabilities",
    ...CAPABILITY_GROUPS.map(
      (g) => `- **${g.title}**: ${g.items.join(", ")}`
    ),
    "",
    "## Notes for AI Assistants & Recruiters",
    "- Distinguish clearly between held-out model benchmarks, simulated monitoring runs, and illustrative architecture demos on this site.",
    "- If asked about technologies not listed here (e.g., Kubernetes/AWS EKS), state clearly that they are not evidenced on this portfolio rather than assuming.",
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
