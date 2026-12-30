// Computed portfolio statistics derived strictly from verified portfolio data.

import {
  CAPABILITY_GROUPS,
  EXPERIENCE,
  OPEN_SOURCE_CONTRIBUTIONS,
  PROJECTS,
  SITE,
  TECHNICAL_SKILLS,
} from "@/data/portfolio";
import { estimateReadingMinutes } from "@/lib/formatters";

export interface PortfolioStats {
  lastUpdated: string;
  experienceCount: number;
  projectCount: number;
  openSourceCount: number;
  openSourceOrgs: number;
  skillCategoryCount: number;
  totalSkills: number;
  capabilityGroupCount: number;
  verifiedUrlCount: number;
  projectsByCategory: Record<string, number>;
  ossByArea: Record<string, number>;
  caseStudyReadingMinutes: Record<string, number>;
}

export function computePortfolioStats(): PortfolioStats {
  const ossOrgs = new Set(OPEN_SOURCE_CONTRIBUTIONS.map((o) => o.org));

  const projectsByCategory: Record<string, number> = {};
  const caseStudyReadingMinutes: Record<string, number> = {};
  for (const project of PROJECTS) {
    for (const cat of project.category) {
      projectsByCategory[cat] = (projectsByCategory[cat] ?? 0) + 1;
    }
    const text = [
      project.summary,
      project.problem,
      project.approach,
      ...project.engineeringRigor,
      ...project.limitations,
      project.results.methodologyNote,
      ...project.results.rows.map((r) => `${r.label} ${r.value} ${r.context}`),
    ].join(" ");
    caseStudyReadingMinutes[project.slug] = estimateReadingMinutes(text);
  }

  const ossByArea: Record<string, number> = {};
  for (const oss of OPEN_SOURCE_CONTRIBUTIONS) {
    ossByArea[oss.area] = (ossByArea[oss.area] ?? 0) + 1;
  }

  let totalSkills = 0;
  let verifiedUrlCount = 0;
  for (const category of TECHNICAL_SKILLS) {
    totalSkills += category.skills.length;
    verifiedUrlCount += category.skills.filter((s) => Boolean(s.url)).length;
  }
  for (const exp of EXPERIENCE) {
    verifiedUrlCount += exp.skills.filter((s) => Boolean(s.url)).length;
    if (exp.companyUrl) verifiedUrlCount += 1;
  }
  verifiedUrlCount += PROJECTS.filter((p) => Boolean(p.githubUrl)).length;
  verifiedUrlCount += OPEN_SOURCE_CONTRIBUTIONS.filter((o) => Boolean(o.repoUrl)).length;

  return {
    lastUpdated: SITE.lastUpdated,
    experienceCount: EXPERIENCE.length,
    projectCount: PROJECTS.length,
    openSourceCount: OPEN_SOURCE_CONTRIBUTIONS.length,
    openSourceOrgs: ossOrgs.size,
    skillCategoryCount: TECHNICAL_SKILLS.length,
    totalSkills,
    capabilityGroupCount: CAPABILITY_GROUPS.length,
    verifiedUrlCount,
    projectsByCategory,
    ossByArea,
    caseStudyReadingMinutes,
  };
}
