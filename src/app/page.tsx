import Header from '@/components/Header'
import ProjectLedger from '@/components/ProjectLedger'
import HeroSpectrumMark from '@/components/HeroSpectrumMark'
import { projects, experience, stack, contactLinks } from '@/data/portfolio'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />

      <main>
        {/* Band 00: Hero */}
        <section id="top" className="bg-[var(--bg)] pt-10 pb-16 md:pt-20 md:pb-24">
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            {/* Top Utility Strip */}
            <div className="flex items-center justify-between gap-4 pb-10 md:pb-14">
              <div className="font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-subtle)]">
                AI & SYSTEMS BUILDER · TAMPA, FL
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <svg
                  width="34"
                  height="20"
                  viewBox="0 0 34 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  aria-hidden="true"
                >
                  <ellipse cx="17" cy="10" rx="14" ry="8" />
                  <ellipse cx="17" cy="10" rx="6.5" ry="8" />
                  <line x1="3" y1="10" x2="31" y2="10" />
                  <path d="M6.5 5.5Q17 8 27.5 5.5" />
                  <path d="M6.5 14.5Q17 12 27.5 14.5" />
                </svg>
                <span className="font-mono text-xs font-medium tabular-nums tracking-[0.04em] text-[var(--ink)]">
                  23/26
                </span>
              </div>
            </div>

            {/* Main Asymmetric Hero Composition */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-10 items-end">
              <div className="md:col-span-7">
                <h1
                  className="text-4xl sm:text-5xl md:text-[3.5rem] font-bold tracking-[-0.04em] leading-[0.98] text-[var(--ink)]"
                  style={{ textWrap: 'balance' }}
                >
                  Building AI systems
                  <br />
                  & practical software.
                </h1>

                <p className="mt-6 text-[15px] leading-[1.65] text-[var(--ink-muted)] max-w-[54ch]">
                  I&apos;m Matthew, a developer in Tampa, FL building HIPAA-conscious
                  clinical AI tooling and web infrastructure for Bay Area Chest
                  Physicians, alongside multi-client personal apps and local LLM
                  workflows.
                </p>

                {/* Action Row */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <div className="relative inline-block">
                    <div
                      className="absolute inset-0"
                      style={{ background: 'var(--spectrum-hard)' }}
                      aria-hidden="true"
                    />
                    <a
                      href="#work"
                      className="relative bg-[var(--ink)] text-[var(--bg)] h-11 px-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.09em] hover:-translate-x-[4px] hover:-translate-y-[4px] active:translate-x-0 active:translate-y-0 transition-transform duration-150 ease-out"
                    >
                      <span>SELECTED WORK</span>
                      <span aria-hidden="true">→</span>
                    </a>
                  </div>

                  <a
                    href="#contact"
                    className="h-11 px-5 inline-flex items-center gap-2 border border-[var(--hairline-strong)] font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink)] hover:border-[var(--ink)] transition-colors"
                  >
                    <span>GET IN TOUCH</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>

              <div className="md:col-span-5">
                <HeroSpectrumMark />
              </div>
            </div>

            {/* Bottom Hero Colophon Strip */}
            <div className="mt-14 pt-5 border-t border-[var(--hairline)] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="grid grid-cols-2 gap-x-10 text-[11px] leading-[1.55] text-[var(--ink-muted)] font-mono">
                <div>
                  <div className="font-medium uppercase tracking-[0.06em] text-[var(--ink)] mb-1">
                    Selected Builds
                  </div>
                  <div>AI Macro Tracker</div>
                  <div>Bay Area Chest</div>
                  <div>EcoTwin</div>
                  <div>MCP Tooling</div>
                </div>
                <div>
                  <div className="font-medium uppercase tracking-[0.06em] text-[var(--ink)] mb-1">
                    Links
                  </div>
                  <div className="flex flex-col items-start">
                    <a
                      href="https://github.com/MattMass1"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--ink)] hover:underline underline-offset-4"
                    >
                      GitHub ↗
                    </a>
                    <a
                      href="https://www.linkedin.com/in/matthew-masson/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--ink)] hover:underline underline-offset-4"
                    >
                      LinkedIn ↗
                    </a>
                    <a
                      href="mailto:massmatt371@gmail.com"
                      className="hover:text-[var(--ink)] hover:underline underline-offset-4"
                    >
                      Email ↗
                    </a>
                  </div>
                </div>
              </div>

              <div className="text-2xl font-bold tracking-[-0.04em] tabular-nums text-[var(--ink)] font-mono">
                /26
              </div>
            </div>
          </div>
        </section>

        {/* Band 01: Selected Work */}
        <section
          id="work"
          className="bg-[var(--band-alt)] border-t border-[var(--hairline)] py-14 md:py-20"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-10 items-start">
              <div className="md:col-span-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-subtle)] mb-2">
                  01 / SELECTED WORK
                </div>
                <div className="h-px bg-[var(--hairline)] w-16 mb-4" />
                <p className="text-[13.5px] text-[var(--ink-muted)] leading-[1.6] max-w-[32ch]">
                  Production systems across healthcare, nutrition tracking,
                  sustainability, and agentic tooling. Click any row to inspect
                  architecture.
                </p>
              </div>

              <div className="md:col-span-8">
                <ProjectLedger projects={projects} />
              </div>
            </div>
          </div>
        </section>

        {/* Band 02: Experience */}
        <section
          id="experience"
          className="bg-[var(--bg)] border-t border-[var(--hairline)] py-14 md:py-20"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-10 items-start">
              <div className="md:col-span-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-subtle)] mb-2">
                  02 / EXPERIENCE
                </div>
                <div className="h-px bg-[var(--hairline)] w-16 mb-4" />
              </div>

              <div className="md:col-span-8">
                <div className="border-y border-[var(--hairline)] divide-y divide-[var(--hairline)]">
                  {experience.map((item, idx) => (
                    <div key={idx} className="py-5">
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2.5">
                        <div>
                          <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                            {item.role}
                          </h3>
                          <p className="text-sm text-[var(--ink-muted)]">
                            {item.company}
                          </p>
                        </div>
                        <div className="sm:text-right shrink-0">
                          <div className="font-mono text-[11px] uppercase tracking-[0.08em] tabular-nums text-[var(--ink-subtle)]">
                            {item.period}
                          </div>
                          <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
                            {item.location}
                          </div>
                        </div>
                      </div>
                      <p className="text-[14px] text-[var(--ink-muted)] leading-[1.6] max-w-[60ch]">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 03: Stack */}
        <section
          id="stack"
          className="bg-[var(--band-alt)] border-t border-[var(--hairline)] py-14 md:py-20"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-10 items-start">
              <div className="md:col-span-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-subtle)] mb-2">
                  03 / STACK
                </div>
                <div className="h-px bg-[var(--hairline)] w-16 mb-4" />
              </div>

              <div className="md:col-span-8">
                <div className="border-y border-[var(--hairline)] divide-y divide-[var(--hairline)]">
                  {stack.map((row, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-1 sm:grid-cols-12 py-3.5 gap-1.5 sm:gap-2"
                    >
                      <div className="sm:col-span-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-subtle)] pt-0.5">
                        {row.category}
                      </div>
                      <div className="sm:col-span-8 text-sm text-[var(--ink)] leading-[1.6]">
                        {row.items.join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 04: Background & Contact */}
        <section
          id="contact"
          className="bg-[var(--bg)] border-t border-[var(--hairline)] py-14 md:py-20"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-6 md:gap-x-10 items-start">
              <div className="md:col-span-4">
                <div className="font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-subtle)] mb-2">
                  04 / BACKGROUND & CONTACT
                </div>
                <div className="h-px bg-[var(--hairline)] w-16 mb-4" />
              </div>

              <div className="md:col-span-8 space-y-10">
                {/* Education */}
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-subtle)] mb-3">
                    EDUCATION
                  </h3>
                  <div className="border-y border-[var(--hairline)] divide-y divide-[var(--hairline)]">
                    <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className="text-sm font-medium text-[var(--ink)]">
                        B.S. Business Analytics & Information Systems
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] tabular-nums text-[var(--ink-subtle)]">
                        University of South Florida (2027)
                      </span>
                    </div>
                    <div className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className="text-sm font-medium text-[var(--ink)]">
                        Applied AI / RAG Certification
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
                        DeepLearning.AI
                      </span>
                    </div>
                  </div>
                </div>

                {/* Contact Links */}
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-subtle)] mb-3">
                    CONTACT
                  </h3>
                  <div className="border-y border-[var(--hairline)] divide-y divide-[var(--hairline)]">
                    {contactLinks.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                        rel={
                          link.url.startsWith('mailto:')
                            ? undefined
                            : 'noopener noreferrer'
                        }
                        className="py-3.5 px-3 flex items-center justify-between gap-4 hover:bg-[var(--band-alt)] transition-colors"
                      >
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
                          {link.label}
                        </span>
                        <span className="text-sm text-[var(--ink)] whitespace-nowrap inline-flex items-center gap-1">
                          <span>{link.display}</span>
                          <span aria-hidden="true">↗</span>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[var(--band-alt)] border-t border-[var(--hairline)] py-8">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
          <div className="flex items-center gap-3">
            <div
              className="w-[36px] h-[4px]"
              style={{ background: 'var(--spectrum-hard)' }}
              aria-hidden="true"
            />
            <span>© 2026 MATTHEW · TAMPA, FL</span>
          </div>

          <a
            href="#top"
            className="hover:text-[var(--ink)] transition-colors whitespace-nowrap"
          >
            BACK TO TOP ↑
          </a>
        </div>
      </footer>
    </div>
  )
}
