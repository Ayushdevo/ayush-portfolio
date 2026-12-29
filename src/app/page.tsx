import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { PortfolioShowcase } from "@/components/PortfolioShowcase";
import { ArrowRight, ArrowUpRight, FileTextIcon } from "@/components/Icons";
import {
  CAPABILITY_GROUPS,
  EXPERIENCE_NOTE,
  RECRUITER_SNAPSHOT,
  SITE,
} from "@/data/portfolio";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-ink">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-6 pb-16 pt-16 md:px-10 md:pb-24 md:pt-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-secondary">
                <span
                  className="h-2 w-2 rounded-full bg-signal"
                  aria-hidden="true"
                />
                <span>{SITE.availability}</span>
              </div>

              <h1 className="font-serif text-[2.65rem] font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-[3.5rem] lg:text-[4.15rem]">
                Building <em className="font-serif italic text-accent">reliable</em>{" "}
                AI systems &amp; production software.
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-secondary md:text-[1.15rem]">
                {SITE.heroLead}
              </p>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-muted">
                {SITE.heroSub}
              </p>

              {/* Primary Recruiter Actions */}
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent"
                >
                  <span>View selected work</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={SITE.resumePath}
                  className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-surface-subtle"
                >
                  <FileTextIcon className="h-4 w-4" />
                  <span>Resume (PDF)</span>
                </a>
                <CopyEmailButton email={SITE.email} variant="primary" />
              </div>

              {/* Compact Profile Links */}
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-ink-secondary">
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
              className="lg:col-span-4"
            >
              <div className="rounded-lg border border-border bg-surface p-6">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    At a Glance
                  </p>
                  <p className="font-mono text-[11px] text-ink-muted">
                    {SITE.location.split("·")[0].trim()}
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
        </section>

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
                  03 / Capabilities
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  Focused on technologies I have shipped, tested, and debugged
                  in real repositories — no inflated keyword clouds.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 md:col-span-9">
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
                  04 / About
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
                  05 / Contact
                </p>
              </div>

              <div className="md:col-span-9">
                <h2 className="font-serif text-4xl font-normal tracking-tight text-ink md:text-[2.75rem]">
                  Hiring for an AI/ML or SWE role?
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
                  I respond quickly to engineering hiring managers, recruiters,
                  and founders. Send the role or team you&apos;re building and
                  I&apos;ll share the most relevant code samples and context.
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
    </div>
  );
}
