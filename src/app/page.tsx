import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { AttentionCanvas } from "@/components/AttentionCanvas";
import { BentoJumpButton } from "@/components/BentoJumpButton";
import { InteractiveLab } from "@/components/InteractiveLab";
import { PortfolioShowcase } from "@/components/PortfolioShowcase";
import { QuickWorkbenchPill } from "@/components/QuickWorkbenchPill";
import { SectionRail } from "@/components/SectionRail";
import { ArrowRight, ArrowUpRight, FileTextIcon } from "@/components/Icons";
import Link from "next/link";
import {
  CAPABILITY_GROUPS,
  EXPERIENCE,
  EXPERIENCE_NOTE,
  RECRUITER_SNAPSHOT,
  SITE,
  TECHNICAL_SKILLS,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <Header />
      <SectionRail />

      <main className="flex-1">
        {/* Hero with tactile drafting grid + live Attention/Vector canvas */}
        <section className="paper-grid relative overflow-hidden border-b border-border">
          <AttentionCanvas />
          <div className="relative z-10 mx-auto max-w-6xl px-6 pb-16 pt-16 md:px-10 md:pb-20 md:pt-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <div className="rise-in mb-7 inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/95 px-3.5 py-1.5 text-xs font-medium text-ink-secondary shadow-[0_1px_2px_rgba(20,20,19,0.04)] backdrop-blur-sm">
                <span
                  className="h-2 w-2 rounded-full bg-signal"
                  aria-hidden="true"
                />
                <span>{SITE.availability}</span>
              </div>

              <h1 className="rise-in rise-delay-1 font-serif text-[2.65rem] font-normal leading-[1.06] tracking-[-0.025em] text-ink sm:text-[3.6rem] lg:text-[4.35rem]">
                Designing <em className="font-serif italic text-accent">reliable</em>{" "}
                LLM systems &amp; decision-ready AI.
              </h1>

              <p className="rise-in rise-delay-2 mt-7 max-w-2xl text-lg leading-relaxed text-ink-secondary md:text-[1.15rem]">
                {SITE.heroLead}
              </p>
              <p className="rise-in rise-delay-2 mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted">
                {SITE.heroSub}
              </p>

              {/* Primary Recruiter Actions */}
              <div className="rise-in rise-delay-3 mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#lab"
                  className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-all hover:-translate-y-0.5 hover:bg-accent"
                >
                  <span>Try AI eval workbench</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/brief"
                  className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface/95 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface-subtle"
                >
                  <span>1-Page Brief</span>
                </Link>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface/95 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface-subtle"
                >
                  <FileTextIcon className="h-4 w-4" />
                  <span>Generate Resume</span>
                </Link>
                <CopyEmailButton email={SITE.email} variant="primary" />
              </div>

              {/* Compact Profile Links */}
              <div className="rise-in rise-delay-3 mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-ink-secondary">
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-ink"
                >
                  GitHub (@{SITE.githubHandle})
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
                </a>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-ink"
                >
                  LinkedIn ({SITE.linkedinHandle})
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
                </a>
                <a
                  href={SITE.kaggle}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-ink"
                >
                  Kaggle
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
                </a>
              </div>
            </div>

            {/* Right-rail Recruiter Snapshot */}
            <aside
              aria-label="Candidate snapshot for recruiters"
              className="rise-in rise-delay-2 lg:col-span-4"
            >
              <div className="rounded-lg border border-border-strong bg-surface/94 p-6 shadow-[0_12px_36px_-22px_rgba(20,20,19,0.22)] backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    At a Glance
                  </p>
                  <p className="font-mono text-[11px] text-accent">
                    IITG · DSAI
                  </p>
                </div>

                <dl className="divide-y divide-border">
                  {RECRUITER_SNAPSHOT.map((item) => (
                    <div key={item.label} className="py-3.5 last:pb-0">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                        {item.label}
                      </dt>
                      <dd className="mt-1 text-[13.5px] leading-snug text-ink">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>

          {/* Asymmetric Editorial Bento Proof Matrix */}
          <div className="mt-14 grid grid-cols-1 gap-3 md:grid-cols-12">
            {/* Wide Card: 10x.ai Scale */}
            <BentoJumpButton
              tab="duckdb"
              className="group flex flex-col justify-between rounded-lg border border-border bg-surface/95 p-5 transition-all hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_12px_30px_-20px_rgba(20,20,19,0.25)] md:col-span-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  10x.ai · Scale
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </div>
              <div className="mt-4 flex items-end justify-between gap-3">
                <div>
                  <p className="font-serif text-4xl font-normal tracking-tight text-ink">
                    79M+
                  </p>
                  <p className="mt-1 text-xs text-ink-secondary">
                    Records processed · <span className="font-medium text-signal">50%+ faster prep</span>
                  </p>
                </div>
                <div className="flex items-end gap-1 pb-1" aria-hidden="true">
                  {[28, 42, 36, 56, 22, 18].map((h, i) => (
                    <span
                      key={i}
                      className={`w-1.5 rounded-t ${
                        i >= 4 ? "bg-signal" : "bg-border-strong"
                      }`}
                      style={{ height: `${Math.round(h * 0.65)}px` }}
                    />
                  ))}
                </div>
              </div>
            </BentoJumpButton>

            {/* Card: Agencel MeetIQ 7-Class Taxonomy */}
            <BentoJumpButton
              tab="eval"
              className="group flex flex-col justify-between rounded-lg border border-border bg-surface/95 p-5 transition-all hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_12px_30px_-20px_rgba(20,20,19,0.25)] md:col-span-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                  Agencel (MeetIQ) · Interactive
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </div>
              <div className="mt-4">
                <p className="font-serif text-3xl font-normal tracking-tight text-ink">
                  7-Class LLM Evals
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1">
                  {["TP", "FP", "FN", "DUP", "MAL", "UNS", "UNP"].map((code) => (
                    <span
                      key={code}
                      className={`rounded border px-1.5 py-0.5 font-mono text-[9.5px] font-semibold ${
                        code === "TP"
                          ? "border-signal/35 bg-signal/10 text-signal"
                          : code === "FP" || code === "FN" || code === "MAL"
                          ? "border-red-600/25 bg-red-50 text-red-700"
                          : "border-amber-600/25 bg-amber-50 text-amber-800"
                      }`}
                    >
                      {code}
                    </span>
                  ))}
                </div>
              </div>
            </BentoJumpButton>

            {/* Card: Upstream OSS */}
            <a
              href="#open-source"
              className="group flex flex-col justify-between rounded-lg border border-border bg-surface/95 p-5 transition-all hover:-translate-y-0.5 hover:border-border-strong hover:shadow-[0_12px_30px_-20px_rgba(20,20,19,0.25)] md:col-span-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                  OSS
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted transition-colors group-hover:text-accent" />
              </div>
              <div className="mt-4">
                <p className="font-serif text-3xl font-normal tracking-tight text-ink">
                  8
                </p>
                <p className="mt-1 font-mono text-[10px] leading-snug text-ink-muted">
                  openworker · optax · evidently
                </p>
              </div>
            </a>

            {/* High-Contrast Ink Card: Executive Brief */}
            <Link
              href="/brief"
              className="group flex flex-col justify-between rounded-lg border border-ink bg-ink p-5 text-bg transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent md:col-span-2"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-bg/70">
                  For VPs
                </span>
                <ArrowRight className="h-3.5 w-3.5 text-bg/80 transition-transform group-hover:translate-x-0.5" />
              </div>
              <div className="mt-4">
                <p className="font-serif text-xl font-normal leading-tight text-bg">
                  1-Page Brief
                </p>
                <p className="mt-1 font-mono text-[10px] text-bg/70">
                  Print / forward PDF
                </p>
              </div>
            </Link>
          </div>
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          className="scroll-mt-20 border-t border-border bg-bg py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  01 / Experience
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  Three AI &amp; ML internships — LLM product quality, 79M+-row
                  data scale, and LangChain/LangGraph agent harnesses.
                </p>
              </div>

              <div className="divide-y divide-border md:col-span-9">
                {EXPERIENCE.map((item) => (
                  <article
                    key={item.id}
                    className="py-8 first:pt-0 last:pb-0"
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-4">
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Visit ${item.company} (${item.companyDomain})`}
                          className="shrink-0 overflow-hidden rounded-xl border border-border transition-transform hover:-translate-y-0.5 hover:border-border-strong"
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={item.logo}
                            alt={`${item.company} mark`}
                            width={52}
                            height={52}
                            className="h-[52px] w-[52px] object-cover"
                          />
                        </a>
                        <div>
                          <h2 className="font-serif text-2xl font-normal tracking-tight text-ink sm:text-[1.8rem]">
                            {item.role}
                          </h2>
                          <a
                            href={item.companyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-opacity hover:opacity-80"
                          >
                            <span>{item.company}</span>
                            <span className="font-mono text-[11px] font-normal text-ink-muted">
                              ({item.companyDomain})
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </div>
                      <p className="font-mono text-xs text-ink-muted sm:pt-1">
                        {item.period}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.badges.map((badge) => (
                        <span
                          key={badge}
                          className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>

                    <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
                      {item.summary}
                    </p>

                    <ul className="mt-3.5 space-y-2 text-[14px] leading-relaxed text-ink-secondary">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Verifiable Skills Used in This Role */}
                    <div className="mt-4 flex flex-wrap items-center gap-1.5">
                      <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                        Skills used:
                      </span>
                      {item.skills.map((skill) =>
                        skill.external ? (
                          <a
                            key={skill.name}
                            href={skill.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
                          >
                            <span>{skill.name}</span>
                            <ArrowUpRight className="h-3 w-3 opacity-60" />
                          </a>
                        ) : (
                          <Link
                            key={skill.name}
                            href={skill.url}
                            className="inline-flex items-center gap-1 rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
                          >
                            <span>{skill.name}</span>
                          </Link>
                        )
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Live In-Browser AI / ML Engineering Lab */}
        <InteractiveLab />

        {/* Interactive Role-Fit Projects & Open Source Ledger */}
        <PortfolioShowcase />

        {/* Capabilities */}
        <section
          id="capabilities"
          className="scroll-mt-20 border-t border-border bg-bg py-20 md:py-24"
        >
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  04 / Capabilities
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  Focused on technologies I have shipped, tested, and debugged
                  in real repositories — no inflated keyword clouds.
                </p>
              </div>

              <div className="space-y-8 md:col-span-9">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                  {CAPABILITY_GROUPS.map((group) => (
                    <div
                      key={group.title}
                      className="rounded-lg border border-border bg-surface p-6"
                    >
                      <p className="font-mono text-[11px] text-ink-muted">
                        {group.index}
                      </p>
                      <h2 className="mt-2 font-serif text-2xl font-normal tracking-tight text-ink">
                        {group.title}
                      </h2>
                      <p className="mt-1 text-xs text-ink-muted">
                        {group.subtitle}
                      </p>
                      <ul className="mt-5 space-y-2.5 border-t border-border pt-4 text-[13.5px] leading-snug text-ink-secondary">
                        {group.items.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-border-strong"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                {/* Full Verified Skills Matrix (ATS & Recruiter Scannable) */}
                <div className="rounded-lg border border-border bg-surface p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3">
                    <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink">
                      Verified Technical Skills &amp; Toolkit
                    </h3>
                    <span className="font-mono text-[10px] text-ink-muted">
                      Grounded in repos, internships &amp; upstream OSS
                    </span>
                  </div>
                  <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {TECHNICAL_SKILLS.map((cat) => (
                      <div key={cat.id}>
                        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                          {cat.label}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {cat.skills.map((skill) =>
                            skill.external ? (
                              <a
                                key={skill.name}
                                href={skill.url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 rounded border border-border bg-bg px-2 py-0.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
                              >
                                <span>{skill.name}</span>
                                <ArrowUpRight className="h-3 w-3 opacity-55" />
                              </a>
                            ) : (
                              <Link
                                key={skill.name}
                                href={skill.url}
                                className="inline-flex items-center gap-1 rounded border border-border bg-bg px-2 py-0.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
                              >
                                <span>{skill.name}</span>
                              </Link>
                            )
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About & Education */}
        <section
          id="about"
          className="scroll-mt-20 border-t border-border bg-surface py-20 md:py-24"
        >
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  05 / About
                </p>
              </div>

              <div className="md:col-span-9">
                <div className="max-w-2xl space-y-5 text-[16px] leading-[1.7] text-ink-secondary">
                  <p className="font-serif text-[1.6rem] leading-[1.35] text-ink">
                    Most machine learning demos work once on a clean notebook. I
                    care about what happens after deployment.
                  </p>
                  <p>
                    I&apos;m Ayush Tiwari, an undergraduate studying Data Science
                    &amp; AI at IIT Guwahati. Across personal systems and
                    upstream open-source contributions, my focus is consistent:
                    pair applied ML and LLM engineering with the fundamentals
                    that keep software trustworthy — input validation, boundary
                    checks, deterministic tests, and honest reporting of what a
                    model can and cannot prove.
                  </p>
                  <p>
                    Whether I&apos;m building drift monitoring around XGBoost in{" "}
                    <span className="font-medium text-ink">SentinelML</span>,
                    hardening an ECG inference API in{" "}
                    <span className="font-medium text-ink">CardioSense AI</span>
                    , or fixing parser and path-confinement bugs in open-source
                    tooling, I aim to leave every codebase easier to reason
                    about and safer to run.
                  </p>
                </div>

                {/* Education / Timeline */}
                <div className="mt-12 border-t border-border pt-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    {EXPERIENCE_NOTE.heading}
                  </p>
                  <div className="mt-5 divide-y divide-border">
                    {EXPERIENCE_NOTE.entries.map((entry) => (
                      <div
                        key={entry.title}
                        className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                      >
                        <div className="font-mono text-xs text-ink-muted sm:col-span-3">
                          {entry.period}
                        </div>
                        <div className="sm:col-span-9">
                          <h3 className="text-[15px] font-semibold text-ink">
                            {entry.title}
                          </h3>
                          <p className="mt-0.5 text-sm text-ink-secondary">
                            {entry.org}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                            {entry.note}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-20 border-t border-border bg-bg py-20 md:py-24"
        >
          <div className="mx-auto max-w-6xl px-6 md:px-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  06 / Contact
                </p>
              </div>

              <div className="md:col-span-9">
                <h2 className="font-serif text-4xl font-normal tracking-tight text-ink md:text-[2.75rem]">
                  Hiring for an AI, LLM, or Data Consulting role?
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
                  I respond quickly to AI leaders, consulting partners, hiring
                  managers, and recruiters. Share the role or business problem
                  and I&apos;ll reply with the most relevant demos and context.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${SITE.email}?subject=Role%20Inquiry%20%E2%80%94%20Ayush%20Tiwari`}
                    className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent"
                  >
                    <span>Email me directly</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <CopyEmailButton email={SITE.email} />
                  <a
                    href={SITE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface-subtle"
                  >
                    <span>Message on LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <QuickWorkbenchPill tab="eval" label="Audit AI live" />
    </div>
  );
}
