import assert from "node:assert/strict";
import {
  getRagCorpusStats,
  MAX_RAG_QUERY_LENGTH,
  RAG_EVAL_SUITE,
  runRagQuery,
  summarizeRagTrace,
} from "../src/lib/ragEngine";

let passed = 0;

function test(name: string, fn: () => void) {
  fn();
  passed++;
  console.log(`PASS  ${name}`);
}

test("ragEngine: clamps oversized queries and invalid topK/rrfK bounds", () => {
  const huge = "drift ".repeat(300);
  const res = runRagQuery(huge, "hybrid", 999, -10);
  assert.ok(res.query.length <= MAX_RAG_QUERY_LENGTH);
  assert.equal(res.topK, 10);
  assert.equal(res.rrfK, 1);
  assert.ok(res.retrieved.length <= 10);
});

test("ragEngine: summarizeRagTrace aligns 1:1 with retrieved chunks", () => {
  const res = runRagQuery(RAG_EVAL_SUITE[0].query, "hybrid", 3, 60);
  const trace = summarizeRagTrace(res);
  assert.equal(trace.length, res.retrieved.length);
  for (const entry of trace) {
    assert.ok(entry.chunkId.length > 0);
    assert.ok(entry.rrfScore >= 0);
  }
});

test("ragEngine: getRagCorpusStats reports positive counts across all types", () => {
  const stats = getRagCorpusStats();
  assert.ok(stats.chunkCount > 10);
  assert.ok(stats.vocabularySize > 50);
  assert.ok(stats.totalApproxTokens > 0);
  assert.ok(stats.chunksByType.Experience >= 3);
  assert.ok(stats.chunksByType.Project >= 4);
  assert.ok(stats.chunksByType["Open Source"] >= 5);
  assert.equal(stats.chunksByType.Profile, 1);
});

test("ragEngine: empty query abstains cleanly", () => {
  const res = runRagQuery("   ", "hybrid", 3, 60);
  assert.equal(res.groundingStatus, "ABSTAINED");
  assert.equal(res.retrieved.length, 0);
});

console.log(`${passed}/${passed} RAG extended tests passed.`);
