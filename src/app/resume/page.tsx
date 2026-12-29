import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@/components/Icons";
import { ResumeBuilder } from "@/components/ResumeBuilder";

export const metadata: Metadata = {
  title: "Resume Generator (PDF · LaTeX · Markdown)",
  description:
    "Single-click role-tailored resume generator for AI/LLM Engineering, AI & Data Consulting, and Data Science roles.",
};

export default function ResumeGeneratorPage() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <div className="mx-auto max-w-5xl px-6 py-10 md:px-10 md:py-12">
        <div className="no-print mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to portfolio</span>
          </Link>
          <Link
            href="/brief"
            className="font-mono text-[11px] text-ink-secondary transition-colors hover:text-accent"
          >
            1-Page Executive Brief →
          </Link>
        </div>

        <ResumeBuilder />
      </div>
    </div>
  );
}
