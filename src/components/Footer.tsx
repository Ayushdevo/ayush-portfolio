import Link from "next/link";
import { SITE } from "@/data/portfolio";
import { ArrowUpRight } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10">
        {/* Machine-Readable & AI Agent Strip */}
        <div className="mb-8 flex flex-col gap-3 rounded-lg border border-border bg-surface px-4 py-3.5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2 text-ink-secondary">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
              AI-Agent Ready
            </span>
            <span className="text-ink-muted">·</span>
            <span className="font-mono text-[11px] text-ink-muted">
              curl {SITE.siteUrl}/api/dossier
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <a
              href="/llms.txt"
              className="text-ink transition-colors hover:text-accent"
            >
              /llms.txt
            </a>
            <a
              href="/api/dossier"
              className="text-ink transition-colors hover:text-accent"
            >
              /api/dossier
            </a>
            <Link
              href="/resume"
              className="text-ink transition-colors hover:text-accent"
            >
              /resume
            </Link>
            <Link
              href="/brief"
              className="text-ink transition-colors hover:text-accent"
            >
              /brief
            </Link>
            <a
              href="/sitemap.xml"
              className="text-ink-muted transition-colors hover:text-ink"
            >
              /sitemap.xml
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-6 text-sm text-ink-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <p className="font-serif text-base text-ink">{SITE.name}</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Updated {SITE.lastUpdated} · CI-tested Next.js &amp; AI Workbench
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[13px] text-ink-secondary">
            <a
              href={SITE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-ink"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-ink"
            >
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={SITE.kaggle}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-ink"
            >
              Kaggle
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <Link href="/#lab" className="transition-colors hover:text-ink">
              AI Workbench
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
