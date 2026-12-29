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
  const payload = {
    schema: "https://ayush-portfolio.dossier/v1",
    updated: SITE.lastUpdated,
    candidate: {
      name: SITE.name,
      roleHeadline: SITE.roleHeadline,
      availability: SITE.availability,
      location: SITE.location,
      education: {
        institution: "Indian Institute of Technology Guwahati (IITG)",
        degree: "B.Tech in Data Science and AI (DSAI)",
      },
      links: {
        site: SITE.siteUrl,
        brief: `${SITE.siteUrl}/brief`,
        llmsTxt: `${SITE.siteUrl}/llms.txt`,
        github: SITE.github,
        linkedin: SITE.linkedin,
        kaggle: SITE.kaggle,
        email: SITE.email,
      },
    },
    experience: EXPERIENCE,
    evalTaxonomy: EVAL_TAXONOMY,
    projects: PROJECTS.map((p) => ({
      slug: p.slug,
      title: p.title,
      tagline: p.tagline,
      roleLabel: p.roleLabel,
      year: p.year,
      status: p.status,
      stack: p.stack,
      githubUrl: p.githubUrl,
      caseStudyUrl: `${SITE.siteUrl}/work/${p.slug}`,
      highlights: p.highlights,
      limitations: p.limitations,
    })),
    openSource: OPEN_SOURCE_CONTRIBUTIONS,
    skills: TECHNICAL_SKILLS,
    capabilities: CAPABILITY_GROUPS,
  };

  return Response.json(payload, {
    headers: {
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
