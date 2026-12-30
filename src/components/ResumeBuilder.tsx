"use client";

import { useMemo, useState } from "react";
import { SITE } from "@/data/portfolio";
import {
  buildResume,
  formatResumeJson,
  formatResumeLatex,
  formatResumeMarkdown,
  formatResumePlainText,
  getResumeFilename,
  RESUME_TRACKS,
  type ResumeTrack,
} from "@/lib/resumeGenerator";
import { ArrowUpRight, CheckIcon, CopyIcon, FileTextIcon } from "./Icons";

function downloadTextFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function ResumeBuilder() {
  const [trackId, setTrackId] = useState<ResumeTrack>("ai-llm");
  const [copiedAts, setCopiedAts] = useState(false);

  const built = useMemo(() => buildResume(trackId), [trackId]);

  function handleDownloadMd() {
    downloadTextFile(
      getResumeFilename(trackId, "md"),
      formatResumeMarkdown(built),
      "text/markdown;charset=utf-8"
    );
  }

  function handleDownloadTex() {
    downloadTextFile(
      getResumeFilename(trackId, "tex"),
      formatResumeLatex(built),
      "application/x-tex;charset=utf-8"
    );
  }

  function handleDownloadJson() {
    downloadTextFile(
      getResumeFilename(trackId, "json"),
      formatResumeJson(built),
      "application/json;charset=utf-8"
    );
  }

  async function handleCopyPlainText() {
    try {
      await navigator.clipboard.writeText(formatResumePlainText(built));
      setCopiedAts(true);
      window.setTimeout(() => setCopiedAts(false), 2200);
    } catch {
      setCopiedAts(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Control Toolbar (hidden when printing PDF) */}
      <div className="no-print rounded-lg border border-border-strong bg-surface p-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              Single-Click Role-Tailored Resume Generator
            </p>
            <p className="mt-1 text-sm text-ink-secondary">
              Switch target role to reorder experience, projects, OSS, and
              keywords live — then export PDF, LaTeX (Overleaf), Markdown, or
              ATS plain text in one click.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-ink px-4 py-2 text-xs font-medium text-bg transition-colors hover:bg-accent"
            >
              <FileTextIcon className="h-3.5 w-3.5" />
              <span>Save / Print PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadTex}
              className="cursor-pointer rounded-md border border-border-strong bg-bg px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              .tex (LaTeX)
            </button>
            <button
              type="button"
              onClick={handleDownloadMd}
              className="cursor-pointer rounded-md border border-border-strong bg-bg px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              .md
            </button>
            <button
              type="button"
              onClick={handleDownloadJson}
              className="cursor-pointer rounded-md border border-border-strong bg-bg px-3.5 py-2 font-mono text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              .json
            </button>
            <button
              type="button"
              onClick={handleCopyPlainText}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border-strong bg-bg px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-ink"
            >
              {copiedAts ? (
                <>
                  <CheckIcon className="h-3.5 w-3.5 text-signal" />
                  <span className="text-signal">Copied ATS text</span>
                </>
              ) : (
                <>
                  <CopyIcon className="h-3.5 w-3.5" />
                  <span>Copy ATS text</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Track selector */}
        <div
          role="tablist"
          aria-label="Choose target role for resume tailoring"
          className="mt-5 grid grid-cols-1 gap-2 border-t border-border pt-4 sm:grid-cols-3"
        >
          {RESUME_TRACKS.map((t) => {
            const active = t.id === trackId;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTrackId(t.id)}
                className={`cursor-pointer rounded-md border px-3.5 py-2.5 text-left transition-colors ${
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-border bg-bg text-ink-secondary hover:border-border-strong hover:text-ink"
                }`}
              >
                <p className="text-sm font-semibold">{t.label}</p>
                <p className="mt-0.5 truncate font-mono text-[10px] opacity-80">
                  {t.headline}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* ATS-Clean Printable Resume Sheet */}
      <article className="mx-auto max-w-[816px] rounded-lg border border-border bg-surface p-8 text-ink shadow-[0_12px_40px_-24px_rgba(20,20,19,0.2)] sm:p-11 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b border-ink pb-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-serif text-[2.15rem] font-normal leading-none tracking-tight text-ink">
                {SITE.name}
              </h1>
              <p className="mt-1.5 text-[13px] font-medium text-accent">
                {built.track.headline}
              </p>
            </div>
            <div className="space-y-0.5 font-mono text-[10.5px] text-ink-secondary sm:text-right">
              <p>{SITE.email}</p>
              <p>
                <a href={SITE.github} className="hover:text-accent">
                  github.com/{SITE.githubHandle}
                </a>{" "}
                ·{" "}
                <a href={SITE.linkedin} className="hover:text-accent">
                  linkedin.com/{SITE.linkedinHandle}
                </a>
              </p>
              <p>{SITE.location.split("·")[0].trim()}</p>
            </div>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-4">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Summary
          </h2>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-secondary">
            {built.track.summary}
          </p>
        </section>

        {/* Experience */}
        <section className="mt-5 border-t border-border pt-4">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Experience
          </h2>
          <div className="mt-2.5 space-y-4">
            {built.experience.map((e) => (
              <div key={e.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-[13.5px] font-semibold text-ink">
                    {e.role}{" "}
                    <span className="font-normal text-ink-secondary">
                      |{" "}
                      <a
                        href={e.companyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-accent hover:underline"
                      >
                        {e.company}
                      </a>
                    </span>
                  </p>
                  <span className="font-mono text-[10.5px] text-ink-muted">
                    {e.period}
                  </span>
                </div>
                <ul className="mt-1.5 space-y-1 text-[12.2px] leading-snug text-ink-secondary">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-ink-muted" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-1 font-mono text-[10px] text-ink-muted">
                  Skills: {e.skills.map((s) => s.name).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-5 border-t border-border pt-4">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Education
          </h2>
          <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[13px] font-semibold text-ink">
              Indian Institute of Technology (IIT) Guwahati
            </p>
            <span className="text-[12px] text-ink-secondary">
              Undergraduate — Data Science &amp; AI
            </span>
          </div>
        </section>

        {/* Selected Projects */}
        <section className="mt-5 border-t border-border pt-4">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Selected Projects
          </h2>
          <div className="mt-2.5 space-y-3">
            {built.projects.map((p) => (
              <div key={p.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-[13px] font-semibold text-ink">
                    {p.title}{" "}
                    <span className="font-normal text-ink-muted">
                      · {p.roleLabel}
                    </span>
                  </p>
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-0.5 font-mono text-[10px] text-accent hover:underline"
                  >
                    Source
                    <ArrowUpRight className="no-print h-3 w-3" />
                  </a>
                </div>
                <p className="mt-0.5 text-[12px] leading-snug text-ink-secondary">
                  {p.tagline} ({p.highlights.slice(0, 3).map((h) => `${h.label}: ${h.value}`).join(" · ")})
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-ink-muted">
                  {p.stack.slice(0, 6).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Open Source */}
        <section className="mt-5 border-t border-border pt-4">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Upstream Open Source Contributions
          </h2>
          <ul className="mt-2 space-y-1 text-[11.8px] leading-snug text-ink-secondary">
            {built.oss.map((o) => (
              <li key={o.repo}>
                <span className="font-mono text-[11px] font-semibold text-ink">
                  {o.repo}
                </span>{" "}
                <span className="text-ink-muted">({o.area}):</span> {o.summary}
              </li>
            ))}
          </ul>
        </section>

        {/* Skills */}
        <section className="mt-5 border-t border-border pt-4">
          <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1.5 text-[12px] leading-snug text-ink-secondary">
            {built.track.skillLines.map((s) => (
              <p key={s.label}>
                <span className="font-semibold text-ink">{s.label}:</span>{" "}
                {s.value}
              </p>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
