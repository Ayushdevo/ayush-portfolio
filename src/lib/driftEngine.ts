// Deterministic client-side drift statistics mirroring SentinelML's methodology.
// Uses seeded PRNG (Mulberry32) so slider adjustments produce smooth, reproducible curves.

export interface DriftParams {
  meanShift: number; // standard deviations shifted (-1.5 to +2.5)
  varianceScale: number; // spread multiplier (0.6 to 2.2)
  outlierRate: number; // fraction of tail anomalies (0 to 0.25)
  sampleCount?: number;
  seed?: number;
}

export interface DriftHistogramBin {
  label: string;
  start: number;
  end: number;
  refPct: number;
  prodPct: number;
  psiContribution: number;
}

export interface DriftAnalysis {
  bins: DriftHistogramBin[];
  psi: number;
  psiStatus: "STABLE" | "MODERATE" | "HIGH";
  ksStat: number;
  ksCritical05: number;
  ksSignificant: boolean;
  anomalyRatePct: number;
  uncertaintyRatePct: number;
  healthScore: number;
  healthStatus: "HEALTHY" | "WATCH" | "CRITICAL";
  recommendation: "MONITOR" | "REVIEW / RETRAIN" | "RETRAIN NOW";
  reasons: string[];
  refMean: number;
  prodMean: number;
  refStd: number;
  prodStd: number;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function sampleStandardNormal(rand: () => number): number {
  const u1 = Math.max(rand(), 1e-12);
  const u2 = rand();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

function clampNumber(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, value));
}

function meanAndStd(values: number[]): { mean: number; std: number } {
  const n = values.length;
  if (n === 0) return { mean: 0, std: 0 };
  const mean = values.reduce((acc, v) => acc + v, 0) / n;
  const variance =
    values.reduce((acc, v) => acc + (v - mean) * (v - mean), 0) / n;
  return { mean, std: Math.sqrt(variance) };
}

/** Exact two-sample Kolmogorov-Smirnov D-statistic via sorted two-pointer sweep. */
function computeKsStatistic(a: number[], b: number[]): number {
  const sa = [...a].sort((x, y) => x - y);
  const sb = [...b].sort((x, y) => x - y);
  const na = sa.length;
  const nb = sb.length;
  let i = 0;
  let j = 0;
  let maxDiff = 0;

  while (i < na && j < nb) {
    const val = Math.min(sa[i], sb[j]);
    while (i < na && sa[i] <= val) i++;
    while (j < nb && sb[j] <= val) j++;
    const diff = Math.abs(i / na - j / nb);
    if (diff > maxDiff) maxDiff = diff;
  }
  return maxDiff;
}

export const DRIFT_PRESETS: {
  id: string;
  label: string;
  description: string;
  params: DriftParams;
}[] = [
  {
    id: "stable",
    label: "Stable Baseline",
    description: "Production matches training distribution cleanly.",
    params: { meanShift: 0.05, varianceScale: 1.0, outlierRate: 0.02 },
  },
  {
    id: "moderate",
    label: "Covariate Shift",
    description: "Gradual user-behavior shift requiring watch alerts.",
    params: { meanShift: 0.45, varianceScale: 1.18, outlierRate: 0.05 },
  },
  {
    id: "sentinel",
    label: "SentinelML Incident",
    description: "Simulates high feature drift + >10% anomaly rate.",
    params: { meanShift: 0.85, varianceScale: 1.4, outlierRate: 0.11 },
  },
  {
    id: "severe",
    label: "Outage / Corruption",
    description: "Major upstream pipeline shift + spike in extremes.",
    params: { meanShift: 1.55, varianceScale: 1.75, outlierRate: 0.18 },
  },
];

export function analyzeDrift(params: DriftParams): DriftAnalysis {
  const meanShift = clampNumber(params.meanShift, -2.5, 3.0, 0);
  const varianceScale = clampNumber(params.varianceScale, 0.25, 3.5, 1);
  const outlierRate = clampNumber(params.outlierRate, 0, 0.5, 0);
  const n = Math.round(clampNumber(params.sampleCount ?? 600, 50, 5000, 600));
  const seed = Number.isFinite(params.seed) ? Math.floor(params.seed as number) : 42;
  const refRand = mulberry32(seed);
  const prodRand = mulberry32(seed + 1295);

  // Reference feature: normalized service usage (centered at 50, std 12)
  const baseMean = 50;
  const baseStd = 12;

  const refValues: number[] = [];
  for (let i = 0; i < n; i++) {
    refValues.push(baseMean + sampleStandardNormal(refRand) * baseStd);
  }

  const prodValues: number[] = [];
  for (let i = 0; i < n; i++) {
    const isOutlier = prodRand() < outlierRate;
    if (isOutlier) {
      // Inject tail anomaly outside normal training range
      const dir = prodRand() < 0.78 ? 1 : -1;
      const mag = 2.6 + prodRand() * 1.4;
      prodValues.push(baseMean + dir * mag * baseStd);
    } else {
      const z = sampleStandardNormal(prodRand);
      prodValues.push(
        baseMean +
          meanShift * baseStd +
          z * (baseStd * varianceScale)
      );
    }
  }

  const refStats = meanAndStd(refValues);
  const prodStats = meanAndStd(prodValues);

  // 10 fixed-width bins spanning the visible domain
  const minEdge = 10;
  const maxEdge = 100;
  const numBins = 10;
  const width = (maxEdge - minEdge) / numBins;
  const refCounts = new Array<number>(numBins).fill(0);
  const prodCounts = new Array<number>(numBins).fill(0);

  for (const v of refValues) {
    const idx = Math.max(
      0,
      Math.min(numBins - 1, Math.floor((v - minEdge) / width))
    );
    refCounts[idx]++;
  }
  for (const v of prodValues) {
    const idx = Math.max(
      0,
      Math.min(numBins - 1, Math.floor((v - minEdge) / width))
    );
    prodCounts[idx]++;
  }

  const eps = 1e-4;
  let psi = 0;
  const bins: DriftHistogramBin[] = refCounts.map((rc, i) => {
    const pc = prodCounts[i];
    const pRef = Math.max(rc / n, eps);
    const pProd = Math.max(pc / n, eps);
    const contribution = (pProd - pRef) * Math.log(pProd / pRef);
    psi += contribution;
    const start = Math.round(minEdge + i * width);
    const end = Math.round(start + width);
    return {
      label: `${start}`,
      start,
      end,
      refPct: (rc / n) * 100,
      prodPct: (pc / n) * 100,
      psiContribution: contribution,
    };
  });

  const psiStatus: DriftAnalysis["psiStatus"] =
    psi < 0.1 ? "STABLE" : psi < 0.25 ? "MODERATE" : "HIGH";

  // Two-sample KS statistic and approximate alpha=0.05 threshold
  const ksStat = computeKsStatistic(refValues, prodValues);
  const ksCritical05 = 1.36 * Math.sqrt((n + n) / (n * n));
  const ksSignificant = ksStat > ksCritical05;

  // Tail anomaly proxy (|z| > 2.3 relative to reference mean/std)
  const safeRefStd = refStats.std > 1e-9 ? refStats.std : 1;
  const anomalyCount = prodValues.filter(
    (v) => Math.abs((v - refStats.mean) / safeRefStd) > 2.3
  ).length;
  const anomalyRatePct = (anomalyCount / n) * 100;

  // Simulated boundary uncertainty rises as production leaves training support
  const uncertaintyRatePct = Math.min(
    42,
    Math.max(
      2.4,
      2.8 +
        Math.abs(meanShift) * 6.5 +
        Math.max(0, varianceScale - 1) * 9.5 +
        anomalyRatePct * 0.22
    )
  );

  // Transparent heuristic health score (0-100), mirroring SentinelML design
  const penaltyPsi = Math.min(40, psi * 48);
  const penaltyAnomaly = Math.min(30, anomalyRatePct * 1.45);
  const penaltyUncertainty = Math.min(20, Math.max(0, uncertaintyRatePct - 4) * 0.9);
  const healthScore = Math.max(
    8,
    Math.min(100, 100 - penaltyPsi - penaltyAnomaly - penaltyUncertainty)
  );

  const healthStatus: DriftAnalysis["healthStatus"] =
    healthScore >= 82 ? "HEALTHY" : healthScore >= 58 ? "WATCH" : "CRITICAL";

  const reasons: string[] = [];
  if (psi >= 0.25) {
    reasons.push(`High population drift detected (PSI ${psi.toFixed(3)} ≥ 0.25).`);
  } else if (psi >= 0.1) {
    reasons.push(`Moderate covariate drift (PSI ${psi.toFixed(3)} in 0.10–0.25).`);
  }
  if (ksSignificant) {
    reasons.push(
      `Two-sample KS test rejects identical distribution (D = ${ksStat.toFixed(3)} > ${ksCritical05.toFixed(3)}).`
    );
  }
  if (anomalyRatePct > 10) {
    reasons.push(
      `Tail anomaly rate (${anomalyRatePct.toFixed(1)}%) exceeded the 10% hard threshold.`
    );
  }
  if (reasons.length === 0) {
    reasons.push("All drift, KS, and tail-anomaly checks remain inside nominal thresholds.");
  }

  const recommendation: DriftAnalysis["recommendation"] =
    healthStatus === "CRITICAL" || psi >= 0.6 || anomalyRatePct >= 16
      ? "RETRAIN NOW"
      : psi >= 0.25 || anomalyRatePct > 10 || healthStatus === "WATCH"
      ? "REVIEW / RETRAIN"
      : "MONITOR";

  return {
    bins,
    psi,
    psiStatus,
    ksStat,
    ksCritical05,
    ksSignificant,
    anomalyRatePct,
    uncertaintyRatePct,
    healthScore,
    healthStatus,
    recommendation,
    reasons,
    refMean: refStats.mean,
    prodMean: prodStats.mean,
    refStd: refStats.std,
    prodStd: prodStats.std,
  };
}

export interface DriftSweepPoint {
  meanShift: number;
  psi: number;
  ksStat: number;
  healthScore: number;
  recommendation: DriftAnalysis["recommendation"];
}

/** Runs a deterministic sensitivity sweep across meanShift values. */
export function runDriftSensitivitySweep(
  baseParams: DriftParams,
  shifts: number[] = [0, 0.25, 0.5, 0.75, 1.0, 1.25, 1.5]
): DriftSweepPoint[] {
  return shifts.map((meanShift) => {
    const res = analyzeDrift({ ...baseParams, meanShift });
    return {
      meanShift,
      psi: Number(res.psi.toFixed(4)),
      ksStat: Number(res.ksStat.toFixed(4)),
      healthScore: Number(res.healthScore.toFixed(2)),
      recommendation: res.recommendation,
    };
  });
}
