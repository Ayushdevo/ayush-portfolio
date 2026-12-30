import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "@/components/Icons";
import { PrintButton } from "@/components/PrintButton";
import {
  CAPABILITY_GROUPS,
  EXPERIENCE,
  OPEN_SOURCE_CONTRIBUTIONS,
  PROJECTS,
  SITE,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Executive Dossier (1-Page Brief)",
  description:
    "Forwardable 1-page executive brief for AI, LLM Engineering, Data Science, and AI & Data Consulting hiring leaders.",
};

export default function ExecutiveBriefPage() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <div className="mx-auto max-w-4xl px-6 py-10 md:px-10 md:py-12">
        {/* Top bar (hidden in print) */}
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to full interactive portfolio</span>
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="hidden font-mono text-[11px] text-ink-muted sm:inline">
              Optimized for 1-page PDF forward
            </span>
            <a
              href="/contact.vcf"
              className="rounded-md border border-border-strong bg-surface px-3 py-2 font-mono text-[11px] text-ink transition-colors hover:border-ink"
            >
              Save vCard (.vcf)
            </a>
            <PrintButton />
          </div>
        </div>

        {/* Printable Dossier Sheet */}
        <article className="rounded-lg border border-border bg-surface p-7 sm:p-10 print:rounded-none print:border-0 print:p-0">
          {/* Header */}
          <header className="border-b border-border-strong pb-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
                  Executive Candidate Brief · {SITE.lastUpdated}
                </p>
                <h1 className="mt-1 font-serif text-4xl font-normal tracking-tight text-ink">
                  {SITE.name}
                </h1>
                <p className="mt-1 text-sm font-medium text-ink-secondary">
                  {SITE.roleHeadline} · IIT Guwahati (Undergraduate, Data Science &amp; AI)
                </p>
              </div>
              <div className="space-y-1 font-mono text-[11px] text-ink-secondary sm:text-right">
                <p>{SITE.email}</p>
                <p>github.com/{SITE.githubHandle}</p>
                <p>linkedin.com/{SITE.linkedinHandle}</p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { label: "Data Scale", value: "79M+ rows", sub: "10x.ai · DuckDB" },
                { label: "Efficiency", value: "50%+ faster", sub: "Data prep pipeline" },
                { label: "LLM Evals", value: "7-Class", sub: "Agencel (MeetIQ)" },
                { label: "Upstream OSS", value: "openworker+", sub: "optax · evidently" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded border border-border bg-bg px-3 py-2"
                >
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-ink-muted">
                    {stat.label}
                  </p>
                  <p className="text-base font-semibold tracking-tight text-ink">
                    {stat.value}
                  </p>
                  <p className="text-[10.5px] text-ink-muted">{stat.sub}</p>
                </div>
              ))}
            </div>
          </header>

          {/* Experience */}
          <section className="mt-7">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Experience
            </h2>
            <div className="mt-3 space-y-5">
              {EXPERIENCE.map((item) => (
                <div key={item.id} className="flex items-start gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.logo}
                    alt={`${item.company} mark`}
                    width={36}
                    height={36}
                    className="mt-0.5 h-9 w-9 shrink-0 rounded-lg border border-border object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-[15px] font-semibold text-ink">
                        {item.role}{" "}
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-0.5 font-normal text-accent hover:underline"
                        >
                          · {item.company}
                          <ArrowUpRight className="no-print h-3 w-3" />
                        </a>
                      </h3>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {item.period}
                      </span>
                    </div>
                    <ul className="mt-1.5 space-y-1 text-[13px] leading-snug text-ink-secondary">
                      {item.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-1.5 font-mono text-[10.5px] text-ink-muted">
                      Skills: {item.skills.map((s) => s.name).join(" · ")}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Systems */}
          <section className="mt-7 border-t border-border pt-6">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
              Selected AI &amp; Data Systems
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {PROJECTS.slice(0, 4).map((p) => (
                <div
                  key={p.slug}
                  className="rounded border border-border bg-bg/60 px-3.5 py-2.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <Link
                      href={`/work/${p.slug}`}
                      className="text-sm font-semibold text-ink hover:text-accent"
                    >
                      {p.title}
                    </Link>
                    <span className="font-mono text-[10px] text-ink-muted">
                      {p.highlights[0]?.value}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-ink-secondary">
                    {p.tagline}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Open Source & Core Capabilities */}
          <section className="mt-7 grid grid-cols-1 gap-6 border-t border-border pt-6 sm:grid-cols-2">
            <div>
              <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Upstream Open Source Highlights
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-xs leading-snug text-ink-secondary">
                {OPEN_SOURCE_CONTRIBUTIONS.slice(0, 6).map((o) => (
                  <li key={o.repo} className="flex items-start justify-between gap-2">
                    <a
                      href={o.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-ink hover:text-accent"
                    >
                      {o.repo}
                      <ArrowUpRight className="no-print h-3 w-3 text-ink-muted" />
                    </a>
                    <span className="text-right text-[11px] text-ink-muted">
                      {o.area}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
                Core Capabilities
              </h2>
              <div className="mt-2.5 space-y-2 text-xs leading-snug text-ink-secondary">
                {CAPABILITY_GROUPS.map((g) => (
                  <p key={g.index}>
                    <span className="font-semibold text-ink">{g.title}:</span>{" "}
                    {g.items.slice(0, 4).join(" · ")}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {/* Footer note */}
          <footer className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
            <span>{SITE.availability}</span>
            <span>Interactive Lab &amp; Case Studies: {SITE.siteUrl}</span>
          </footer>
        </article>
      </div>
    </div>
  );
}
