import assert from "node:assert/strict";
import {
  analyzeDrift,
  DRIFT_PRESETS,
  runDriftSensitivitySweep,
} from "../src/lib/driftEngine";

let passed = 0;

function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`PASS  ${name}`);
}

test("driftEngine: clamps non-finite and out-of-range inputs safely", () => {
  const res = analyzeDrift({
    meanShift: Number.NaN,
    varianceScale: 99,
    outlierRate: -1,
    sampleCount: 5,
  });
  assert.ok(Number.isFinite(res.psi));
  assert.ok(Number.isFinite(res.ksStat));
  assert.ok(res.healthScore >= 8 && res.healthScore <= 100);
});

test("driftEngine: identical seed produces deterministic output", () => {
  const a = analyzeDrift({ ...DRIFT_PRESETS[1].params, seed: 77 });
  const b = analyzeDrift({ ...DRIFT_PRESETS[1].params, seed: 77 });
  assert.equal(a.psi, b.psi);
  assert.equal(a.ksStat, b.ksStat);
  assert.equal(a.healthScore, b.healthScore);
});

test("driftEngine: sensitivity sweep shows rising PSI across larger shifts", () => {
  const points = runDriftSensitivitySweep(
    { meanShift: 0, varianceScale: 1, outlierRate: 0.02 },
    [0, 0.5, 1.0, 1.5]
  );
  assert.equal(points.length, 4);
  assert.ok(points[3].psi > points[0].psi);
  assert.ok(points[3].healthScore <= points[0].healthScore);
});

console.log(`${passed}/${passed} drift edge-case tests passed.`);
