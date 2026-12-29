import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/Icons";
import { PROJECTS } from "@/data/portfolio";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: `${project.title} — Case Study`,
      description: project.summary,
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (currentIndex === -1) notFound();

  const project = PROJECTS[currentIndex];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <Header />

      <main className="flex-1">
        {/* Back link + Title */}
        <article className="mx-auto max-w-5xl px-6 pb-20 pt-12 md:px-10 md:pt-16">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to selected work</span>
          </Link>

          <header className="mt-8 border-b border-border pb-10">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              <span>Case Study {project.index}</span>
              <span aria-hidden="true">·</span>
              <span>{project.roleLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.status}</span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-normal tracking-tight text-ink sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-secondary">
              {project.tagline}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-ink px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent"
              >
                <span>Inspect repository</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
                >
                  <span>Live demo</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : null}
            </div>

            {/* Key Metrics */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {project.highlights.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-md border border-border bg-surface px-4 py-3.5"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                    {metric.label}
                  </p>
                  <p className="mt-1 text-lg font-semibold tracking-tight text-ink">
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
          </header>

          {/* Body */}
          <div className="mt-12 space-y-14">
            {/* Problem & Approach */}
            <section className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  The Problem
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-ink-secondary">
                  {project.problem}
                </p>
              </div>
              <div>
                <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  System Approach
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.7] text-ink-secondary">
                  {project.approach}
                </p>
              </div>
            </section>

            {/* Architecture Flow */}
            <section className="border-t border-border pt-10">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Architecture Pipeline
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {project.architecture.map((step) => (
                  <div
                    key={step.stage}
                    className="flex flex-col justify-between rounded-md border border-border bg-surface p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-medium text-accent">
                          {step.stage}
                        </span>
                        <span className="rounded bg-surface-subtle px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                          {step.tag}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-snug text-ink-secondary">
                        {step.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Engineering Rigor */}
            <section className="border-t border-border pt-10">
              <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Engineering Decisions &amp; Rigor
              </h2>
              <ul className="mt-5 space-y-3.5">
                {project.engineeringRigor.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[15px] leading-relaxed text-ink-secondary"
                  >
                    <span
                      className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Results Table */}
            <section className="border-t border-border pt-10">
              <h2 className="font-serif text-2xl font-normal tracking-tight text-ink">
                {project.results.heading}
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-ink-muted">
                {project.results.methodologyNote}
              </p>

              <div className="mt-6 overflow-x-auto rounded-lg border border-border bg-surface">
                <table className="w-full min-w-[540px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-border font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
                      <th className="px-4 py-3 font-medium">Metric / Contract</th>
                      <th className="px-4 py-3 font-medium">Observed Value</th>
                      <th className="px-4 py-3 font-medium">Context</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-sm">
                    {project.results.rows.map((row) => (
                      <tr key={row.label}>
                        <td className="px-4 py-3.5 font-medium text-ink">
                          {row.label}
                        </td>
                        <td className="px-4 py-3.5 font-mono text-[13px] text-accent">
                          {row.value}
                        </td>
                        <td className="px-4 py-3.5 text-ink-secondary">
                          {row.context}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Honest Limitations */}
            <section className="border-t border-border pt-10">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                <div className="md:col-span-7">
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    Limitations &amp; Tradeoffs
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                    {project.limitations.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border-strong"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5">
                  <div className="rounded-lg border border-border bg-accent-soft/60 p-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                      Interview Discussion Prompt
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-ink">
                      {project.interviewFocus}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Tech Stack */}
            <section className="border-t border-border pt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                Stack
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-border bg-surface px-2.5 py-1 font-mono text-xs text-ink-secondary"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* Next Case Study */}
            <section className="border-t border-border pt-10">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    Next Case Study
                  </p>
                  <p className="mt-1 font-serif text-2xl text-ink">
                    {nextProject.index} · {nextProject.title}
                  </p>
                </div>
                <Link
                  href={`/work/${nextProject.slug}`}
                  className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink"
                >
                  <span>Read next</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
