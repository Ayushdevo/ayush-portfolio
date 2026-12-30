import assert from "node:assert/strict";
import { analyzeSyntheticEcg, ECG_SCENARIOS } from "../src/lib/ecgEngine";

let passed = 0;

function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`PASS  ${name}`);
}

test("ecgEngine: normal sinus returns HTTP 200 with ~72 BPM and RR intervals", () => {
  const sinus = ECG_SCENARIOS.find((s) => s.id === "sinus")!;
  const res = analyzeSyntheticEcg(sinus, sinus.defaultBpm, sinus.defaultNoise);
  assert.equal(res.httpStatus, 200);
  assert.ok(res.peaks.length >= 2);
  assert.ok(res.estimatedBpm !== null && res.estimatedBpm >= 65 && res.estimatedBpm <= 80);
  assert.equal(res.rrIntervalsMs.length, res.peaks.length - 1);
  assert.ok(res.signalStats.range > 0);
});

test("ecgEngine: flatline scenario returns HTTP 400 with zero peaks", () => {
  const flat = ECG_SCENARIOS.find((s) => s.id === "flatline")!;
  const res = analyzeSyntheticEcg(flat, 72, 0);
  assert.equal(res.httpStatus, 400);
  assert.equal(res.peaks.length, 0);
  assert.equal(res.estimatedBpm, null);
  assert.equal(res.hrvSdnnMs, null);
  assert.equal(res.hrvRmssdMs, null);
});

test("ecgEngine: short upload (<400 samples) is rejected with HTTP 400", () => {
  const short = ECG_SCENARIOS.find((s) => s.id === "short")!;
  const res = analyzeSyntheticEcg(short, 72, 0.03);
  assert.equal(res.httpStatus, 400);
  assert.ok(res.validationChecks.some((c) => !c.passed));
});

test("ecgEngine: elevated HR scenario computes higher estimated BPM and HRV stats", () => {
  const elev = ECG_SCENARIOS.find((s) => s.id === "tachycardia")!;
  const res = analyzeSyntheticEcg(elev, elev.defaultBpm, elev.defaultNoise);
  assert.equal(res.httpStatus, 200);
  assert.ok(res.estimatedBpm !== null && res.estimatedBpm > 100);
  assert.ok(res.hrvSdnnMs !== null && res.hrvSdnnMs >= 0);
  assert.ok(res.hrvRmssdMs !== null && res.hrvRmssdMs >= 0);
});

test("ecgEngine: clamps non-finite BPM/noise inputs safely", () => {
  const sinus = ECG_SCENARIOS.find((s) => s.id === "sinus")!;
  const res = analyzeSyntheticEcg(sinus, Number.NaN, Number.POSITIVE_INFINITY);
  assert.equal(res.httpStatus, 200);
  assert.ok(res.samples.every((v) => Number.isFinite(v)));
  assert.ok(res.estimatedBpm !== null);
});

console.log(`${passed}/${passed} ECG tests passed.`);
