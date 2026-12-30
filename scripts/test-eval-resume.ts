import assert from "node:assert/strict";
import {
  computeAnnotatorAgreement,
  formatEvalAuditCsv,
  SYNTHETIC_CLAIMS,
} from "../src/lib/evalAuditData";
import {
  buildResume,
  formatResumeJson,
  formatResumeLatex,
  getResumeFilename,
} from "../src/lib/resumeGenerator";

let passed = 0;

function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`PASS  ${name}`);
}

test("evalAuditData: computeAnnotatorAgreement detects 100% match and mismatches", () => {
  const exact = Object.fromEntries(
    SYNTHETIC_CLAIMS.map((c) => [c.id, c.expertLabel])
  );
  const full = computeAnnotatorAgreement(exact);
  assert.equal(full.compared, SYNTHETIC_CLAIMS.length);
  assert.equal(full.agreed, SYNTHETIC_CLAIMS.length);
  assert.equal(full.agreementPct, 100);
  assert.equal(full.mismatches.length, 0);

  const altered = { ...exact, [SYNTHETIC_CLAIMS[0].id]: "FP" as const };
  const partial = computeAnnotatorAgreement(altered);
  assert.equal(partial.mismatches.length, 1);
  assert.ok(partial.agreementPct !== null && partial.agreementPct < 100);
});

test("evalAuditData: formatEvalAuditCsv produces valid header and row count", () => {
  const exact = Object.fromEntries(
    SYNTHETIC_CLAIMS.map((c) => [c.id, c.expertLabel])
  );
  const csv = formatEvalAuditCsv(exact);
  const lines = csv.split("\n");
  assert.equal(lines.length, SYNTHETIC_CLAIMS.length + 1);
  assert.ok(lines[0].includes("reviewer_label"));
  assert.ok(lines[1].includes("MATCH"));
});

test("resumeGenerator: formatResumeJson emits valid JSON Resume without degree acronyms", () => {
  const built = buildResume("ai-llm");
  const jsonText = formatResumeJson(built);
  const parsed = JSON.parse(jsonText) as {
    basics: { name: string };
    work: unknown[];
    projects: unknown[];
  };
  assert.equal(parsed.basics.name, "Ayush Tiwari");
  assert.equal(parsed.work.length, 3);
  assert.equal(parsed.projects.length, 3);
  assert.ok(!/\bB\.?Tech\b|\bB\.?Sc\b/i.test(jsonText));
});

test("resumeGenerator: getResumeFilename returns safe track filenames", () => {
  assert.equal(getResumeFilename("data-consulting", "json"), "Ayush_Tiwari_data-consulting_Resume.json");
  assert.equal(getResumeFilename("ai-llm", "tex"), "Ayush_Tiwari_ai-llm_Resume.tex");
});

test("resumeGenerator: formatResumeLatex escapes special characters cleanly", () => {
  const built = buildResume("data-scientist");
  const tex = formatResumeLatex(built);
  assert.ok(tex.includes("\\documentclass"));
  assert.ok(!tex.includes("`"));
});

console.log(`${passed}/${passed} eval and resume tests passed.`);
