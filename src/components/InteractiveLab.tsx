"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  analyzeDrift,
  DRIFT_PRESETS,
  type DriftParams,
} from "@/lib/driftEngine";
import {
  computeEvalMetrics,
  EVAL_TAXONOMY,
  SYNTHETIC_CLAIMS,
  SYNTHETIC_TRANSCRIPT,
  type EvalLabel,
} from "@/lib/evalAuditData";
import { JD_PRESETS, matchRoleOrQuestion } from "@/lib/roleMatcher";
import {
  RAG_EVAL_SUITE,
  runRagQuery,
  type RetrievalMode,
} from "@/lib/ragEngine";
import { ArrowRight, ArrowUpRight, CheckIcon, CopyIcon } from "./Icons";

type LabTab = "eval" | "rag" | "duckdb" | "matcher" | "drift";

const LAB_TABS: { id: LabTab; index: string; label: string; tag: string }[] = [
  {
    id: "eval",
    index: "01",
    label: "LLM Eval Audit",
    tag: "MeetIQ · 7-Class",
  },
  {
    id: "rag",
    index: "02",
    label: "Hybrid RAG + RRF",
    tag: "Citations · Abstain",
  },
  {
    id: "duckdb",
    index: "03",
    label: "79M-Row DuckDB",
    tag: "10x.ai · 50%+ Faster",
  },
  {
    id: "matcher",
    index: "04",
    label: "JD Fit Retrieval",
    tag: "Recruiter Eval",
  },
  {
    id: "drift",
    index: "05",
    label: "Drift Monitor",
    tag: "SentinelML · PSI/KS",
  },
];

function EvalAuditLab() {
  const [selectedClaimId, setSelectedClaimId] = useState<string>("c2");
  const [labels, setLabels] = useState<Record<string, EvalLabel>>({
    c1: "TP",
    c2: "FP",
    c3: "UNPROVEN",
  });
  const [revealKey, setRevealKey] = useState<boolean>(true);

  const selectedClaim =
    SYNTHETIC_CLAIMS.find((c) => c.id === selectedClaimId) ??
    SYNTHETIC_CLAIMS[0];

  const metrics = useMemo(() => computeEvalMetrics(labels), [labels]);

  function loadExpertKey() {
    const next: Record<string, EvalLabel> = {};
    for (const c of SYNTHETIC_CLAIMS) next[c.id] = c.expertLabel;
    setLabels(next);
    setRevealKey(true);
  }

  function clearLabels() {
    setLabels({});
    setRevealKey(false);
  }

  const labelTone = (code: EvalLabel) => {
    const def = EVAL_TAXONOMY.find((t) => t.code === code);
    if (def?.severity === "pass")
      return "border-signal/35 bg-signal/10 text-signal";
    if (def?.severity === "warn")
      return "border-amber-600/35 bg-amber-50 text-amber-900";
    return "border-red-600/35 bg-red-50 text-red-800";
  };

  return (
    <div className="space-y-6">
      {/* Top Action & Metric Bar */}
      <div className="flex flex-col gap-4 border-b border-border pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
            Signature Artifact · Inspired by Agencel (MeetIQ)
          </p>
          <p className="mt-1 text-sm text-ink-secondary">
            Click any AI-generated claim to highlight its exact transcript
            evidence span, classify it with Ayush&apos;s 7-class taxonomy, and
            watch quality metrics recompute live.{" "}
            <span className="text-ink-muted">(Synthetic transcript.)</span>
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={loadExpertKey}
            className="cursor-pointer rounded-md bg-ink px-3.5 py-1.5 text-xs font-medium text-bg transition-colors hover:bg-accent"
          >
            Load expert audit ({SYNTHETIC_CLAIMS.length}/7)
          </button>
          <button
            type="button"
            onClick={() => setRevealKey((v) => !v)}
            className="cursor-pointer rounded-md border border-border-strong bg-bg px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink"
          >
            {revealKey ? "Hide rationale" : "Reveal rationale"}
          </button>
          <button
            type="button"
            onClick={clearLabels}
            className="cursor-pointer rounded-md border border-border bg-bg px-3 py-1.5 text-xs text-ink-muted transition-colors hover:border-border-strong hover:text-ink"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Live Eval Scoreboard */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-md border border-border bg-bg px-3.5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
            Audited
          </p>
          <p className="mt-1 text-xl font-semibold tracking-tight text-ink">
            {metrics.audited} / {metrics.total}
          </p>
        </div>
        <div className="rounded-md border border-border bg-bg px-3.5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
            Precision
          </p>
          <p className="mt-1 text-xl font-semibold tracking-tight text-ink">
            {metrics.precisionPct !== null ? `${metrics.precisionPct}%` : "—"}
          </p>
          <p className="font-mono text-[9.5px] text-ink-muted">
            TP / (TP+FP+UNPR)
          </p>
        </div>
        <div className="rounded-md border border-border bg-bg px-3.5 py-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
            Recall
          </p>
          <p className="mt-1 text-xl font-semibold tracking-tight text-ink">
            {metrics.recallPct !== null ? `${metrics.recallPct}%` : "—"}
          </p>
          <p className="font-mono text-[9.5px] text-ink-muted">
            TP / (TP+FN)
          </p>
        </div>
        <div
          className={`rounded-md border px-3.5 py-3 ${
            metrics.verdict === "PASS"
              ? "border-signal/35 bg-signal/5 text-signal"
              : metrics.verdict === "PENDING"
              ? "border-border bg-bg text-ink-muted"
              : "border-red-600/30 bg-red-50 text-red-800"
          }`}
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-80">
            Ship Gate
          </p>
          <p className="mt-1 text-sm font-semibold tracking-tight">
            {metrics.verdict}
          </p>
          <p className="font-mono text-[9.5px] opacity-80">
            {metrics.nonVerifiedRatePct !== null
              ? `${metrics.nonVerifiedRatePct}% defect/unproven`
              : "Label a claim"}
          </p>
        </div>
      </div>

      {/* Side-by-side Transcript + Claim Inspector */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Source Transcript */}
        <div className="lg:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
            Source Transcript (Evidence Spans)
          </p>
          <div className="mt-2.5 space-y-2 rounded-md border border-border bg-bg p-3.5">
            {SYNTHETIC_TRANSCRIPT.map((line) => {
              const isEvidence = selectedClaim.evidenceLineId === line.id;
              return (
                <div
                  key={line.id}
                  className={`rounded-md border px-3 py-2.5 text-xs leading-relaxed transition-colors ${
                    isEvidence
                      ? "border-accent bg-accent-soft text-ink"
                      : "border-transparent bg-surface text-ink-secondary"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className={isEvidence ? "font-semibold text-accent" : "text-ink-muted"}>
                      {line.speaker}
                    </span>
                    <span className="text-ink-muted">{line.time}</span>
                  </div>
                  <p className="mt-1">{line.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Output Claims List + Labeler */}
        <div className="space-y-4 lg:col-span-7">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
            AI-Generated Claims to Audit ({SYNTHETIC_CLAIMS.length})
          </p>

          <div className="divide-y divide-border overflow-hidden rounded-md border border-border bg-bg">
            {SYNTHETIC_CLAIMS.map((c, idx) => {
              const active = c.id === selectedClaim.id;
              const currentLabel = labels[c.id];
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedClaimId(c.id)}
                  className={`flex w-full cursor-pointer items-start justify-between gap-3 px-4 py-3 text-left transition-colors ${
                    active ? "bg-accent-soft/70" : "hover:bg-surface"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] text-ink-muted">
                        #{idx + 1} · {c.section}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[13px] leading-snug text-ink">
                      {c.claim}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      currentLabel
                        ? labelTone(currentLabel)
                        : "border-border bg-surface text-ink-muted"
                    }`}
                  >
                    {currentLabel ?? "UNLABELED"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Claim Classifier */}
          <div className="rounded-md border border-border-strong bg-bg p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              Assign Taxonomy Label for Selected Claim
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {EVAL_TAXONOMY.map((tax) => {
                const chosen = labels[selectedClaim.id] === tax.code;
                return (
                  <button
                    key={tax.code}
                    type="button"
                    title={tax.definition}
                    onClick={() =>
                      setLabels((prev) => ({
                        ...prev,
                        [selectedClaim.id]: tax.code,
                      }))
                    }
                    className={`cursor-pointer rounded border px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                      chosen
                        ? labelTone(tax.code)
                        : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                    }`}
                  >
                    {tax.code}
                  </button>
                );
              })}
            </div>

            {revealKey ? (
              <div className="mt-3.5 rounded border border-border bg-surface px-3.5 py-2.5 text-xs leading-relaxed text-ink-secondary">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-accent">
                  Expert Label: {selectedClaim.expertLabel} —{" "}
                </span>
                {selectedClaim.rationale}
              </div>
            ) : null}
          </div>
        </div>
      </div>

      {/* Taxonomy legend strip */}
      <div className="grid grid-cols-2 gap-2 border-t border-border pt-4 sm:grid-cols-4 lg:grid-cols-7">
        {EVAL_TAXONOMY.map((t) => (
          <div key={t.code} className="rounded border border-border bg-bg px-2.5 py-2">
            <div className="flex items-center justify-between font-mono text-[10px] font-semibold text-ink">
              <span>{t.code}</span>
              <span className="text-ink-muted">{metrics.counts[t.code]}</span>
            </div>
            <p className="mt-0.5 text-[10px] text-ink-muted">{t.shortHint}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DuckDbLab() {
  const [columnPruning, setColumnPruning] = useState(true);
  const [predicatePushdown, setPredicatePushdown] = useState(true);
  const [engine, setEngine] = useState<"duckdb" | "pandas">("duckdb");

  // Illustrative relative model anchored to 79M records and 50%+ prep-time reduction
  const totalRowsM = 79.4;
  const colsTotal = 42;
  const colsScanned = columnPruning ? 8 : colsTotal;
  const rowsAfterFilterM = predicatePushdown ? 14.2 : totalRowsM;

  const baseSec = engine === "pandas" ? 100 : 62;
  const colFactor = columnPruning ? 0.62 : 1;
  const predFactor = predicatePushdown ? 0.72 : 1;
  const relativeTimePct = Math.round(
    Math.min(100, Math.max(18, baseSec * colFactor * predFactor))
  );
  const speedupPct = Math.max(0, 100 - relativeTimePct);

  const bytesScannedGb = Number(
    (
      (rowsAfterFilterM / totalRowsM) *
      (colsScanned / colsTotal) *
      28.6
    ).toFixed(1)
  );
  const peakRamGb =
    engine === "pandas"
      ? Number((columnPruning ? 19.4 : 46.8).toFixed(1))
      : Number((columnPruning ? 3.8 : 9.6).toFixed(1));

  const stages = [
    {
      name: "1. Read / Scan",
      pct: engine === "duckdb" ? (columnPruning ? 18 : 34) : 48,
      detail: `${bytesScannedGb} GB (${colsScanned}/${colsTotal} cols)`,
    },
    {
      name: "2. Filter & Join",
      pct: predicatePushdown ? 16 : 36,
      detail: `${rowsAfterFilterM.toFixed(1)}M / ${totalRowsM}M rows`,
    },
    {
      name: "3. Feature Prep",
      pct: engine === "duckdb" ? 14 : 26,
      detail: engine === "duckdb" ? "Vectorized SQL" : "Row-wise Python",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Controls */}
      <div className="space-y-5 lg:col-span-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
            Illustrative Architecture · Grounded in 10x.ai (79M+ Records)
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
            Toggle the optimizations behind cutting analytical data-prep time by{" "}
            <strong className="text-ink">50%+</strong> on 79M+ rows. Numbers
            below are illustrative architectural comparisons, not raw client
            benchmark logs.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {(["pandas", "duckdb"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setEngine(mode)}
              className={`cursor-pointer rounded-md border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                engine === mode
                  ? "border-ink bg-ink text-bg"
                  : "border-border bg-bg text-ink-secondary hover:border-border-strong hover:text-ink"
              }`}
            >
              <p className="font-semibold">
                {mode === "duckdb" ? "SQL + DuckDB" : "Naive Pandas"}
              </p>
              <p className="font-mono text-[10px] opacity-75">
                {mode === "duckdb" ? "Vectorized columnar" : "Full-frame in RAM"}
              </p>
            </button>
          ))}
        </div>

        <div className="space-y-3 border-t border-border pt-4">
          <label className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-bg px-3.5 py-3">
            <input
              type="checkbox"
              checked={columnPruning}
              onChange={(e) => setColumnPruning(e.target.checked)}
              className="mt-0.5 accent-accent"
            />
            <div>
              <p className="text-xs font-semibold text-ink">
                Column Projection Pushdown (8 of 42 cols)
              </p>
              <p className="mt-0.5 text-[11px] text-ink-muted">
                Read only required features instead of deserializing wide rows.
              </p>
            </div>
          </label>
          <label className="flex cursor-pointer items-start gap-3 rounded-md border border-border bg-bg px-3.5 py-3">
            <input
              type="checkbox"
              checked={predicatePushdown}
              onChange={(e) => setPredicatePushdown(e.target.checked)}
              className="mt-0.5 accent-accent"
            />
            <div>
              <p className="text-xs font-semibold text-ink">
                Early Predicate Filtering (14.2M active rows)
              </p>
              <p className="mt-0.5 text-[11px] text-ink-muted">
                Drop ineligible records before joins, aggregations, and feature
                transforms.
              </p>
            </div>
          </label>
        </div>
      </div>

      {/* Output Visualizer */}
      <div className="space-y-5 lg:col-span-7">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-md border border-signal/35 bg-signal/5 px-3.5 py-3 text-signal">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-80">
              Time Saved
            </p>
            <p className="mt-1 text-xl font-semibold tracking-tight">
              {speedupPct}%
            </p>
            <p className="font-mono text-[9.5px] opacity-80">vs. naive baseline</p>
          </div>
          <div className="rounded-md border border-border bg-bg px-3.5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
              Relative Time
            </p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-ink">
              {relativeTimePct}%
            </p>
          </div>
          <div className="rounded-md border border-border bg-bg px-3.5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
              Bytes Scanned
            </p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-ink">
              {bytesScannedGb} GB
            </p>
          </div>
          <div className="rounded-md border border-border bg-bg px-3.5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
              Peak RAM Est.
            </p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-ink">
              {peakRamGb} GB
            </p>
          </div>
        </div>

        {/* Pipeline Stage Breakdown Bars */}
        <div className="rounded-md border border-border bg-bg p-5">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-mono text-[11px] font-medium text-ink">
              Pipeline Cost Breakdown (Illustrative Model)
            </p>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
              {totalRowsM}M records
            </span>
          </div>

          <div className="mt-5 space-y-4">
            {stages.map((s) => (
              <div key={s.name}>
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-medium text-ink">{s.name}</span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {s.detail}
                  </span>
                </div>
                <div className="mt-1.5 h-3 w-full overflow-hidden rounded bg-surface-subtle">
                  <div
                    className={`h-full rounded transition-all duration-300 ${
                      engine === "duckdb" ? "bg-accent" : "bg-[#8c8b82]"
                    }`}
                    style={{ width: `${Math.min(100, s.pct * 1.9)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 border-t border-border pt-4">
            <pre className="overflow-x-auto rounded bg-surface p-3 font-mono text-[11px] leading-relaxed text-ink-secondary">
{`-- Illustrative DuckDB pushdown pattern
SELECT ${columnPruning ? "entity_id, ts, signal_a, label  -- 8 cols" : "*  -- 42 cols (wide scan)"}
FROM read_parquet('events/*.parquet')
${predicatePushdown ? "WHERE event_date >= DATE '2026-01-01'  -- 14.2M active" : "-- no predicate filter (79.4M rows scanned)"};`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}

function RagLab() {
  const [query, setQuery] = useState<string>(RAG_EVAL_SUITE[0].query);
  const [mode, setMode] = useState<RetrievalMode>("hybrid");
  const [topK, setTopK] = useState<number>(3);
  const [rrfK, setRrfK] = useState<number>(60);

  const result = useMemo(
    () => runRagQuery(query, mode, topK, rrfK),
    [query, mode, topK, rrfK]
  );

  const modes: { id: RetrievalMode; label: string; hint: string }[] = [
    { id: "bm25", label: "BM25 Lexical", hint: "Exact term IDF" },
    { id: "semantic", label: "Semantic Concept", hint: "Cosine vectors" },
    { id: "hybrid", label: "Hybrid (RRF)", hint: `k=${rrfK} rank fusion` },
  ];

  const isAbstained = result.groundingStatus === "ABSTAINED";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-5 lg:col-span-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
            Built-In Eval Suite (Includes Adversarial Query)
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {RAG_EVAL_SUITE.map((ev) => (
              <button
                key={ev.id}
                type="button"
                onClick={() => setQuery(ev.query)}
                className={`cursor-pointer rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors ${
                  query === ev.query
                    ? "border-ink bg-ink text-bg"
                    : ev.expected === "abstain"
                    ? "border-amber-600/35 bg-amber-50/60 text-amber-900 hover:border-amber-600"
                    : "border-border bg-bg text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                {ev.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="rag-query"
            className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted"
          >
            Ask the portfolio knowledge index
          </label>
          <textarea
            id="rag-query"
            rows={3}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about drift monitoring, LLM evals, 10x.ai, MeetIQ, or test an out-of-scope query..."
            className="mt-2 w-full resize-y rounded-md border border-border-strong bg-bg px-3.5 py-2.5 text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
            Retrieval Strategy
          </p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {modes.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`cursor-pointer rounded-md border px-2.5 py-2 text-left transition-colors ${
                  mode === m.id
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-border bg-bg text-ink-secondary hover:border-border-strong"
                }`}
              >
                <p className="text-[11px] font-semibold">{m.label}</p>
                <p className="font-mono text-[9.5px] opacity-75">{m.hint}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-border pt-4">
          <div>
            <div className="flex justify-between font-mono text-[11px]">
              <label htmlFor="rag-topk" className="text-ink-secondary">
                Top-K chunks
              </label>
              <span className="text-ink">{topK}</span>
            </div>
            <input
              id="rag-topk"
              type="range"
              min={1}
              max={5}
              step={1}
              value={topK}
              onChange={(e) => setTopK(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-accent"
            />
          </div>
          <div>
            <div className="flex justify-between font-mono text-[11px]">
              <label htmlFor="rag-rrfk" className="text-ink-secondary">
                RRF k
              </label>
              <span className="text-ink">{rrfK}</span>
            </div>
            <input
              id="rag-rrfk"
              type="range"
              min={10}
              max={100}
              step={5}
              value={rrfK}
              disabled={mode !== "hybrid"}
              onChange={(e) => setRrfK(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-accent disabled:opacity-40"
            />
          </div>
        </div>
      </div>

      <div className="space-y-5 lg:col-span-7">
        <div className="grid grid-cols-3 gap-3">
          <div
            className={`rounded-md border px-3.5 py-3 ${
              isAbstained
                ? "border-amber-600/30 bg-amber-50 text-amber-900"
                : "border-signal/30 bg-signal/5 text-signal"
            }`}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-80">
              Guardrail
            </p>
            <p className="mt-1 text-base font-semibold tracking-tight">
              {result.groundingStatus}
            </p>
          </div>
          <div className="rounded-md border border-border bg-bg px-3.5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
              Confidence
            </p>
            <p className="mt-1 text-base font-semibold tracking-tight text-ink">
              {result.confidencePct}%
            </p>
          </div>
          <div className="rounded-md border border-border bg-bg px-3.5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
              Context Budget
            </p>
            <p className="mt-1 text-base font-semibold tracking-tight text-ink">
              ~{result.totalContextTokens} tok
            </p>
          </div>
        </div>

        <div className="rounded-md border border-border bg-bg p-4 sm:p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
            Grounded Synthesis (Zero Uncited Claims)
          </p>
          {isAbstained ? (
            <div className="mt-3 rounded border border-amber-600/30 bg-amber-50/70 p-3.5 text-sm leading-relaxed text-amber-950">
              {result.abstentionReason}
            </div>
          ) : (
            <div className="mt-3 space-y-2.5 text-[13.5px] leading-relaxed text-ink-secondary">
              {result.answerSentences.map((s) => (
                <p key={s.citationIndex}>
                  <span className="mr-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded bg-accent-soft px-1 font-mono text-[10px] font-semibold text-accent">
                    {s.citationIndex}
                  </span>
                  {s.text}
                </p>
              ))}
            </div>
          )}
        </div>

        {result.retrieved.length > 0 ? (
          <div className="divide-y divide-border overflow-hidden rounded-md border border-border bg-bg">
            {result.retrieved.map((r, idx) => (
              <div
                key={r.chunk.id}
                className="flex flex-col gap-1.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold text-accent">
                      [{idx + 1}]
                    </span>
                    <span className="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                      {r.chunk.sourceType}
                    </span>
                    {r.chunk.external ? (
                      <a
                        href={r.chunk.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent"
                      >
                        {r.chunk.sourceTitle}
                        <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
                      </a>
                    ) : (
                      <Link
                        href={r.chunk.href}
                        className="text-sm font-medium text-ink hover:text-accent"
                      >
                        {r.chunk.sourceTitle}
                      </Link>
                    )}
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-ink-muted">
                    BM25: {r.bm25Rank ? `#${r.bm25Rank}` : "—"} (
                    {r.bm25Score.toFixed(2)}) · Sem:{" "}
                    {r.semanticRank ? `#${r.semanticRank}` : "—"} (
                    {r.semanticScore.toFixed(2)}) · RRF: {r.rrfScore.toFixed(4)}
                  </p>
                </div>
                <span className="shrink-0 font-mono text-[10px] text-ink-muted">
                  ~{r.chunk.approxTokens} tok
                </span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

function RoleMatcherLab() {
  const [query, setQuery] = useState<string>(JD_PRESETS[0].text);
  const [copied, setCopied] = useState(false);

  const match = useMemo(() => matchRoleOrQuestion(query), [query]);

  async function copyPitch() {
    if (!match.tailoredPitch) return;
    try {
      await navigator.clipboard.writeText(match.tailoredPitch);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
            Load Sample Job Description
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {JD_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => setQuery(preset.text)}
                className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                  query === preset.text
                    ? "border-ink bg-ink text-bg"
                    : "border-border bg-bg text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="jd-input"
            className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted"
          >
            Or paste your own JD / screening prompt
          </label>
          <textarea
            id="jd-input"
            rows={5}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Paste a role description mentioning LLMs, evals, DuckDB, SQL, drift monitoring, consulting..."
            className="mt-2 w-full resize-y rounded-md border border-border-strong bg-bg px-3.5 py-3 text-sm leading-relaxed text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-5 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-border bg-bg p-4">
          <div className="min-w-[180px] flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                Grounded Role Alignment
              </p>
              <p className="font-mono text-lg font-semibold text-accent">
                {match.overallScore}%
              </p>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-surface-subtle">
              <div
                className="h-full rounded-full bg-accent transition-all duration-300"
                style={{ width: `${match.overallScore}%` }}
              />
            </div>
          </div>
          <button
            type="button"
            onClick={copyPitch}
            disabled={!match.tailoredPitch}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border-strong bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink disabled:opacity-40"
          >
            {copied ? (
              <>
                <CheckIcon className="h-3.5 w-3.5 text-signal" />
                <span className="text-signal">Copied</span>
              </>
            ) : (
              <>
                <CopyIcon className="h-3.5 w-3.5" />
                <span>Copy summary</span>
              </>
            )}
          </button>
        </div>

        <div className="divide-y divide-border overflow-hidden rounded-md border border-border bg-bg">
          {match.evidence.map(({ doc, matchedTerms }) => (
            <div
              key={doc.id}
              className="flex flex-col gap-1.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                    {doc.kind}
                  </span>
                  {doc.external ? (
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-ink hover:text-accent"
                    >
                      {doc.title}
                      <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
                    </a>
                  ) : (
                    <Link
                      href={doc.href}
                      className="text-sm font-medium text-ink hover:text-accent"
                    >
                      {doc.title}
                    </Link>
                  )}
                </div>
                <p className="mt-0.5 truncate text-xs text-ink-muted">
                  {doc.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap gap-1 sm:justify-end">
                {matchedTerms.slice(0, 4).map((term) => (
                  <span
                    key={term}
                    className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-[10px] text-ink-secondary"
                  >
                    {term}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-md border border-border bg-surface-subtle/60 p-3.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
            Honest Screening Notes
          </p>
          <ul className="mt-2 space-y-1 text-xs leading-relaxed text-ink-secondary">
            {match.interviewNotes.map((note) => (
              <li key={note}>· {note}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function DriftLab() {
  const [params, setParams] = useState<DriftParams>(DRIFT_PRESETS[2].params);
  const [activePreset, setActivePreset] = useState<string>("sentinel");

  const result = useMemo(() => analyzeDrift(params), [params]);
  const maxPct = Math.max(
    20,
    ...result.bins.map((b) => Math.max(b.refPct, b.prodPct))
  );

  const healthColor =
    result.healthStatus === "HEALTHY"
      ? "text-signal border-signal/30 bg-signal/5"
      : result.healthStatus === "WATCH"
      ? "text-amber-800 border-amber-600/30 bg-amber-50"
      : "text-red-800 border-red-600/30 bg-red-50";

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-4">
        <div className="grid grid-cols-2 gap-2">
          {DRIFT_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setActivePreset(preset.id);
                setParams(preset.params);
              }}
              className={`cursor-pointer rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors ${
                activePreset === preset.id
                  ? "border-ink bg-ink text-bg"
                  : "border-border bg-bg text-ink-secondary hover:border-border-strong hover:text-ink"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        <div className="space-y-4 border-t border-border pt-4">
          <div>
            <div className="flex justify-between font-mono text-[11px]">
              <label htmlFor="mean-shift" className="text-ink-secondary">
                Mean shift (σ)
              </label>
              <span className="text-ink">{params.meanShift.toFixed(2)}σ</span>
            </div>
            <input
              id="mean-shift"
              type="range"
              min={-1.2}
              max={2.2}
              step={0.05}
              value={params.meanShift}
              onChange={(e) => {
                setActivePreset("custom");
                setParams((p) => ({
                  ...p,
                  meanShift: parseFloat(e.target.value),
                }));
              }}
              className="mt-1.5 w-full accent-accent"
            />
          </div>
          <div>
            <div className="flex justify-between font-mono text-[11px]">
              <label htmlFor="var-scale" className="text-ink-secondary">
                Variance spread
              </label>
              <span className="text-ink">
                {params.varianceScale.toFixed(2)}×
              </span>
            </div>
            <input
              id="var-scale"
              type="range"
              min={0.65}
              max={2.1}
              step={0.05}
              value={params.varianceScale}
              onChange={(e) => {
                setActivePreset("custom");
                setParams((p) => ({
                  ...p,
                  varianceScale: parseFloat(e.target.value),
                }));
              }}
              className="mt-1.5 w-full accent-accent"
            />
          </div>
          <div>
            <div className="flex justify-between font-mono text-[11px]">
              <label htmlFor="outlier-rate" className="text-ink-secondary">
                Tail anomalies
              </label>
              <span className="text-ink">
                {(params.outlierRate * 100).toFixed(0)}%
              </span>
            </div>
            <input
              id="outlier-rate"
              type="range"
              min={0}
              max={0.25}
              step={0.01}
              value={params.outlierRate}
              onChange={(e) => {
                setActivePreset("custom");
                setParams((p) => ({
                  ...p,
                  outlierRate: parseFloat(e.target.value),
                }));
              }}
              className="mt-1.5 w-full accent-accent"
            />
          </div>
        </div>

        <div className="rounded-md border border-border bg-bg p-3.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
              Retrain Gate
            </span>
            <span className="font-mono text-[11px] font-semibold text-ink">
              {result.recommendation}
            </span>
          </div>
          <ul className="mt-2 space-y-1 text-ink-secondary">
            {result.reasons.map((r) => (
              <li key={r}>· {r}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="space-y-5 lg:col-span-8">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className={`rounded-md border px-3.5 py-3 ${healthColor}`}>
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] opacity-80">
              Health Score
            </p>
            <p className="mt-1 text-xl font-semibold tracking-tight">
              {result.healthScore.toFixed(1)}
            </p>
            <p className="font-mono text-[10px]">{result.healthStatus}</p>
          </div>
          <div className="rounded-md border border-border bg-bg px-3.5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
              PSI Score
            </p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-ink">
              {result.psi.toFixed(3)}
            </p>
            <p className="font-mono text-[10px] text-ink-muted">
              {result.psiStatus}
            </p>
          </div>
          <div className="rounded-md border border-border bg-bg px-3.5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
              KS D-Stat
            </p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-ink">
              {result.ksStat.toFixed(3)}
            </p>
            <p className="font-mono text-[10px] text-ink-muted">
              {result.ksSignificant ? "p < 0.05 shift" : "Not sig."}
            </p>
          </div>
          <div className="rounded-md border border-border bg-bg px-3.5 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
              Anomalies
            </p>
            <p className="mt-1 text-xl font-semibold tracking-tight text-ink">
              {result.anomalyRatePct.toFixed(1)}%
            </p>
          </div>
        </div>

        <div className="rounded-md border border-border bg-bg p-4 sm:p-5">
          <svg
            viewBox="0 0 600 205"
            className="h-auto w-full"
            role="img"
            aria-label="Histogram comparing reference and shifted production distributions"
          >
            {[0, 0.25, 0.5, 0.75, 1].map((t) => {
              const y = 170 - t * 145;
              return (
                <g key={t}>
                  <line
                    x1={28}
                    y1={y}
                    x2={588}
                    y2={y}
                    stroke="#e4e3dd"
                    strokeDasharray={t === 0 ? undefined : "3 3"}
                  />
                  <text
                    x={22}
                    y={y + 3}
                    textAnchor="end"
                    fontSize="9"
                    fill="#70706a"
                    className="font-mono"
                  >
                    {Math.round(t * maxPct)}%
                  </text>
                </g>
              );
            })}
            {result.bins.map((bin, i) => {
              const x0 = 36 + i * 55;
              const refH = (bin.refPct / maxPct) * 145;
              const prodH = (bin.prodPct / maxPct) * 145;
              return (
                <g key={bin.label}>
                  <rect
                    x={x0}
                    y={170 - refH}
                    width={20}
                    height={Math.max(1, refH)}
                    rx={2}
                    fill="#c9c8bf"
                  />
                  <rect
                    x={x0 + 22}
                    y={170 - prodH}
                    width={20}
                    height={Math.max(1, prodH)}
                    rx={2}
                    fill="#1b43c6"
                    fillOpacity={0.88}
                  />
                  <text
                    x={x0 + 21}
                    y={188}
                    textAnchor="middle"
                    fontSize="9"
                    fill="#70706a"
                    className="font-mono"
                  >
                    {bin.start}–{bin.end}
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="mt-2 flex items-center justify-between text-xs text-ink-muted">
            <span>Gray = Reference · Blue = Production (n=600 each)</span>
            <Link
              href="/work/sentinelml"
              className="inline-flex items-center gap-1 font-medium text-ink hover:text-accent"
            >
              SentinelML case study
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function InteractiveLab() {
  const [activeTab, setActiveTab] = useState<LabTab>("eval");

  useEffect(() => {
    function onOpenTab(e: Event) {
      const detail = (e as CustomEvent<LabTab>).detail;
      if (
        detail === "eval" ||
        detail === "rag" ||
        detail === "duckdb" ||
        detail === "matcher" ||
        detail === "drift"
      ) {
        setActiveTab(detail);
      }
    }
    window.addEventListener("open-workbench-tab", onOpenTab);
    return () => window.removeEventListener("open-workbench-tab", onOpenTab);
  }, []);

  return (
    <section
      id="lab"
      className="scroll-mt-20 border-t border-border bg-surface py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col gap-5 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
              Living AI Engineering Workbench · Interactive Proof
            </p>
            <h2 className="mt-2 font-serif text-3xl font-normal tracking-tight text-ink sm:text-[2.5rem]">
              Don&apos;t read claims —{" "}
              <em className="italic text-accent">audit the work live.</em>
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
              Built directly around my real internships and AI systems: a
              7-class LLM evaluation audit (MeetIQ), hybrid RAG with abstention
              guardrails, a 79M-row DuckDB pushdown simulator (10x.ai), JD fit
              retrieval, and drift monitoring (SentinelML).
            </p>
          </div>
          <Link
            href="/brief"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border-strong bg-bg px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
          >
            <span>Open 1-page executive brief</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div
          role="tablist"
          aria-label="Interactive AI and data engineering workbench"
          className="mt-6 grid grid-cols-2 gap-2.5 lg:grid-cols-5"
        >
          {LAB_TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-md border px-3.5 py-3 text-left transition-colors ${
                  active
                    ? "border-ink bg-bg shadow-[0_1px_0_0_#141413]"
                    : "border-border bg-bg/50 hover:border-border-strong hover:bg-bg"
                }`}
              >
                <p
                  className={`font-mono text-[9.5px] uppercase tracking-[0.1em] ${
                    active ? "text-accent" : "text-ink-muted"
                  }`}
                >
                  {tab.index} · {tab.tag}
                </p>
                <p
                  className={`mt-1 text-[13px] font-semibold ${
                    active ? "text-ink" : "text-ink-secondary"
                  }`}
                >
                  {tab.label}
                </p>
              </button>
            );
          })}
        </div>

        <div className="mt-7 rounded-lg border border-border bg-surface p-5 sm:p-7">
          {activeTab === "eval" ? (
            <EvalAuditLab />
          ) : activeTab === "rag" ? (
            <RagLab />
          ) : activeTab === "duckdb" ? (
            <DuckDbLab />
          ) : activeTab === "matcher" ? (
            <RoleMatcherLab />
          ) : (
            <DriftLab />
          )}
        </div>
      </div>
    </section>
  );
}
