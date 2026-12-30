// Synthetic ECG waveform generator, adaptive R-peak detector, and
// CardioSense AI HTTP validation contract simulation (100% client-side, non-clinical).

export type EcgScenarioId =
  | "sinus"
  | "tachycardia"
  | "noisy"
  | "flatline"
  | "short";

export interface EcgScenario {
  id: EcgScenarioId;
  label: string;
  description: string;
  defaultBpm: number;
  defaultNoise: number;
  sampleCount: number;
  flatline?: boolean;
}

export const ECG_SCENARIOS: EcgScenario[] = [
  {
    id: "sinus",
    label: "Normal Sinus",
    description: "Clean P-QRS-T morphology near 72 BPM.",
    defaultBpm: 72,
    defaultNoise: 0.03,
    sampleCount: 720,
  },
  {
    id: "tachycardia",
    label: "Elevated HR",
    description: "Faster beat intervals around 114 BPM.",
    defaultBpm: 114,
    defaultNoise: 0.04,
    sampleCount: 720,
  },
  {
    id: "noisy",
    label: "Baseline Artifact",
    description: "Powerline + motion noise testing threshold robustness.",
    defaultBpm: 78,
    defaultNoise: 0.16,
    sampleCount: 720,
  },
  {
    id: "flatline",
    label: "Flatline (400 Guard)",
    description: "Constant samples — rejected by CardioSense validator.",
    defaultBpm: 72,
    defaultNoise: 0,
    sampleCount: 720,
    flatline: true,
  },
  {
    id: "short",
    label: "Short Upload (400 Guard)",
    description: "Only 240 samples (< 400 min) — rejected safely.",
    defaultBpm: 72,
    defaultNoise: 0.03,
    sampleCount: 240,
  },
];

export interface EcgSignalStats {
  min: number;
  max: number;
  mean: number;
  std: number;
  range: number;
}

export interface EcgAnalysis {
  samples: number[];
  sampleRateHz: number;
  peaks: number[];
  threshold: number;
  estimatedBpm: number | null;
  rrIntervalsMs: number[];
  hrvSdnnMs: number | null;
  hrvRmssdMs: number | null;
  signalStats: EcgSignalStats;
  httpStatus: 200 | 400;
  statusMessage: string;
  validationChecks: {
    label: string;
    passed: boolean;
    detail: string;
  }[];
  patternLabel: string;
}

function gaussian(x: number, mu: number, sigma: number, amp: number) {
  const z = (x - mu) / sigma;
  return amp * Math.exp(-0.5 * z * z);
}

function seededNoise(i: number): number {
  const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

function clampFinite(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, value));
}

export function analyzeSyntheticEcg(
  scenario: EcgScenario,
  targetBpm: number,
  noiseLevel: number
): EcgAnalysis {
  const sampleRateHz = 360;
  const safeCount = Math.max(0, Math.min(3600, Math.floor(scenario.sampleCount)));
  const count = Number.isFinite(scenario.sampleCount) ? safeCount : 0;
  const safeBpm = clampFinite(targetBpm, 40, 180, scenario.defaultBpm);
  const safeNoise = clampFinite(noiseLevel, 0, 0.5, scenario.defaultNoise);
  const periodSec = 60 / safeBpm;

  const samples: number[] = [];
  for (let i = 0; i < count; i++) {
    if (scenario.flatline) {
      samples.push(0.15);
      continue;
    }
    const t = i / sampleRateHz;
    const phase = (t % periodSec) / periodSec;

    // P-QRS-T synthetic beat template
    const pWave = gaussian(phase, 0.16, 0.025, 0.14);
    const qDip = gaussian(phase, 0.27, 0.011, -0.18);
    const rPeak = gaussian(phase, 0.3, 0.012, 1.15);
    const sDip = gaussian(phase, 0.33, 0.012, -0.32);
    const tWave = gaussian(phase, 0.52, 0.042, 0.28);
    const wander =
      safeNoise > 0.08 ? Math.sin(t * 2.1) * safeNoise * 0.65 : 0;
    const artifact = seededNoise(i) * safeNoise;

    samples.push(pWave + qDip + rPeak + sDip + tWave + wander + artifact);
  }

  // CardioSense AI validation contract checks
  const hasMinSamples = samples.length >= 400;
  const allFinite = samples.length > 0 && samples.every((v) => Number.isFinite(v));
  const minVal = samples.length > 0 ? Math.min(...samples) : 0;
  const maxVal = samples.length > 0 ? Math.max(...samples) : 0;
  const signalRange = maxVal - minVal;
  const hasVariance = signalRange > 1e-4;

  const validationChecks = [
    {
      label: "Sample count ≥ 400",
      passed: hasMinSamples,
      detail: `${samples.length} samples received`,
    },
    {
      label: "All values finite numeric",
      passed: allFinite,
      detail: "No NaN / Inf / coerced booleans",
    },
    {
      label: "Non-constant waveform",
      passed: hasVariance,
      detail: `Range ${signalRange.toFixed(4)}`,
    },
  ];

  const signalMean =
    samples.length > 0 ? samples.reduce((a, b) => a + b, 0) / samples.length : 0;
  const signalVariance =
    samples.length > 0
      ? samples.reduce((a, b) => a + (b - signalMean) * (b - signalMean), 0) /
        samples.length
      : 0;
  const signalStats: EcgSignalStats = {
    min: Number(minVal.toFixed(4)),
    max: Number(maxVal.toFixed(4)),
    mean: Number(signalMean.toFixed(4)),
    std: Number(Math.sqrt(signalVariance).toFixed(4)),
    range: Number(signalRange.toFixed(4)),
  };

  if (!hasMinSamples || !allFinite || !hasVariance) {
    const failReason = !hasMinSamples
      ? `Rejected: ${samples.length} samples provided; CardioSense requires at least 400 finite numeric samples.`
      : "Rejected: constant signal detected; zero-variance input cannot be safely normalized.";
    return {
      samples,
      sampleRateHz,
      peaks: [],
      threshold: 0,
      estimatedBpm: null,
      rrIntervalsMs: [],
      hrvSdnnMs: null,
      hrvRmssdMs: null,
      signalStats,
      httpStatus: 400,
      statusMessage: failReason,
      validationChecks,
      patternLabel: "Validation Rejected (HTTP 400)",
    };
  }

  // Normalize first 400-style zero-mean / unit-std scaling for robust peak detection
  const mean = samples.reduce((a, b) => a + b, 0) / samples.length;
  const variance =
    samples.reduce((a, b) => a + (b - mean) * (b - mean), 0) / samples.length;
  const std = Math.sqrt(variance) || 1;
  const normalized = samples.map((v) => (v - mean) / std);

  const normMax = Math.max(...normalized);
  const threshold = Math.max(1.35, normMax * 0.56);
  const minDistance = Math.round(sampleRateHz * 0.34); // ~176 BPM physical refractory cap

  const peaks: number[] = [];
  for (let i = 2; i < normalized.length - 2; i++) {
    const v = normalized[i];
    const isLocalMax =
      v >= normalized[i - 1] &&
      v > normalized[i + 1] &&
      v >= normalized[i - 2] &&
      v >= normalized[i + 2];
    if (isLocalMax && v >= threshold) {
      if (peaks.length === 0 || i - peaks[peaks.length - 1] >= minDistance) {
        peaks.push(i);
      } else if (v > normalized[peaks[peaks.length - 1]]) {
        peaks[peaks.length - 1] = i;
      }
    }
  }

  let estimatedBpm: number | null = null;
  const rrIntervalsMs: number[] = [];
  let hrvSdnnMs: number | null = null;
  let hrvRmssdMs: number | null = null;
  if (peaks.length >= 2) {
    const intervals: number[] = [];
    for (let i = 1; i < peaks.length; i++) {
      const sec = (peaks[i] - peaks[i - 1]) / sampleRateHz;
      intervals.push(sec);
      rrIntervalsMs.push(Math.round(sec * 1000));
    }
    const avgInterval =
      intervals.reduce((a, b) => a + b, 0) / intervals.length;
    estimatedBpm = Math.round(60 / avgInterval);

    if (rrIntervalsMs.length >= 2) {
      const rrMean =
        rrIntervalsMs.reduce((a, b) => a + b, 0) / rrIntervalsMs.length;
      const rrVar =
        rrIntervalsMs.reduce((a, b) => a + (b - rrMean) * (b - rrMean), 0) /
        rrIntervalsMs.length;
      hrvSdnnMs = Number(Math.sqrt(rrVar).toFixed(2));

      let sumSqDiff = 0;
      for (let i = 1; i < rrIntervalsMs.length; i++) {
        const diff = rrIntervalsMs[i] - rrIntervalsMs[i - 1];
        sumSqDiff += diff * diff;
      }
      hrvRmssdMs = Number(
        Math.sqrt(sumSqDiff / (rrIntervalsMs.length - 1)).toFixed(2)
      );
    }
  }

  const patternLabel =
    estimatedBpm === null
      ? "Indeterminate — Insufficient R-Peaks"
      : estimatedBpm > 100
      ? "Elevated Rate (Synthetic Demo)"
      : safeNoise >= 0.14
      ? "Noisy Signal — Peak Guard Active"
      : "Nominal Sinus Rhythm (Synthetic Demo)";

  return {
    samples,
    sampleRateHz,
    peaks,
    threshold: mean + threshold * std,
    estimatedBpm,
    rrIntervalsMs,
    hrvSdnnMs,
    hrvRmssdMs,
    signalStats,
    httpStatus: 200,
    statusMessage: `HTTP 200 · ${peaks.length} R-peaks detected across ${(
      count / sampleRateHz
    ).toFixed(2)}s @ 360 Hz`,
    validationChecks,
    patternLabel,
  };
}
