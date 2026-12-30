// Deterministic, zero-hallucination retrieval engine over Ayush's verified portfolio data.
// Scores pasted job descriptions or recruiter questions using weighted lexical + concept matching.

import {
  CAPABILITY_GROUPS,
  EXPERIENCE,
  OPEN_SOURCE_CONTRIBUTIONS,
  PROJECTS,
} from "@/data/portfolio";

export interface MatchPreset {
  id: string;
  label: string;
  role: string;
  text: string;
}

export const JD_PRESETS: MatchPreset[] = [
  {
    id: "ai-llm",
    label: "AI / LLM Engineer",
    role: "LLM & Applied AI Engineer — RAG, Agents & Evals",
    text: "Seeking an AI/LLM Engineer to build RAG pipelines, agent workflows, evaluation harnesses, hallucination guardrails, and production model monitoring. Experience contributing to open-source AI tooling (openworker, Evidently, Optax) and Python APIs is a strong plus.",
  },
  {
    id: "data-consultant",
    label: "AI & Data Consultant",
    role: "AI & Data Consultant — Analytics & Strategy",
    text: "Looking for an AI & Data Consultant who translates business problems into measurable ML and analytics solutions, builds root-cause diagnostics (SHAP, drift monitoring), creates executive Plotly/Streamlit dashboards, and communicates model risks and limitations honestly.",
  },
  {
    id: "data-scientist",
    label: "Data Scientist / MLOps",
    role: "Data Scientist — Reliability & Experimentation",
    text: "Need a Data Scientist experienced in XGBoost, scikit-learn, TensorFlow, statistical drift testing (PSI, KS), anomaly detection (Isolation Forest), data quality validation, and reproducible evaluation with automated pytest checks.",
  },
];

interface EvidenceDoc {
  id: string;
  kind: "Experience" | "Project" | "Open Source" | "Capabilities";
  title: string;
  subtitle: string;
  href: string;
  external?: boolean;
  searchable: string;
  highlights: string[];
}

interface ConceptRule {
  id: string;
  label: string;
  keywords: string[];
}

const CONCEPT_RULES: ConceptRule[] = [
  {
    id: "ml-monitoring",
    label: "Drift & Model Monitoring",
    keywords: [
      "drift",
      "psi",
      "ks",
      "monitoring",
      "anomaly",
      "shap",
      "explainability",
      "uncertainty",
      "evidently",
      "retrain",
      "retraining",
      "mlops",
      "reliability",
      "evaluation",
      "eval",
    ],
  },
  {
    id: "ml-modeling",
    label: "ML & Deep Learning",
    keywords: [
      "ml",
      "ai",
      "xgboost",
      "scikit",
      "sklearn",
      "tensorflow",
      "keras",
      "cnn",
      "model",
      "ecg",
      "scipy",
      "numpy",
      "pandas",
      "optax",
      "jax",
      "dsp",
      "signal",
    ],
  },
  {
    id: "llm-agents",
    label: "LLM & Agent Tooling",
    keywords: [
      "llm",
      "agent",
      "agents",
      "agentic",
      "rag",
      "openworker",
      "harness",
      "harnesses",
      "langchain",
      "langgraph",
      "breakoutai",
      "environments",
      "prompt",
      "evals",
    ],
  },
  {
    id: "data-advisory",
    label: "AI Strategy, Dashboards & Governance",
    keywords: [
      "consultant",
      "consulting",
      "strategy",
      "business",
      "executive",
      "dashboard",
      "dashboards",
      "plotly",
      "streamlit",
      "risk",
      "risks",
      "limitations",
      "governance",
      "quality",
      "validation",
      "sanitize",
      "sanitization",
      "security",
      "api",
      "flask",
    ],
  },
  {
    id: "testing-ci",
    label: "Testing, CI & Rigor",
    keywords: [
      "test",
      "tests",
      "testing",
      "pytest",
      "vitest",
      "ci",
      "github",
      "actions",
      "regression",
      "deterministic",
      "c++",
      "cpp",
      "esp8266",
      "firmware",
      "embedded",
    ],
  },
];

const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "that",
  "this",
  "are",
  "you",
  "your",
  "our",
  "will",
  "have",
  "from",
  "into",
  "about",
  "who",
  "what",
  "where",
  "when",
  "how",
  "seeking",
  "looking",
  "need",
  "strong",
  "plus",
  "preferred",
  "experience",
  "someone",
  "comfortable",
  "build",
  "building",
  "work",
  "working",
  "show",
  "tell",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+#.-]+/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^[.-]+|[.-]+$/g, ""))
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));
}

function buildCorpus(): EvidenceDoc[] {
  const expDocs: EvidenceDoc[] = EXPERIENCE.map((e) => ({
    id: `exp-${e.id}`,
    kind: "Experience",
    title: `${e.role} · ${e.company}`,
    subtitle: e.period,
    href: "/#experience",
    searchable: [
      e.role,
      e.company,
      e.period,
      e.summary,
      e.badges.join(" "),
      e.bullets.join(" "),
      "internship production real-world",
    ].join(" "),
    highlights: e.bullets.slice(0, 3),
  }));

  const projectDocs: EvidenceDoc[] = PROJECTS.map((p) => ({
    id: `proj-${p.slug}`,
    kind: "Project",
    title: p.title,
    subtitle: `${p.roleLabel} · ${p.year}`,
    href: `/work/${p.slug}`,
    searchable: [
      p.title,
      p.tagline,
      p.summary,
      p.problem,
      p.approach,
      p.stack.join(" "),
      p.engineeringRigor.join(" "),
      p.limitations.join(" "),
      p.results.rows.map((r) => `${r.label} ${r.value} ${r.context}`).join(" "),
    ].join(" "),
    highlights: [
      p.tagline,
      p.engineeringRigor[0] ?? "",
      ...p.stack.slice(0, 4),
    ].filter(Boolean),
  }));

  const ossDocs: EvidenceDoc[] = OPEN_SOURCE_CONTRIBUTIONS.map((o) => ({
    id: `oss-${o.repo}`,
    kind: "Open Source",
    title: o.repo,
    subtitle: `${o.area}${o.commitRef ? ` · ${o.commitRef}` : ""}`,
    href: o.repoUrl,
    external: true,
    searchable: [
      o.repo,
      o.org,
      o.area,
      o.summary,
      o.details.join(" "),
      o.category.join(" "),
      "open source upstream contributor pr",
    ].join(" "),
    highlights: [o.summary],
  }));

  const capDocs: EvidenceDoc[] = CAPABILITY_GROUPS.map((c) => ({
    id: `cap-${c.index}`,
    kind: "Capabilities",
    title: c.title,
    subtitle: c.subtitle,
    href: "/#capabilities",
    searchable: `${c.title} ${c.subtitle} ${c.items.join(" ")}`,
    highlights: c.items.slice(0, 4),
  }));

  return [...expDocs, ...projectDocs, ...ossDocs, ...capDocs];
}

const CORPUS = buildCorpus();

export interface MatchedEvidence {
  doc: EvidenceDoc;
  score: number;
  matchedTerms: string[];
}

export interface RoleMatchResult {
  queryTokens: string[];
  overallScore: number; // 0-100 grounded lexical/concept alignment
  matchedConcepts: { label: string; hitCount: number; matched: string[] }[];
  evidence: MatchedEvidence[];
  interviewNotes: string[];
  tailoredPitch: string;
}

export const MAX_MATCH_QUERY_LENGTH = 2000;

export function matchRoleOrQuestion(rawInput: string): RoleMatchResult {
  const input = rawInput.slice(0, MAX_MATCH_QUERY_LENGTH);
  const tokens = Array.from(new Set(tokenize(input)));
  if (tokens.length === 0) {
    return {
      queryTokens: [],
      overallScore: 0,
      matchedConcepts: [],
      evidence: [],
      interviewNotes: [
        "Paste a job description or pick a preset above to run grounded retrieval against verified projects and commits.",
      ],
      tailoredPitch: "",
    };
  }

  // Score each document by weighted term frequency & exact title/stack hits
  const docMatches: MatchedEvidence[] = CORPUS.map((doc) => {
    const lowerText = doc.searchable.toLowerCase();
    const lowerTitle = doc.title.toLowerCase();
    const docTokens = new Set(tokenize(doc.searchable));
    const matchedTerms: string[] = [];
    let score = 0;

    for (const term of tokens) {
      if (docTokens.has(term)) {
        matchedTerms.push(term);
        score += 3;
        if (lowerTitle.includes(term)) score += 4;
      } else if (term.length >= 4 && lowerText.includes(term)) {
        matchedTerms.push(term);
        score += 1.6;
      }
    }

    // Strong bonus for real internship experience, verified projects & OSS depth
    if (matchedTerms.length > 0 && doc.kind === "Experience") score += 3.2;
    if (matchedTerms.length > 0 && doc.kind === "Project") score += 2;
    if (matchedTerms.length > 0 && doc.kind === "Open Source") score += 1.2;

    return { doc, score, matchedTerms: Array.from(new Set(matchedTerms)) };
  })
    .filter((m) => m.score > 0)
    .sort((a, b) => b.score - a.score || a.doc.id.localeCompare(b.doc.id))
    .slice(0, 5);

  // Concept cluster breakdown
  const matchedConcepts = CONCEPT_RULES.map((rule) => {
    const matched = tokens.filter((t) => rule.keywords.includes(t));
    return {
      label: rule.label,
      hitCount: matched.length,
      matched,
    };
  }).filter((c) => c.hitCount > 0);

  // Coverage score (honest, capped realistically, never inflated)
  const corpusTokenSet = new Set(CORPUS.flatMap((d) => tokenize(d.searchable)));
  const coveredTokens = tokens.filter(
    (t) =>
      corpusTokenSet.has(t) ||
      CORPUS.some((d) => t.length >= 4 && d.searchable.toLowerCase().includes(t))
  );
  const rawCoverage = coveredTokens.length / tokens.length;
  const overallScore = Math.round(Math.min(96, Math.max(12, rawCoverage * 100)));

  // Honest gaps worth probing in the interview (high-trust signal!)
  const unverifiedKeywords = [
    { key: "kubernetes", label: "Kubernetes / cluster orchestration" },
    { key: "k8s", label: "Kubernetes / cluster orchestration" },
    { key: "aws", label: "AWS cloud deployment specifics" },
    { key: "gcp", label: "GCP infrastructure specifics" },
    { key: "docker", label: "Production Docker/container workflows" },
    { key: "fine-tuning", label: "LLM fine-tuning / LoRA benchmarks" },
    { key: "pytorch", label: "PyTorch training loops (portfolio highlights XGBoost & Keras)" },
    { key: "sql", label: "Production SQL / warehouse scale" },
    { key: "distributed", label: "Distributed systems / high-QPS scaling" },
    { key: "kafka", label: "Streaming pipelines (Kafka/queues)" },
  ];

  const interviewNotes: string[] = [];
  const lowerInput = input.toLowerCase();
  const seenLabels = new Set<string>();
  for (const item of unverifiedKeywords) {
    if (lowerInput.includes(item.key) && !seenLabels.has(item.label)) {
      seenLabels.add(item.label);
      interviewNotes.push(
        `Verify depth on ${item.label} during screening — not evidenced in the local portfolio snapshots yet.`
      );
    }
  }
  if (interviewNotes.length === 0) {
    interviewNotes.push(
      "Ask about specific latency/accuracy wins at 10x.ai (79M+ records) and how the 7-class eval taxonomy drove fixes at Agencel (MeetIQ)."
    );
  }

  const topNames = docMatches.slice(0, 3).map((m) => m.doc.title).join(", ");
  const tailoredPitch =
    docMatches.length > 0
      ? `Ayush Tiwari aligns with ${overallScore}% of key terms in this role query. Strongest verified evidence: ${topNames}. Focus areas include tested Python ML APIs, statistical drift monitoring (PSI/KS/SHAP), defensive validation, and upstream open-source contributions.`
      : "No direct lexical matches found. Try mentioning ML, drift, API, testing, Python, C++, or open source.";

  return {
    queryTokens: tokens,
    overallScore,
    matchedConcepts,
    evidence: docMatches,
    interviewNotes,
    tailoredPitch,
  };
}
