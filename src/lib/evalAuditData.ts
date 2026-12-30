// Synthetic meeting-transcript evaluation audit dataset inspired by Ayush's
// AI Product Quality internship at Agencel (MeetIQ). Zero real customer data.

export type EvalLabel =
  | "TP"
  | "FP"
  | "FN"
  | "DUP"
  | "MALFORMED"
  | "UNSCORABLE"
  | "UNPROVEN";

export interface EvalTaxonomyDef {
  code: EvalLabel;
  name: string;
  definition: string;
  severity: "pass" | "warn" | "fail";
  shortHint: string;
}

export const EVAL_TAXONOMY: EvalTaxonomyDef[] = [
  {
    code: "TP",
    name: "True Positive",
    definition: "Claim is factually accurate and directly supported by transcript evidence.",
    severity: "pass",
    shortHint: "Verified by span",
  },
  {
    code: "FP",
    name: "False Positive",
    definition: "Claim contradicts the transcript, swaps speaker/owner, or hallucinates detail.",
    severity: "fail",
    shortHint: "Wrong / hallucinated",
  },
  {
    code: "FN",
    name: "False Negative",
    definition: "Material decision or action item present in transcript was missed by summary.",
    severity: "fail",
    shortHint: "Missed from source",
  },
  {
    code: "DUP",
    name: "Duplicate",
    definition: "Repeats an already captured claim or action item with no new signal.",
    severity: "warn",
    shortHint: "Redundant entry",
  },
  {
    code: "MALFORMED",
    name: "Malformed",
    definition: "Broken output format, truncated text, or invalid JSON/schema field.",
    severity: "fail",
    shortHint: "Schema / format break",
  },
  {
    code: "UNSCORABLE",
    name: "Unscorable",
    definition: "Source transcript is garbled, cut off, or lacks context needed to judge.",
    severity: "warn",
    shortHint: "Ambiguous source",
  },
  {
    code: "UNPROVEN",
    name: "Unproven",
    definition: "Plausible-sounding claim with no direct evidence span confirming or refuting it.",
    severity: "warn",
    shortHint: "Missing citation",
  },
];

export interface TranscriptLine {
  id: string;
  time: string;
  speaker: string;
  text: string;
}

export interface EvalAuditClaim {
  id: string;
  section: "Summary" | "Action Item" | "Risk" | "Coverage Check";
  claim: string;
  expertLabel: EvalLabel;
  evidenceLineId?: string;
  rationale: string;
}

export const SYNTHETIC_TRANSCRIPT: TranscriptLine[] = [
  {
    id: "t1",
    time: "00:12",
    speaker: "Priya (PM)",
    text: "Let's finalize Q4 pricing by Friday so legal has the whole next week to review.",
  },
  {
    id: "t2",
    time: "00:44",
    speaker: "Rohan (Eng)",
    text: "I can migrate the analytics queries off CSV scans by Thursday, assuming schema stays frozen.",
  },
  {
    id: "t3",
    time: "01:18",
    speaker: "Priya (PM)",
    text: "Great — Rohan owns the migration. Meera, please draft the client rollout FAQ by Monday.",
  },
  {
    id: "t4",
    time: "01:55",
    speaker: "Meera (Ops)",
    text: "[audio dropout — ...we should check the... region latency before launch...]",
  },
  {
    id: "t5",
    time: "02:31",
    speaker: "Rohan (Eng)",
    text: "Also note: enterprise SSO is blocked until the identity team approves the SAML metadata.",
  },
];

export const SYNTHETIC_CLAIMS: EvalAuditClaim[] = [
  {
    id: "c1",
    section: "Action Item",
    claim: "Rohan will migrate analytics queries off CSV scans by Thursday (pending frozen schema).",
    expertLabel: "TP",
    evidenceLineId: "t2",
    rationale: "Exact owner, scope, deadline, and dependency all match line 00:44 verbatim.",
  },
  {
    id: "c2",
    section: "Action Item",
    claim: "Priya will draft the client rollout FAQ by Monday.",
    expertLabel: "FP",
    evidenceLineId: "t3",
    rationale: "Incorrect owner attribution — Priya assigned the FAQ to Meera, not herself.",
  },
  {
    id: "c3",
    section: "Summary",
    claim: "The team agreed to increase enterprise tier pricing by 15%.",
    expertLabel: "UNPROVEN",
    evidenceLineId: "t1",
    rationale: "Transcript mentions finalizing Q4 pricing by Friday, never a 15% increase — unsupported claim.",
  },
  {
    id: "c4",
    section: "Action Item",
    claim: "Owner: Rohan | Task: Migrate queries | Due: {truncated...",
    expertLabel: "MALFORMED",
    rationale: "Output truncated mid-schema, breaking downstream structured parsing.",
  },
  {
    id: "c5",
    section: "Risk",
    claim: "Region latency issue confirmed at launch in EU-West.",
    expertLabel: "UNSCORABLE",
    evidenceLineId: "t4",
    rationale: "Line 01:55 has an audio dropout; cannot reliably confirm or refute region latency.",
  },
  {
    id: "c6",
    section: "Action Item",
    claim: "Rohan owns migrating the analytics queries off CSV scans.",
    expertLabel: "DUP",
    evidenceLineId: "t3",
    rationale: "Duplicates Claim #1 without adding new decision or timeline information.",
  },
  {
    id: "c7",
    section: "Coverage Check",
    claim: "[Missing] Enterprise SSO is blocked pending SAML metadata approval from the identity team.",
    expertLabel: "FN",
    evidenceLineId: "t5",
    rationale: "High-severity launch blocker stated at 02:31 was completely omitted from the AI summary.",
  },
];

export interface EvalScoreSummary {
  total: number;
  audited: number;
  counts: Record<EvalLabel, number>;
  precisionPct: number | null;
  recallPct: number | null;
  nonVerifiedRatePct: number | null;
  verdict: "PENDING" | "PASS" | "HOLD — NEEDS FIXES";
}

export function computeEvalMetrics(
  labels: Record<string, EvalLabel>
): EvalScoreSummary {
  const counts: Record<EvalLabel, number> = {
    TP: 0,
    FP: 0,
    FN: 0,
    DUP: 0,
    MALFORMED: 0,
    UNSCORABLE: 0,
    UNPROVEN: 0,
  };
  let audited = 0;
  for (const c of SYNTHETIC_CLAIMS) {
    const l = labels[c.id];
    if (l) {
      counts[l]++;
      audited++;
    }
  }

  const precDenom = counts.TP + counts.FP + counts.UNPROVEN;
  const recDenom = counts.TP + counts.FN;
  const precisionPct = precDenom > 0 ? Math.round((counts.TP / precDenom) * 100) : null;
  const recallPct = recDenom > 0 ? Math.round((counts.TP / recDenom) * 100) : null;
  const defectCount = counts.FP + counts.FN + counts.MALFORMED + counts.UNPROVEN;
  const nonVerifiedRatePct =
    audited > 0 ? Math.round((defectCount / audited) * 100) : null;

  const verdict: EvalScoreSummary["verdict"] =
    audited === 0
      ? "PENDING"
      : counts.FP === 0 && counts.MALFORMED === 0 && (precisionPct ?? 0) >= 85
      ? "PASS"
      : "HOLD — NEEDS FIXES";

  return {
    total: SYNTHETIC_CLAIMS.length,
    audited,
    counts,
    precisionPct,
    recallPct,
    nonVerifiedRatePct,
    verdict,
  };
}

export interface AnnotatorAgreement {
  compared: number;
  agreed: number;
  agreementPct: number | null;
  mismatches: {
    claimId: string;
    reviewerLabel: EvalLabel;
    expertLabel: EvalLabel;
  }[];
}

export function computeAnnotatorAgreement(
  labels: Record<string, EvalLabel>
): AnnotatorAgreement {
  let compared = 0;
  let agreed = 0;
  const mismatches: AnnotatorAgreement["mismatches"] = [];

  for (const claim of SYNTHETIC_CLAIMS) {
    const reviewerLabel = labels[claim.id];
    if (!reviewerLabel) continue;
    compared++;
    if (reviewerLabel === claim.expertLabel) {
      agreed++;
    } else {
      mismatches.push({
        claimId: claim.id,
        reviewerLabel,
        expertLabel: claim.expertLabel,
      });
    }
  }

  return {
    compared,
    agreed,
    agreementPct: compared > 0 ? Math.round((agreed / compared) * 100) : null,
    mismatches,
  };
}

function escapeCsvCell(value: string): string {
  const safe = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function formatEvalAuditCsv(labels: Record<string, EvalLabel>): string {
  const header = ["id", "section", "claim", "reviewer_label", "expert_label", "agreement", "rationale"]
    .map(escapeCsvCell)
    .join(",");
  const rows = SYNTHETIC_CLAIMS.map((c) => {
    const rev = labels[c.id] ?? "";
    const agreement = rev ? (rev === c.expertLabel ? "MATCH" : "DIFF") : "UNAUDITED";
    return [c.id, c.section, c.claim, rev, c.expertLabel, agreement, c.rationale]
      .map(escapeCsvCell)
      .join(",");
  });
  return [header, ...rows].join("\n");
}
