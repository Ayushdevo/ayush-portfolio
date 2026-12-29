"use client";

import { ArrowRight } from "./Icons";

export function QuickWorkbenchPill({
  tab = "eval",
  label = "Ask / Audit live",
}: {
  tab?: "eval" | "rag" | "duckdb" | "matcher" | "drift";
  label?: string;
}) {
  function jump() {
    window.dispatchEvent(new CustomEvent("open-workbench-tab", { detail: tab }));
    document.getElementById("lab")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <button
      type="button"
      onClick={jump}
      className="no-print fixed bottom-5 right-5 z-40 inline-flex cursor-pointer items-center gap-2 rounded-full border border-ink bg-ink px-4 py-2.5 text-xs font-medium text-bg shadow-[0_10px_30px_-10px_rgba(20,20,19,0.45)] transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent"
    >
      <span
        className="h-2 w-2 rounded-full bg-[#4ade80]"
        aria-hidden="true"
      />
      <span>{label}</span>
      <ArrowRight className="h-3.5 w-3.5" />
    </button>
  );
}
