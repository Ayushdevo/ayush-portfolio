import Link from "next/link";
import { SITE } from "@/data/portfolio";
import { ArrowUpRight } from "./Icons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-ink-muted md:flex-row md:items-center md:justify-between md:px-10">
        <div className="flex flex-col gap-1">
          <p className="font-serif text-base text-ink">{SITE.name}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
            Updated {SITE.lastUpdated} · Built with Next.js & Tailwind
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
          <Link href="/#work" className="transition-colors hover:text-ink">
            Case Studies
          </Link>
        </div>
      </div>
    </footer>
  );
}
