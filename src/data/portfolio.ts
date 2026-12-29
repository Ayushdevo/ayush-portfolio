export type RoleLens = "all" | "ai-ml" | "backend-systems" | "open-source";

export interface ProjectMetric {
  label: string;
  value: string;
  note?: string;
}

export interface ArchitectureStep {
  stage: string;
  detail: string;
  tag: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  year: string;
  status: string;
  category: Exclude<RoleLens, "all">[];
  roleLabel: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  highlights: ProjectMetric[];
  problem: string;
  approach: string;
  engineeringRigor: string[];
  architecture: ArchitectureStep[];
  results: {
    heading: string;
    methodologyNote: string;
    rows: { label: string; value: string; context: string }[];
  };
  limitations: string[];
  interviewFocus: string;
}

export interface OpenSourceContribution {
  repo: string;
  org: string;
  area: "Agent Harness" | "ML Optimization" | "ML Monitoring" | "Static Analysis" | "Security" | "PDF / Imaging" | "API Reliability" | "Test Engineering";
  category: Exclude<RoleLens, "all">[];
  summary: string;
  commitRef?: string;
  repoUrl: string;
  details: string[];
}

export interface CapabilityGroup {
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const SITE = {
  name: "Ayush Tiwari",
  roleHeadline: "AI/ML & Software Engineer",
  heroLead:
    "I engineer reliable ML monitoring systems, hardened inference APIs, and production-grade tooling — backed by upstream open-source contributions.",
  heroSub:
    "Data Science & AI undergraduate at IIT Guwahati. Focused on bridging applied machine learning with disciplined software engineering: tests, edge-case hardening, honest evaluation, and clean systems.",
  availability: "Open to AI/ML & SWE internships and full-time roles",
  location: "India · Open to remote & relocation",
  email: "ayushtiwaridsai@gmail.com",
  github: "https://github.com/Ayushdevo",
  githubHandle: "Ayushdevo",
  linkedin: "https://www.linkedin.com/in/ayus-tiwari",
  linkedinHandle: "in/ayus-tiwari",
  kaggle: "https://www.kaggle.com/ayushtiwariiitg",
  resumePath: "/resume.pdf",
  // Update this once your new domain is connected (used for metadata, sitemap & OG tags)
  siteUrl: "https://ayushtiwari.tech",
  lastUpdated: "December 2026",
} as const;

export const RECRUITER_SNAPSHOT = [
  {
    label: "Target Roles",
    value: "AI/ML Engineer · Applied Scientist · Software Engineer (Backend / Systems)",
  },
  {
    label: "Education",
    value: "IIT Guwahati — Data Science & AI Undergraduate",
  },
  {
    label: "Open Source Signal",
    value: "Contributor across openworker, optax, evidently, OCRmyPDF & developer tooling",
  },
  {
    label: "Engineering Bar",
    value: "Tested APIs, input sanitization, CI workflows & reproducible evaluation",
  },
] as const;

export const ROLE_LENSES: { id: RoleLens; label: string; blurb: string }[] = [
  {
    id: "all",
    label: "All Work",
    blurb: "Full view across ML systems, production APIs, embedded reliability, and upstream open source.",
  },
  {
    id: "ai-ml",
    label: "AI / ML & MLOps",
    blurb: "Highlighted for ML Engineer & Applied AI recruiters: drift detection, SHAP attribution, CNN inference, and honest evals.",
  },
  {
    id: "backend-systems",
    label: "Backend & Systems",
    blurb: "Highlighted for SWE recruiters: hardened HTTP contracts, input validation, parser/security fixes, and CI-tested C++ firmware.",
  },
  {
    id: "open-source",
    label: "Open Source",
    blurb: "Verified engineering work inside external codebases — bug fixes, boundary hardening, docs, and end-to-end tests.",
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "sentinelml",
    index: "01",
    title: "SentinelML",
    shortTitle: "SentinelML",
    tagline: "Adaptive ML failure detection & root-cause monitoring engine.",
    summary:
      "End-to-end monitoring layer around deployed tabular classifiers combining PSI + KS drift tests, Isolation Forest anomaly detection, uncertainty scoring, SHAP attribution, and rule-based retraining alerts.",
    year: "2026",
    status: "Open Source · Prototype",
    category: ["ai-ml", "backend-systems"],
    roleLabel: "ML Systems · Full Build",
    stack: ["Python", "XGBoost", "scikit-learn", "SHAP", "SciPy", "Streamlit", "pytest"],
    githubUrl: "https://github.com/Ayushdevo/SentinelML",
    highlights: [
      { label: "Baseline ROC-AUC", value: "99.10%", note: "Held-out XGBoost" },
      { label: "Drifted Features", value: "4 / 8", note: "Simulated run" },
      { label: "Anomaly Rate", value: "10.72%", note: "2,500 prod rows" },
      { label: "Health Score", value: "74.3 / 100", note: "Status: WATCH" },
    ],
    problem:
      "Models that look great at training time silently degrade in production when feature distributions shift, unseen edge cases arrive, or prediction confidence collapses. Relying solely on offline accuracy misses operational failures until business metrics break.",
    approach:
      "Built a modular monitoring engine around an XGBoost baseline that evaluates production batches along four independent signals: statistical drift (PSI + two-sample KS), observation-level anomalies (Isolation Forest), probability uncertainty near P = 0.5, and SHAP feature attribution for HIGH-risk cases.",
    engineeringRigor: [
      "Added a DataSanitizer before drift scoring to explicitly handle non-finite (NaN/Inf) and zero-variance features instead of failing silently.",
      "Paired Population Stability Index (magnitude) with two-sample Kolmogorov-Smirnov tests (statistical significance) so teams distinguish noise from operationally meaningful shift.",
      "Separated hard retraining threshold triggers from the composite health score — allowing REVIEW / RETRAIN alerts even when the aggregate score sits in WATCH.",
      "Built robustness unit tests covering sanitization, KS drift computation, and SHAP root-cause ranking.",
    ],
    architecture: [
      { stage: "01 · Baseline", detail: "Reference dataset → XGBoost classifier", tag: "Model" },
      { stage: "02 · Sanitize", detail: "Non-finite & zero-variance checks", tag: "DataSanitizer" },
      { stage: "03 · Drift", detail: "PSI magnitude + two-sample KS test", tag: "Population" },
      { stage: "04 · Anomalies", detail: "Isolation Forest on unseen patterns", tag: "Observation" },
      { stage: "05 · Risk & SHAP", detail: "Uncertainty × anomaly → root-cause drivers", tag: "Explainability" },
      { stage: "06 · Action", detail: "Health score + hard-threshold retrain gate", tag: "Dashboard" },
    ],
    results: {
      heading: "Baseline & Simulated Monitoring Results",
      methodologyNote:
        "Baseline scores reflect held-out XGBoost classification performance and are intentionally separated from drift-detection accuracy. Monitoring numbers come from a 2,500-row simulated production run.",
      rows: [
        { label: "Baseline Accuracy / F1 / ROC-AUC", value: "98.00% / 96.39% / 99.10%", context: "Held-out evaluation (Precision 98.77%, Recall 94.12%)" },
        { label: "Model Health Score", value: "74.30 / 100 (WATCH)", context: "Transparent heuristic across drift, anomaly, uncertainty & risk" },
        { label: "Top Drifted Features (PSI)", value: "support_calls (0.5135)", context: "Also monthly_charges (0.4186), engagement_score (0.3483), usage_hours (0.2934)" },
        { label: "High-Uncertainty Predictions", value: "8.08% (202 rows)", context: "Predictions near decision boundary P(y=1) = 0.5" },
        { label: "Risk Segmentation", value: "10 HIGH · 450 MED · 2,040 LOW", context: "HIGH = anomalous AND high uncertainty" },
        { label: "Top SHAP Driver (HIGH-risk)", value: "support_calls (30.11%)", context: "Followed by tenure (28.75%) — stable globally, decisive locally" },
      ],
    },
    limitations: [
      "The aggregate health score is a transparent heuristic formula, not a learned or calibrated failure probability.",
      "SHAP attributions reflect model-attributed drivers for risky observations, not proof of real-world causality.",
      "Monitoring metrics are validated on a simulated 2,500-sample production batch rather than live traffic.",
    ],
    interviewFocus:
      "Ask me why tenure can show zero population-level drift yet rank #2 in SHAP attribution for HIGH-risk observations, or why combining PSI with KS beats using either alone.",
  },
  {
    slug: "cardiosense-ai",
    index: "02",
    title: "CardioSense AI",
    shortTitle: "CardioSense AI",
    tagline: "Deep-learning ECG analysis system with a hardened Flask HTTP API.",
    summary:
      "CNN-based ECG waveform classification (Normal / Abnormal) paired with SciPy R-peak heart-rate estimation, strict CSV validation, concurrent plot isolation, and an automated pytest verification suite.",
    year: "2026",
    status: "Deployable · Render Ready",
    category: ["ai-ml", "backend-systems"],
    roleLabel: "Deep Learning · API Engineering",
    stack: ["Python", "TensorFlow / Keras", "Flask", "SciPy", "NumPy", "Matplotlib", "pytest"],
    githubUrl: "https://github.com/Ayushdevo/cardiosense-ai",
    highlights: [
      { label: "Dataset", value: "MIT-BIH", note: "Arrhythmia ECG" },
      { label: "Upload Guard", value: "10 MB max", note: "HTTP 400 / 413 / 500" },
      { label: "Min Samples", value: "≥ 400", note: "Strict finite check" },
      { label: "Workers", value: "1 gunicorn", note: "Single CNN in RAM" },
    ],
    problem:
      "Demo ML web apps commonly accept malformed uploads, silently drop NaN rows (corrupting signal timing), leak matplotlib state across concurrent requests, or expose raw stack traces to users.",
    approach:
      "Wrapped a TensorFlow/Keras CNN trained on MIT-BIH arrhythmia signals inside a defensively engineered Flask API and web UI. Added strict preflight and server-side CSV validation, deterministic error contracts, synthetic demo tooling, and pytest coverage around the real checked-in model.",
    engineeringRigor: [
      "Rejects missing, infinite, non-numeric, coerced-boolean, and constant ECG samples outright instead of silently dropping gaps and distorting waveform timing.",
      "Fixed plot MIME mismatches, CMYK image conversion edge cases, and figure cleanup paths so Matplotlib figures are released even when layout or drawing fails.",
      "Exposed a clean JSON API (/api/analyze) returning structured HTTP 400/413/500 errors without leaking internal file paths or stack traces; full details stay in server logs.",
      "Configured single-worker Gunicorn deployment to hold one copy of the CNN in memory and shipped a synthetic demo CSV generator so no personal ECG data is required to test.",
    ],
    architecture: [
      { stage: "01 · Upload", detail: "Header-bearing CSV (≤10 MB, 1 file)", tag: "HTTP POST" },
      { stage: "02 · Validate", detail: "Row-width, finite numeric & variance checks", tag: "Preflight" },
      { stage: "03 · Normalize", detail: "First 400 samples normalized for CNN input", tag: "Signal" },
      { stage: "04 · Inference", detail: "Keras CNN Normal / Abnormal + confidence", tag: "Model" },
      { stage: "05 · R-Peak BPM", detail: "SciPy peak intervals at 360 Hz reference", tag: "DSP" },
      { stage: "06 · Render", detail: "Isolated figure → PNG data URI JSON response", tag: "Response" },
    ],
    results: {
      heading: "Engineering & API Reliability Guarantees",
      methodologyNote:
        "This project emphasizes production-safe ML serving and validation rather than clinical accuracy claims. All automated checks run via pytest against the checked-in CNN artifact.",
      rows: [
        { label: "API Contract", value: "POST /api/analyze", context: "Returns result, confidence, heart_rate (BPM or null), advice, plot URI" },
        { label: "Error Handling", value: "400 / 413 / 500 JSON", context: "Sanitized client responses; stack traces retained in server logs" },
        { label: "Test Coverage Scope", value: "pytest suite", context: "Model startup, CSV validation, concurrent plot isolation, probability bounds" },
        { label: "Relative Path Startup", value: "CWD-independent", context: "Model loads relative to app.py for predictable container/service startup" },
        { label: "Zero-PHI Testing", value: "generate_demo_csv.py", context: "Synthetic waveform exercises the pipeline without personal health data" },
      ],
    },
    limitations: [
      "BPM calculation assumes a 360 Hz sampling rate; recordings sampled at other rates produce mis-scaled BPM estimates.",
      "TensorFlow runtime carries a high memory footprint and noticeable cold-start latency on free-tier hosting.",
      "Explicitly an engineering and educational prototype — not validated or intended for medical diagnosis.",
    ],
    interviewFocus:
      "Ask me how we prevent silent timing corruption in time-series ingestion and how Matplotlib state isolation avoids cross-request rendering bugs in Flask.",
  },
  {
    slug: "power-wastage-reduction",
    index: "03",
    title: "Power Wastage Reduction",
    shortTitle: "ESP8266 Control Firmware",
    tagline: "Occupancy-aware embedded controller with host-side C++ unit tests & CI.",
    summary:
      "ESP8266 NodeMCU firmware combining directional dual-IR beam sequencing, advisory PIR motion, DHT11 thermal hysteresis, and LDR lighting control — verified with deterministic host-side C++ tests in GitHub Actions.",
    year: "2026",
    status: "Verified in Host CI",
    category: ["backend-systems"],
    roleLabel: "Embedded C++ · Reliability",
    stack: ["C++11", "ESP8266", "Arduino", "State Machines", "Unit Testing", "GitHub Actions"],
    githubUrl: "https://github.com/Ayushdevo/minor",
    highlights: [
      { label: "Compiler Flags", value: "-Wall -Werror", note: "Zero-warning C++11" },
      { label: "Sensor Channels", value: "5 inputs", note: "2× IR, PIR, DHT11, LDR" },
      { label: "Fan Hysteresis", value: "28° / 26°C", note: "Prevents relay chatter" },
      { label: "CI Testing", value: "Host-side", note: "Automated via Actions" },
    ],
    problem:
      "Naive PIR-only room automation shuts lights off on stationary occupants, while raw threshold checks rapidly chatter relays near temperature or ambient-light boundaries.",
    approach:
      "Designed a hardware-decoupled C++ controller implementing directional dual-IR beam sequencing with debounce, crossing timeouts, and ambiguous-event accounting. Kept PIR strictly advisory and applied hysteresis to both thermal fan control and LDR outdoor lighting.",
    engineeringRigor: [
      "Decoupled core control logic from Arduino hardware headers so deterministic state-machine tests compile and execute on any host machine with g++ -Wall -Wextra -Werror.",
      "Handled partial/ambiguous crossings explicitly with timeout recovery and a nonnegative occupancy counter instead of letting counts drift negative.",
      "Added serial command overrides (STATUS, RESET, COUNT n) for bench debugging and manual count reconciliation.",
      "Documented exact electrical precautions, relay polarity caveats, and failure modes honestly — separating historical serial logs from controlled accuracy benchmarks.",
    ],
    architecture: [
      { stage: "01 · Dual IR", detail: "Outside/Inside beam sequencing + debounce", tag: "Occupancy" },
      { stage: "02 · Advisory PIR", detail: "Tracks motion without resetting steady count", tag: "Safety" },
      { stage: "03 · Environment", detail: "DHT11 temp/humidity + LDR light divider", tag: "Sensors" },
      { stage: "04 · Hysteresis", detail: "Fan 28/26°C & outdoor ADC ≤250 / ≥350", tag: "Control" },
      { stage: "05 · Relays", detail: "Indoor light, fan, outdoor light outputs", tag: "Actuation" },
      { stage: "06 · Host CI", detail: "Deterministic C++11 unit tests on GitHub", tag: "Quality" },
    ],
    results: {
      heading: "Historical Observations & Verification Scope",
      methodologyNote:
        "Historical serial observations were logged during bench testing; they are reported transparently as prototype observations rather than controlled energy-savings claims.",
      rows: [
        { label: "Balanced Entry/Exit Log", value: "2 in / 2 out → 0", context: "Logged 24 uncertain events alongside PIR motion signal" },
        { label: "Net Occupancy Log", value: "4 in / 1 out → 3", context: "Logged 5 uncertain events; counter stayed nonnegative" },
        { label: "Darkness Response", value: "LDR ADC 53 → ON", context: "Outdoor relay command asserted below dark threshold" },
        { label: "Invalid DHT Fallback", value: "Light ON · Fan OFF", context: "Safe degraded mode when temperature reading fails" },
        { label: "Automated Verification", value: "GitHub Actions CI", context: "Strict C++11 host-side controller test suite" },
      ],
    },
    limitations: [
      "Two IR beams cannot disambiguate all simultaneous crossings; missed events can accumulate occupancy drift over long runs.",
      "No physical power-meter savings percentage was measured; relay commands alone do not prove physical contact switching.",
      "Occupancy count does not persist across ESP8266 resets; not intended for unattended mains-voltage switching.",
    ],
    interviewFocus:
      "Ask me how decoupling embedded business logic from MCU hardware enables fast deterministic CI testing without a physical board attached.",
  },
  {
    slug: "opensource-intelligence-platform",
    index: "04",
    title: "OpenSource Intelligence Platform",
    shortTitle: "OSS Intelligence",
    tagline: "GitHub AI repository ingestion pipeline & interactive trend dashboard.",
    summary:
      "Lightweight Python pipeline that pulls AI repository metadata from the GitHub API, persists raw CSV snapshots, analyzes ecosystem trends with Pandas/NumPy, and surfaces insights through Plotly.",
    year: "2026",
    status: "Prototype · Local Pipeline",
    category: ["ai-ml", "open-source"],
    roleLabel: "Data Pipeline · Analytics",
    stack: ["Python", "Pandas", "NumPy", "Plotly", "Requests", "GitHub API"],
    githubUrl: "https://github.com/Ayushdevo/OpenSource-Intelligence-Platform",
    highlights: [
      { label: "Modules", value: "3 stages", note: "fetch → analyze → dash" },
      { label: "Data Source", value: "GitHub API", note: "AI repo metadata" },
      { label: "Storage", value: "Raw CSV", note: "Reproducible snapshots" },
      { label: "Visuals", value: "Plotly", note: "Interactive exploration" },
    ],
    problem:
      "Tracking fast-moving AI open-source repositories manually makes it hard to compare momentum, language adoption, and ecosystem shifts consistently over time.",
    approach:
      "Separated concerns across three focused modules: authenticated API ingestion (fetch_github.py), reproducible metric computation (analyze.py), and interactive visual exploration (dashboard.py).",
    engineeringRigor: [
      "Kept secrets out of source control using python-dotenv and persisted raw snapshots locally so analysis runs without hitting API rate limits repeatedly.",
      "Modularized ingestion, transformation, and dashboard layers so each stage can be inspected or replaced independently.",
    ],
    architecture: [
      { stage: "01 · Ingest", detail: "fetch_github.py queries GitHub AI repos", tag: "API" },
      { stage: "02 · Snapshot", detail: "Stores github_ai_repos.csv in data/raw", tag: "Storage" },
      { stage: "03 · Analyze", detail: "analyze.py computes ecosystem metrics", tag: "Pandas" },
      { stage: "04 · Visualize", detail: "dashboard.py renders interactive charts", tag: "Plotly" },
    ],
    results: {
      heading: "Pipeline Architecture",
      methodologyNote:
        "Early-stage local prototype — included here to reflect data engineering and ecosystem research tooling. Next step is scheduled ingestion, historical time-series diffs, and README documentation.",
      rows: [
        { label: "Ingestion", value: "src/fetch_github.py", context: "Collects structured repository metadata via Requests" },
        { label: "Analysis", value: "src/analyze.py", context: "Pandas/NumPy aggregation over raw snapshot" },
        { label: "Dashboard", value: "src/dashboard.py", context: "Interactive Plotly visualization layer" },
      ],
    },
    limitations: [
      "Currently a local snapshot prototype without automated cron scheduling, retry/backoff queues, or a live hosted endpoint.",
      "Repository README is minimal — planned next pass includes schema documentation and automated tests.",
    ],
    interviewFocus:
      "Ask me how I would evolve this into an incremental warehouse pipeline with rate-limit backoff, dbt-style modeling, and star-velocity anomaly detection.",
  },
];

export const OPEN_SOURCE_CONTRIBUTIONS: OpenSourceContribution[] = [
  {
    repo: "andrewyng/openworker",
    org: "Andrew Ng · openworker",
    area: "Agent Harness",
    category: ["ai-ml", "open-source", "backend-systems"],
    summary:
      "Aligned OpenShell install prompt to pinned 0.1.2, added end-to-end composer PDF materialization coverage, and authored cross-platform contributor setup & validation docs.",
    commitRef: "906e6a56 · 81aecf9d",
    repoUrl: "https://github.com/andrewyng/openworker",
    details: [
      "fix(gui): aligned OpenShell install prompt with pinned 0.1.2",
      "Added end-to-end test coverage for composer PDF materialization",
      "Corrected Windows/macOS bootstrap guidance and Vitest focused test commands",
    ],
  },
  {
    repo: "google-deepmind/optax",
    org: "Google DeepMind",
    area: "ML Optimization",
    category: ["ai-ml", "open-source"],
    summary:
      "Contributed code changes and pull requests to DeepMind's JAX gradient processing & optimization library.",
    repoUrl: "https://github.com/google-deepmind/optax",
    details: [
      "Worked inside production JAX/Optax numerical optimization codepaths",
      "Confirm exact PR numbers & merge links before sharing externally",
    ],
  },
  {
    repo: "evidentlyai/evidently",
    org: "Evidently AI",
    area: "ML Monitoring",
    category: ["ai-ml", "open-source"],
    summary:
      "Contributed fixes around statistical testing and missing-value edge cases in open-source ML monitoring and data drift tooling.",
    repoUrl: "https://github.com/evidentlyai/evidently",
    details: [
      "Directly aligned with production drift monitoring work in SentinelML",
      "Confirm exact PR numbers & merge links before sharing externally",
    ],
  },
  {
    repo: "tirth8205/code-review-graph",
    org: "code-review-graph",
    area: "Static Analysis",
    category: ["backend-systems", "open-source"],
    summary:
      "Fixed parser symbol resolution so shadowed Python and JS/TS bare function calls remain accurately unresolved instead of falsely linking.",
    commitRef: "8155950",
    repoUrl: "https://github.com/tirth8205/code-review-graph",
    details: [
      "Prevents false-positive call-graph edges when local bindings shadow module-level names",
    ],
  },
  {
    repo: "Graphify-Labs/graphify",
    org: "Graphify Labs",
    area: "Security",
    category: ["backend-systems", "open-source"],
    summary:
      "Hardened terse source_line file reads to stay strictly confined within the graph root directory (path traversal protection).",
    commitRef: "48b5c88",
    repoUrl: "https://github.com/Graphify-Labs/graphify",
    details: [
      "Security boundary fix preventing arbitrary out-of-root file reads during graph rendering",
    ],
  },
  {
    repo: "ocrmypdf/OCRmyPDF",
    org: "OCRmyPDF",
    area: "PDF / Imaging",
    category: ["backend-systems", "open-source"],
    summary:
      "Ensured image dimensions stay strictly positive when downsampling extremely thin/small images for max_pixels limits.",
    commitRef: "0d541a8",
    repoUrl: "https://github.com/ocrmypdf/OCRmyPDF",
    details: [
      "Fixes degenerate zero-dimension edge case during automated OCR preprocessing",
    ],
  },
  {
    repo: "Thysrael/Horizon",
    org: "Horizon",
    area: "API Reliability",
    category: ["backend-systems", "open-source"],
    summary:
      "Handled nullable/missing author fields in GitHub repository release payloads without crashing release ingestion.",
    commitRef: "abd2867",
    repoUrl: "https://github.com/Thysrael/Horizon",
    details: [
      "Defensive parsing fix for external GitHub REST API responses",
    ],
  },
  {
    repo: "Ayushdevo/openclaw",
    org: "openclaw (fork)",
    area: "Test Engineering",
    category: ["backend-systems", "open-source", "ai-ml"],
    summary:
      "Added regression test coverage verifying saved retirement completion state through the update ledger.",
    commitRef: "d6e237685",
    repoUrl: "https://github.com/Ayushdevo/openclaw",
    details: [
      "Locks down ledger state-transition behavior under persistence",
    ],
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    index: "01",
    title: "AI / ML & Evaluation",
    subtitle: "Modeling, drift, explainability & applied LLMs",
    items: [
      "XGBoost, scikit-learn & TensorFlow / Keras",
      "LLM Applications, RAG & Agent Workflows",
      "Drift Detection (PSI, KS) & Isolation Forest",
      "SHAP Attribution & Uncertainty Estimation",
      "SciPy Signal Processing & MIT-BIH ECG DSP",
      "Reproducible Evaluation & Honest Baselines",
    ],
  },
  {
    index: "02",
    title: "Backend & Systems",
    subtitle: "Reliable APIs, parsers & embedded control",
    items: [
      "Python, C++11, TypeScript & SQL",
      "Flask / REST API Contracts & Input Validation",
      "Security Boundary & Path-Confinement Hardening",
      "Gunicorn, Render & Containerized Serving",
      "State Machines & Hysteresis Control Logic",
      "Static Analysis & External API Resilience",
    ],
  },
  {
    index: "03",
    title: "Quality, MLOps & Tooling",
    subtitle: "Engineering rigor that ships cleanly",
    items: [
      "pytest, Vitest & Host-Side C++ Unit Tests",
      "GitHub Actions CI & Compiler Warning Gates",
      "Pandas, NumPy, Plotly & Streamlit Dashboards",
      "Git, Upstream OSS Review & Documentation",
      "Next.js, React & Tailwind CSS",
      "Data Sanitization & Failure-Mode Analysis",
    ],
  },
];

export const EXPERIENCE_NOTE = {
  heading: "Education & Availability",
  entries: [
    {
      period: "Present",
      title: "B.Sc. / Undergraduate — Data Science & AI",
      org: "Indian Institute of Technology (IIT) Guwahati",
      note: "Focused on machine learning systems, LLM engineering, signal processing, and software reliability. (Confirm exact degree wording & graduation year in src/data/portfolio.ts.)",
    },
    {
      period: "Add Experience",
      title: "Internships, Research, or TA Roles",
      org: "Optional timeline slot",
      note: "Drop in your internship, hackathon, or research experience here to complete the recruiter timeline.",
    },
  ],
} as const;
