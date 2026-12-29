"use client";

import Link from "next/link";
import { useState } from "react";
import {
  OPEN_SOURCE_CONTRIBUTIONS,
  PROJECTS,
  ROLE_LENSES,
  type RoleLens,
} from "@/data/portfolio";
import { ArrowRight, ArrowUpRight } from "./Icons";

export function PortfolioShowcase() {
  const [activeLens, setActiveLens] = useState<RoleLens>("all");

  const currentLens =
    ROLE_LENSES.find((lens) => lens.id === activeLens) ?? ROLE_LENSES[0];

  const filteredProjects =
    activeLens === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category.includes(activeLens));

  const filteredOss =
    activeLens === "all"
      ? OPEN_SOURCE_CONTRIBUTIONS
      : OPEN_SOURCE_CONTRIBUTIONS.filter((item) =>
          item.category.includes(activeLens)
        );

  return (
    <>
      {/* Selected Work Section */}
      <section
        id="work"
        className="scroll-mt-20 border-t border-border py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                02 / Selected Work
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Systems built end-to-end with verified evaluation, defensive
                validation, and honest limitations.
              </p>
            </div>

            <div className="md:col-span-9">
              {/* Role-Fit Lens Control */}
              <div className="mb-10 border-b border-border pb-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                      Recruiter Role Lens
                    </p>
                    <p className="mt-1.5 text-sm text-ink-secondary">
                      {currentLens.blurb}
                    </p>
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label="Filter portfolio by target role"
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {ROLE_LENSES.map((lens) => {
                    const isActive = lens.id === activeLens;
                    return (
                      <button
                        key={lens.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveLens(lens.id)}
                        className={`cursor-pointer rounded-md border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                          isActive
                            ? "border-ink bg-ink text-bg"
                            : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                        }`}
                      >
                        {lens.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Project List */}
              <div className="divide-y divide-border">
                {filteredProjects.map((project) => (
                  <article key={project.slug} className="group py-10 first:pt-2 last:pb-0">
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <div className="flex items-baseline gap-3">
                          <span className="font-mono text-xs text-ink-muted">
                            {project.index}
                          </span>
                          <h2 className="font-serif text-3xl font-normal tracking-tight text-ink md:text-[2.15rem]">
                            <Link
                              href={`/work/${project.slug}`}
                              className="transition-colors group-hover:text-accent"
                            >
                              {project.title}
                            </Link>
                          </h2>
                        </div>
                        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                          <span>{project.roleLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.year}</span>
                        </div>
                      </div>

                      <p className="max-w-2xl text-base leading-relaxed text-ink-secondary">
                        {project.summary}
                      </p>

                      {/* Verified Highlights Strip */}
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {project.highlights.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-md border border-border bg-surface px-3.5 py-3"
                          >
                            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                              {metric.label}
                            </p>
                            <p className="mt-1 text-base font-semibold tracking-tight text-ink">
                              {metric.value}
                            </p>
                            {metric.note ? (
                              <p className="mt-0.5 text-[11px] text-ink-muted">
                                {metric.note}
                              </p>
                            ) : null}
                          </div>
                        ))}
                      </div>

                      {/* Stack + Actions */}
                      <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 6).map((tech) => (
                            <span
                              key={tech}
                              className="rounded bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex shrink-0 items-center gap-5 text-[13px] font-medium">
                          <Link
                            href={`/work/${project.slug}`}
                            className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
                          >
                            <span>Read case study</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                          </Link>
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-ink-muted transition-colors hover:text-ink"
                          >
                            <span>Source</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Open Source Ledger Section */}
      <section
        id="open-source"
        className="scroll-mt-20 border-t border-border bg-surface py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                03 / Open Source
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                A high-trust signal for hiring teams: shipping real fixes,
                boundary hardening, tests, and documentation inside unfamiliar
                upstream codebases.
              </p>
              <p className="mt-4 font-mono text-[11px] text-ink-muted">
                Showing {filteredOss.length} of {OPEN_SOURCE_CONTRIBUTIONS.length}{" "}
                entries
              </p>
            </div>

            <div className="md:col-span-9">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-border-strong font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                      <th className="py-3 pr-4 font-medium">Repository</th>
                      <th className="py-3 pr-4 font-medium">Domain</th>
                      <th className="py-3 pr-4 font-medium">Contribution</th>
                      <th className="py-3 text-right font-medium">Ref</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border align-top text-sm">
                    {filteredOss.map((item) => (
                      <tr
                        key={item.repo}
                        className="transition-colors hover:bg-bg/80"
                      >
                        <td className="py-4 pr-4">
                          <a
                            href={item.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-mono text-[13px] font-medium text-ink transition-colors hover:text-accent"
                          >
                            <span>{item.repo}</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-ink-muted" />
                          </a>
                          <p className="mt-0.5 text-xs text-ink-muted">
                            {item.org}
                          </p>
                        </td>
                        <td className="py-4 pr-4 whitespace-nowrap">
                          <span className="inline-flex rounded bg-surface-subtle px-2 py-0.5 font-mono text-[11px] text-ink-secondary">
                            {item.area}
                          </span>
                        </td>
                        <td className="py-4 pr-4 text-[13.5px] leading-relaxed text-ink-secondary">
                          {item.summary}
                        </td>
                        <td className="py-4 text-right font-mono text-[11px] whitespace-nowrap text-ink-muted">
                          {item.commitRef ?? "PR / OSS"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5 text-xs text-ink-muted">
                <p>
                  Commit SHAs correspond to local git history verified on this
                  machine; verify external PR URLs before final deployment.
                </p>
                <a
                  href="https://github.com/Ayushdevo"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-ink transition-colors hover:text-accent"
                >
                  Full GitHub activity
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
