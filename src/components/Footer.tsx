import Link from "next/link";
import { SITE } from "@/data/portfolio";
import { computePortfolioStats } from "@/lib/portfolioStats";
import { ArrowUpRight } from "./Icons";

export function Footer() {
  const stats = computePortfolioStats();
  return (
    <footer className="border-t border-border bg-bg">
      <div className="mx-auto max-w-6xl px-6 py-10 md:px-10">
        <div className="flex flex-col gap-6 text-sm text-ink-muted md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <p className="font-serif text-base text-ink">{SITE.name}</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
              Updated {SITE.lastUpdated} · {stats.projectCount} case studies · {stats.openSourceCount} OSS entries · {stats.totalSkills} verified skills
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
            <a
              href="/feed.xml"
              className="transition-colors hover:text-ink"
            >
              RSS
            </a>
            <a
              href="/contact.vcf"
              className="transition-colors hover:text-ink"
            >
              vCard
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
