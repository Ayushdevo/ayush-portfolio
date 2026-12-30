// Shared query, filtering, and projection logic for /api/dossier and /api/projects/[slug].

import {
  CAPABILITY_GROUPS,
  EXPERIENCE,
  OPEN_SOURCE_CONTRIBUTIONS,
  PROJECTS,
  SITE,
  TECHNICAL_SKILLS,
} from "@/data/portfolio";
import { EVAL_TAXONOMY } from "@/lib/evalAuditData";
import { computePortfolioStats } from "@/lib/portfolioStats";

export type DossierSection =
  | "all"
  | "candidate"
  | "experience"
  | "projects"
  | "oss"
  | "skills"
  | "capabilities"
  | "evalTaxonomy";

const VALID_SECTIONS = new Set<DossierSection>([
  "all",
  "candidate",
  "experience",
  "projects",
  "oss",
  "skills",
  "capabilities",
  "evalTaxonomy",
]);

export function parseDossierSection(raw: string | null): DossierSection {
  if (!raw) return "all";
  const normalized = raw.trim() as DossierSection;
  return VALID_SECTIONS.has(normalized) ? normalized : "all";
}

export function buildFullDossierPayload(educationDegree = "Undergraduate — Data Science & AI") {
  return {
    schema: "https://ayush-portfolio.dossier/v1",
    updated: SITE.lastUpdated,
    stats: computePortfolioStats(),
    candidate: {
      name: SITE.name,
      roleHeadline: SITE.roleHeadline,
      availability: SITE.availability,
      location: SITE.location,
      education: {
        institution: "Indian Institute of Technology Guwahati (IITG)",
        degree: educationDegree,
      },
      links: {
        site: SITE.siteUrl,
        brief: `${SITE.siteUrl}/brief`,
        llmsTxt: `${SITE.siteUrl}/llms.txt`,
        llmsFullTxt: `${SITE.siteUrl}/llms-full.txt`,
        rssFeed: `${SITE.siteUrl}/feed.xml`,
        vcard: `${SITE.siteUrl}/contact.vcf`,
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
      category: p.category,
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
}

export function queryDossier(options?: {
  section?: string | null;
  category?: string | null;
  q?: string | null;
  educationDegree?: string;
}) {
  const section = parseDossierSection(options?.section ?? null);
  const category = options?.category?.trim().toLowerCase() || null;
  const search = options?.q?.trim().toLowerCase().slice(0, 120) || null;

  const base = buildFullDossierPayload(options?.educationDegree);

  const matchesSearch = (blob: string) =>
    !search || blob.toLowerCase().includes(search);

  const projects = base.projects.filter((p) => {
    const catOk = !category || p.category.includes(category as never);
    const qOk = matchesSearch(
      `${p.title} ${p.tagline} ${p.roleLabel} ${p.stack.join(" ")}`
    );
    return catOk && qOk;
  });

  const openSource = base.openSource.filter((o) => {
    const catOk = !category || o.category.includes(category as never);
    const qOk = matchesSearch(`${o.repo} ${o.org} ${o.area} ${o.summary}`);
    return catOk && qOk;
  });

  const experience = base.experience.filter((e) =>
    matchesSearch(`${e.role} ${e.company} ${e.summary} ${e.bullets.join(" ")}`)
  );

  const filtered = {
    ...base,
    query: {
      section,
      category,
      q: search,
    },
    experience,
    projects,
    openSource,
  };

  if (section === "all") return filtered;

  const sectionKey = section === "oss" ? "openSource" : section;
  return {
    schema: base.schema,
    updated: base.updated,
    query: filtered.query,
    data: filtered[sectionKey],
  };
}

export function findProjectBySlug(slug: string) {
  const clean = slug.trim().toLowerCase();
  const project = PROJECTS.find((p) => p.slug === clean);
  if (!project) return null;
  const stats = computePortfolioStats();
  return {
    ...project,
    caseStudyUrl: `${SITE.siteUrl}/work/${project.slug}`,
    estimatedReadingMinutes: stats.caseStudyReadingMinutes[project.slug] ?? 2,
  };
}
