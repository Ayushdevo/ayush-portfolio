// Single-click role-tailored Resume Generator (PDF print, Markdown, LaTeX, Plain-Text ATS).
// Uses strictly verified portfolio data — zero hallucinated metrics, always up to date.

import {
  CAPABILITY_GROUPS,
  EXPERIENCE,
  OPEN_SOURCE_CONTRIBUTIONS,
  PROJECTS,
  SITE,
} from "@/data/portfolio";

export type ResumeTrack = "ai-llm" | "data-consulting" | "data-scientist";

export interface ResumeTrackConfig {
  id: ResumeTrack;
  label: string;
  headline: string;
  summary: string;
  experienceOrder: string[];
  projectOrder: string[];
  ossOrder: string[];
  skillLines: { label: string; value: string }[];
}

export const RESUME_TRACKS: ResumeTrackConfig[] = [
  {
    id: "ai-llm",
    label: "AI / LLM Engineer",
    headline: "AI & LLM Engineer — Evaluation, RAG & Production Reliability",
    summary:
      "Data Science & AI undergraduate at IIT Guwahati with 3 AI internships across Agencel (MeetIQ), 10x.ai, and BreakoutAI. Specializes in LangChain, LangGraph, agent harnesses, structured 7-class LLM evaluation environments, hybrid RAG with citation grounding, drift monitoring, and upstream open-source AI tooling.",
    experienceOrder: ["agencel-meetiq", "10x-ai", "breakout-ai"],
    projectOrder: ["sentinelml", "cardiosense-ai", "opensource-intelligence-platform", "power-wastage-reduction"],
    ossOrder: [
      "andrewyng/openworker",
      "evidentlyai/evidently",
      "google-deepmind/optax",
      "tirth8205/code-review-graph",
      "Graphify-Labs/graphify",
      "ocrmypdf/OCRmyPDF",
    ],
    skillLines: [
      { label: "LLM & Evals", value: "LangChain, LangGraph, agent harnesses, eval environments, 7-class taxonomy (TP/FP/FN/DUP/MALFORMED/UNSCORABLE/UNPROVEN), hallucination & attribution audits, Hybrid RAG (BM25 + RRF), citation grounding, abstention guardrails, prompt-cache stability" },
      { label: "ML & Data Scale", value: "Python, SQL, DuckDB (79M+ records), XGBoost, scikit-learn, TensorFlow/Keras, JAX/Optax, Computer Vision, PSI & KS drift detection, Isolation Forest, SHAP attribution, SciPy" },
      { label: "Serving, Infra & QA", value: "FastAPI, Pydantic, Uvicorn, Flask, Gunicorn, HTTPX, Docker, Render, pytest, Vitest, GitHub Actions CI, Next.js, TypeScript, Streamlit, Plotly" },
    ],
  },
  {
    id: "data-consulting",
    label: "AI & Data Consultant",
    headline: "AI & Data Consultant — Decision Systems, Analytics & AI Quality",
    summary:
      "Data Science & AI undergraduate at IIT Guwahati combining large-scale analytical engineering (79M+ records, 50%+ faster prep at 10x.ai) with structured AI risk & quality auditing (Agencel MeetIQ). Translates complex business questions into measurable diagnostics, executive dashboards, and trustworthy AI systems with transparent limitations.",
    experienceOrder: ["10x-ai", "agencel-meetiq", "breakout-ai"],
    projectOrder: ["sentinelml", "opensource-intelligence-platform", "cardiosense-ai", "power-wastage-reduction"],
    ossOrder: [
      "evidentlyai/evidently",
      "andrewyng/openworker",
      "Graphify-Labs/graphify",
      "ocrmypdf/OCRmyPDF",
      "Thysrael/Horizon",
    ],
    skillLines: [
      { label: "Advisory & Quality", value: "Problem framing, risk & limitation audits, AI output quality scoring (TP/FP/FN/UNPROVEN), action-item & summary coverage diagnostics, cross-functional documentation" },
      { label: "Data & Analytics", value: "Python, SQL, DuckDB (79M+ rows, 50%+ faster prep), Pandas, NumPy, Plotly, Streamlit executive dashboards, root-cause SHAP analysis" },
      { label: "Applied AI & Governance", value: "LangChain, LangGraph, Hybrid RAG, FastAPI/Pydantic & Flask validation contracts, Docker, drift monitoring (PSI/KS), anomaly detection, security boundary hardening" },
    ],
  },
  {
    id: "data-scientist",
    label: "Data Scientist / ML",
    headline: "Data Scientist & ML Engineer — Statistical Rigor & Scale",
    summary:
      "Data Science & AI undergraduate at IIT Guwahati experienced in large-scale data preparation (79M+ records with DuckDB/SQL at 10x.ai), statistical drift & anomaly monitoring (PSI, KS, Isolation Forest, SHAP), deep learning signal processing (MIT-BIH ECG CNN), and structured LLM evaluation (Agencel MeetIQ).",
    experienceOrder: ["10x-ai", "agencel-meetiq", "breakout-ai"],
    projectOrder: ["sentinelml", "cardiosense-ai", "power-wastage-reduction", "opensource-intelligence-platform"],
    ossOrder: [
      "google-deepmind/optax",
      "evidentlyai/evidently",
      "andrewyng/openworker",
      "tirth8205/code-review-graph",
      "ocrmypdf/OCRmyPDF",
    ],
    skillLines: [
      { label: "Modeling & Stats", value: "XGBoost, scikit-learn, TensorFlow/Keras (CNN), JAX/Optax, Computer Vision, PSI & two-sample KS tests, Isolation Forest, uncertainty estimation, SHAP attribution, SciPy DSP" },
      { label: "Data Engineering", value: "Python, SQL, DuckDB (79M+ rows, 50%+ faster prep), Pandas, NumPy, joblib, h5py, Pillow, reproducible evaluation pipelines, strict data sanitization" },
      { label: "AI Evals & Serving", value: "LangChain, LangGraph, agent harnesses, 7-class LLM eval taxonomy, Hybrid RAG (BM25 + RRF), FastAPI, Pydantic, Uvicorn, Flask, Gunicorn, Docker, pytest, GitHub Actions CI, Plotly, Streamlit" },
    ],
  },
];

export interface BuiltResume {
  track: ResumeTrackConfig;
  experience: typeof EXPERIENCE;
  projects: typeof PROJECTS;
  oss: typeof OPEN_SOURCE_CONTRIBUTIONS;
  capabilities: typeof CAPABILITY_GROUPS;
}

export function buildResume(trackId: ResumeTrack): BuiltResume {
  const track =
    RESUME_TRACKS.find((t) => t.id === trackId) ?? RESUME_TRACKS[0];

  const experience = track.experienceOrder
    .map((id) => EXPERIENCE.find((e) => e.id === id))
    .filter((e): e is (typeof EXPERIENCE)[number] => Boolean(e));

  const projects = track.projectOrder
    .map((slug) => PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is (typeof PROJECTS)[number] => Boolean(p))
    .slice(0, 3);

  const oss = track.ossOrder
    .map((repo) => OPEN_SOURCE_CONTRIBUTIONS.find((o) => o.repo === repo))
    .filter(
      (o): o is (typeof OPEN_SOURCE_CONTRIBUTIONS)[number] => Boolean(o)
    );

  return {
    track,
    experience,
    projects,
    oss,
    capabilities: CAPABILITY_GROUPS,
  };
}

export function formatResumeMarkdown(data: BuiltResume): string {
  const lines: string[] = [
    `# ${SITE.name}`,
    `**${data.track.headline}**`,
    `${SITE.email} | GitHub: ${SITE.github} | LinkedIn: ${SITE.linkedin} | Portfolio: ${SITE.siteUrl}`,
    "",
    "## Summary",
    data.track.summary,
    "",
    "## Experience",
    ...data.experience.flatMap((e) => [
      `### ${e.role} | ${e.company}`,
      `*${e.period}*`,
      ...e.bullets.map((b) => `- ${b}`),
      "",
    ]),
    "## Education",
    "**Indian Institute of Technology (IIT) Guwahati** — Undergraduate, Data Science & AI",
    "",
    "## Selected Projects",
    ...data.projects.flatMap((p) => [
      `### ${p.title} (${p.year}) — ${p.githubUrl}`,
      `${p.summary}`,
      `- Stack: ${p.stack.join(", ")}`,
      `- Key highlights: ${p.highlights.map((h) => `${h.label}: ${h.value}`).join(" | ")}`,
      "",
    ]),
    "## Open Source Contributions",
    ...data.oss.map(
      (o) => `- **${o.repo}** (${o.area}): ${o.summary}`
    ),
    "",
    "## Skills",
    ...data.track.skillLines.map((s) => `- **${s.label}:** ${s.value}`),
    "",
  ];
  return lines.join("\n");
}

export function formatResumePlainText(data: BuiltResume): string {
  return formatResumeMarkdown(data)
    .replace(/^#+\s+/gm, "")
    .replace(/\*\*/g, "")
    .replace(/\*/g, "");
}

function escapeTex(str: string): string {
  return str
    .replace(/\\/g, "\\textbackslash{}")
    .replace(/&/g, "\\&")
    .replace(/%/g, "\\%")
    .replace(/\$/g, "\\$")
    .replace(/#/g, "\\#")
    .replace(/_/g, "\\_")
    .replace(/\{/g, "\\{")
    .replace(/\}/g, "\\}")
    .replace(/~/g, "\\textasciitilde{}")
    .replace(/\^/g, "\\textasciicircum{}")
    .replace(/`/g, "\\textasciigrave{}")
    .replace(/–/g, "--")
    .replace(/—/g, "---")
    .replace(/≥/g, "$\\geq$")
    .replace(/≤/g, "$\\leq$")
    .replace(/·/g, " $|$ ");
}

export function getResumeFilename(trackId: ResumeTrack, ext: "md" | "tex" | "json" | "txt"): string {
  const safeTrack = RESUME_TRACKS.some((t) => t.id === trackId) ? trackId : "ai-llm";
  return `Ayush_Tiwari_${safeTrack}_Resume.${ext}`;
}

export function formatResumeJson(data: BuiltResume): string {
  const jsonResume = {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    meta: {
      track: data.track.id,
      trackLabel: data.track.label,
      lastUpdated: SITE.lastUpdated,
      source: `${SITE.siteUrl}/resume`,
    },
    basics: {
      name: SITE.name,
      label: data.track.headline,
      email: SITE.email,
      url: SITE.siteUrl,
      summary: data.track.summary,
      location: {
        countryCode: "IN",
        region: SITE.location,
      },
      profiles: [
        { network: "GitHub", username: SITE.githubHandle, url: SITE.github },
        { network: "LinkedIn", username: SITE.linkedinHandle, url: SITE.linkedin },
        { network: "Kaggle", username: "ayushtiwariiitg", url: SITE.kaggle },
      ],
    },
    work: data.experience.map((e) => ({
      name: e.company,
      position: e.role,
      url: e.companyUrl,
      summary: e.summary,
      period: e.period,
      highlights: e.bullets,
    })),
    education: [
      {
        institution: "Indian Institute of Technology (IIT) Guwahati",
        area: "Data Science & AI",
        studyType: "Undergraduate",
      },
    ],
    projects: data.projects.map((p) => ({
      name: p.title,
      description: p.tagline,
      url: `${SITE.siteUrl}/work/${p.slug}`,
      repository: p.githubUrl,
      keywords: p.stack,
      highlights: p.highlights.map((h) => `${h.label}: ${h.value}`),
    })),
    openSource: data.oss.map((o) => ({
      repository: o.repo,
      organization: o.org,
      area: o.area,
      url: o.repoUrl,
      summary: o.summary,
      commitRef: o.commitRef ?? null,
    })),
    skills: data.track.skillLines.map((s) => ({
      name: s.label,
      keywords: s.value.split(",").map((k) => k.trim()).filter(Boolean),
    })),
  };
  return JSON.stringify(jsonResume, null, 2);
}

export function formatResumeLatex(data: BuiltResume): string {
  const expTex = data.experience
    .map(
      (e) => `\\textbf{${escapeTex(e.role)}} -- ${escapeTex(e.company)} \\hfill \\textit{${escapeTex(e.period)}}
\\begin{itemize}[leftmargin=*,nosep]
${e.bullets.map((b) => `  \\item ${escapeTex(b)}`).join("\n")}
\\end{itemize}`
    )
    .join("\n\\vspace{4pt}\n");

  const projTex = data.projects
    .map(
      (p) => `\\textbf{${escapeTex(p.title)}} (${escapeTex(p.roleLabel)}) \\hfill \\href{${p.githubUrl}}{GitHub}\\\\
\\small ${escapeTex(p.tagline)} Stack: ${escapeTex(p.stack.slice(0, 6).join(", "))}.`
    )
    .join("\n\\vspace{3pt}\n");

  const ossTex = data.oss
    .map((o) => `  \\item \\textbf{${escapeTex(o.repo)}} (${escapeTex(o.area)}): ${escapeTex(o.summary)}`)
    .join("\n");

  const skillTex = data.track.skillLines
    .map((s) => `\\textbf{${escapeTex(s.label)}:} ${escapeTex(s.value)}\\\\`)
    .join("\n");

  return `\\documentclass[10pt,letterpaper]{article}
\\usepackage[margin=0.55in]{geometry}
\\usepackage[hidelinks]{hyperref}
\\usepackage{enumitem}
\\pagestyle{empty}
\\setlength{\\parindent}{0pt}

\\begin{document}
{\\LARGE \\textbf{${escapeTex(SITE.name)}}} \\hfill {\\small ${escapeTex(SITE.location.split("·")[0].trim())}}\\\\
{\\small ${escapeTex(data.track.headline)}}\\\\
{\\small \\href{mailto:${SITE.email}}{${escapeTex(SITE.email)}} $|$ \\href{${SITE.github}}{github.com/${escapeTex(SITE.githubHandle)}} $|$ \\href{${SITE.linkedin}}{linkedin.com/${escapeTex(SITE.linkedinHandle)}} $|$ \\href{${SITE.siteUrl}}{Portfolio}}

\\vspace{6pt}\\hrule\\vspace{6pt}
\\textbf{SUMMARY}\\\\
{\\small ${escapeTex(data.track.summary)}}

\\vspace{6pt}\\hrule\\vspace{6pt}
\\textbf{EXPERIENCE}\\\\
${expTex}

\\vspace{6pt}\\hrule\\vspace{6pt}
\\textbf{EDUCATION}\\\\
\\textbf{Indian Institute of Technology (IIT) Guwahati} -- Undergraduate, Data Science \\& AI

\\vspace{6pt}\\hrule\\vspace{6pt}
\\textbf{SELECTED PROJECTS}\\\\
${projTex}

\\vspace{6pt}\\hrule\\vspace{6pt}
\\textbf{OPEN SOURCE CONTRIBUTIONS}
\\begin{itemize}[leftmargin=*,nosep]
${ossTex}
\\end{itemize}

\\vspace{6pt}\\hrule\\vspace{6pt}
\\textbf{SKILLS}\\\\
{\\small
${skillTex}
}
\\end{document}
`;
}
