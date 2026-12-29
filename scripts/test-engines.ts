import assert from "node:assert/strict";
import { analyzeDrift, DRIFT_PRESETS } from "../src/lib/driftEngine";
import {
  computeEvalMetrics,
  EVAL_TAXONOMY,
  SYNTHETIC_CLAIMS,
} from "../src/lib/evalAuditData";
import { RAG_EVAL_SUITE, runRagQuery } from "../src/lib/ragEngine";
import { matchRoleOrQuestion } from "../src/lib/roleMatcher";
import {
  buildResume,
  formatResumeLatex,
  formatResumeMarkdown,
} from "../src/lib/resumeGenerator";

let passed = 0;

function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`PASS  ${name}`);
}

test("driftEngine: stable preset is HEALTHY and recommends MONITOR", () => {
  const res = analyzeDrift(DRIFT_PRESETS[0].params);
  assert.equal(res.healthStatus, "HEALTHY");
  assert.equal(res.recommendation, "MONITOR");
  assert.ok(res.psi < 0.1, `expected PSI < 0.1, got ${res.psi}`);
  assert.ok(res.ksStat >= 0 && res.ksStat <= 1);
});

test("driftEngine: severe preset triggers CRITICAL / RETRAIN NOW with higher PSI", () => {
  const stable = analyzeDrift(DRIFT_PRESETS[0].params);
  const severe = analyzeDrift(DRIFT_PRESETS[3].params);
  assert.ok(severe.psi > stable.psi * 5, "PSI should rise sharply under shift");
  assert.equal(severe.recommendation, "RETRAIN NOW");
  assert.equal(severe.ksSignificant, true);
});

test("evalAuditData: 7-class taxonomy covers every expert claim exactly once", () => {
  assert.equal(EVAL_TAXONOMY.length, 7);
  const expertMap = Object.fromEntries(
    SYNTHETIC_CLAIMS.map((c) => [c.id, c.expertLabel])
  );
  const metrics = computeEvalMetrics(expertMap);
  assert.equal(metrics.audited, 7);
  assert.equal(metrics.counts.TP, 1);
  assert.equal(metrics.counts.FP, 1);
  assert.equal(metrics.counts.FN, 1);
  assert.equal(metrics.counts.DUP, 1);
  assert.equal(metrics.counts.MALFORMED, 1);
  assert.equal(metrics.counts.UNSCORABLE, 1);
  assert.equal(metrics.counts.UNPROVEN, 1);
  assert.equal(metrics.verdict, "HOLD — NEEDS FIXES");
});

test("ragEngine: grounds in-scope drift query with citations", () => {
  const q = RAG_EVAL_SUITE[0].query;
  const res = runRagQuery(q, "hybrid", 3, 60);
  assert.equal(res.groundingStatus, "GROUNDED");
  assert.ok(res.retrieved.length >= 1);
  assert.equal(res.answerSentences.length, res.retrieved.length);
  assert.ok(res.totalContextTokens > 0);
});

test("ragEngine: abstains intentionally on adversarial out-of-scope query", () => {
  const adv = RAG_EVAL_SUITE.find((e) => e.expected === "abstain");
  assert.ok(adv, "adversarial query missing");
  const res = runRagQuery(adv.query, "hybrid", 3, 60);
  assert.equal(res.groundingStatus, "ABSTAINED");
  assert.equal(res.retrieved.length, 0);
});

test("roleMatcher: surfaces 10x.ai on DuckDB/79M query and MeetIQ on hallucination query", () => {
  const duck = matchRoleOrQuestion("Looking for SQL DuckDB 79M records data pipelines");
  assert.ok(
    duck.evidence.some((e) => e.doc.title.includes("10x.ai")),
    "expected 10x.ai match"
  );

  const me = matchRoleOrQuestion("LLM evaluation hallucination speaker attribution TP FP");
  assert.ok(
    me.evidence.some((e) => e.doc.title.includes("MeetIQ")),
    "expected Agencel MeetIQ match"
  );

  const bo = matchRoleOrQuestion("LangChain LangGraph agent harnesses eval environments");
  assert.ok(
    bo.evidence.some((e) => e.doc.title.includes("BreakoutAI")),
    "expected BreakoutAI match"
  );
});

test("resumeGenerator: builds role-tailored Markdown & LaTeX without leaking degree acronyms", () => {
  const llm = buildResume("ai-llm");
  assert.equal(llm.experience.length, 3);
  assert.equal(llm.experience[0].id, "agencel-meetiq");
  assert.ok(llm.experience.some((e) => e.id === "breakout-ai"));
  const consulting = buildResume("data-consulting");
  assert.equal(consulting.experience[0].id, "10x-ai");

  const md = formatResumeMarkdown(llm);
  const tex = formatResumeLatex(llm);
  assert.ok(md.includes("79M+") && md.includes("UNPROVEN") && md.includes("LangGraph"));
  assert.ok(tex.includes("\\documentclass") && tex.includes("\\end{document}"));
  assert.ok(!/\bB\.?Tech\b|\bB\.?Sc\b/i.test(md));
  assert.ok(!/\bB\.?Tech\b|\bB\.?Sc\b/i.test(tex));
});

console.log(`\n${passed}/${passed} engine tests passed.`);
