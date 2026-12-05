import Header from '@/components/Header'
import ProjectLedger from '@/components/ProjectLedger'
import HeroSpectrumMark from '@/components/HeroSpectrumMark'
import Reveal from '@/components/Reveal'
import { projects, experience, stack, contactLinks } from '@/data/portfolio'

const SYSTEMS_FOCUS = [
  {
    index: 'A',
    title: 'Clinical AI & Compliance',
    detail:
      'Pre-LLM PHI tokenization, Supabase RLS audit logs, and automated Stedi 270/271 healthcare billing pipelines.',
  },
  {
    index: 'B',
    title: 'Multi-Client MCP Systems',
    detail:
      'Shared Python, FastMCP, and PostgreSQL backends serving conversational iMessage tools, Next.js PWAs, and SwiftUI apps.',
  },
  {
    index: 'C',
    title: 'Local LLM & Agent Tooling',
    detail:
      'Self-hosted model inference, structured agent harnesses, and deterministic validation layers built for real workflows.',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />

      <main>
        {/* Band 00: Archival Exhibition Hero */}
        <section
          id="top"
          className="bg-[var(--bg)] pt-8 pb-16 md:pt-14 md:pb-24"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            {/* Top Poster Registration Strip */}
            <div className="flex items-center justify-between gap-4 pb-8 md:pb-12 border-b border-[var(--hairline)]">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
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
                <span className="font-mono text-xs font-medium tabular-nums tracking-[0.06em] text-[var(--ink)]">
                  23/26
                </span>
              </div>
            </div>

            {/* Main Asymmetric Poster Composition */}
            <div className="pt-10 md:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-10 items-end">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2.5 mb-5">
                  <div
                    className="h-[5px] w-20"
                    style={{ background: 'var(--spectrum-hard)' }}
                    aria-hidden="true"
                  />
                  <div
                    className="w-[3px] h-[12px] bg-[var(--ink)]"
                    aria-hidden="true"
                  />
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
                    PORTFOLIO EDITION / 26
                  </span>
                </div>

                <h1
                  className="text-[3.25rem] sm:text-[4.5rem] lg:text-[5.5rem] font-bold tracking-[-0.055em] leading-[0.9] text-[var(--ink)]"
                  style={{ textWrap: 'balance' }}
                >
                  Building
                  <br />
                  AI systems.
                </h1>

                <p className="mt-7 text-[15.5px] leading-[1.68] text-[var(--ink-muted)] max-w-[52ch]">
                  I&apos;m Matthew, a developer in Tampa, FL shipping
                  HIPAA-conscious clinical AI tooling and web infrastructure for
                  Bay Area Chest Physicians, alongside multi-client personal
                  software and local LLM workflows.
                </p>

                {/* Action Row */}
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <div className="relative inline-block group">
                    <div
                      className="absolute inset-0"
                      style={{ background: 'var(--spectrum-hard)' }}
                      aria-hidden="true"
                    />
                    <a
                      href="#work"
                      className="relative bg-[var(--ink)] text-[var(--bg)] h-12 px-6 inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.1em] group-hover:-translate-x-[5px] group-hover:-translate-y-[5px] active:translate-x-0 active:translate-y-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    >
                      <span>SELECTED WORK</span>
                      <span
                        className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </a>
                  </div>

                  <a
                    href="#contact"
                    className="h-12 px-6 inline-flex items-center gap-2.5 border border-[var(--hairline-strong)] font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink)] hover:border-[var(--ink)] hover:bg-[var(--surface-hover)] transition-colors"
                  >
                    <span>GET IN TOUCH</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroSpectrumMark />
              </div>
            </div>

            {/* Bottom Poster Micro-Index Colophon */}
            <div className="mt-14 md:mt-16 pt-6 border-t border-[var(--hairline)] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="grid grid-cols-2 gap-x-12 text-[11px] leading-[1.6] text-[var(--ink-muted)] font-mono">
                <div>
                  <div className="font-medium uppercase tracking-[0.08em] text-[var(--ink)] mb-1.5">
                    Selected Builds
                  </div>
                  <div>01 · AI Macro Tracker</div>
                  <div>02 · Bay Area Chest</div>
                  <div>03 · EcoTwin</div>
                  <div>04 · MCP Tooling</div>
                </div>
                <div>
                  <div className="font-medium uppercase tracking-[0.08em] text-[var(--ink)] mb-1.5">
                    Direct Links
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

              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
                  MATTHEW · TAMPA
                </span>
                <span className="text-3xl sm:text-4xl font-bold tracking-[-0.05em] tabular-nums text-[var(--ink)] font-mono leading-none">
                  /26
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Band 01: Selected Work */}
        <section
          id="work"
          className="bg-[var(--band-alt)] border-t border-[var(--hairline)] py-20 md:py-28"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-10 items-start">
              <div className="md:col-span-4 md:sticky md:top-24">
                <Reveal>
                  <div className="font-mono text-6xl md:text-7xl font-bold tracking-[-0.06em] leading-none tabular-nums text-[var(--ink)] mb-4">
                    01
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink)] mb-3">
                    SELECTED WORK
                  </div>
                  <div className="h-px bg-[var(--hairline-strong)] w-20 mb-5" />
                  <p className="text-[14px] text-[var(--ink-muted)] leading-[1.65] max-w-[30ch]">
                    Shipped systems across healthcare AI, nutrition tracking,
                    sustainability modeling, and MCP integrations. Select any
                    row to inspect architecture.
                  </p>
                  <div className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.09em] tabular-nums text-[var(--ink-subtle)]">
                    04 SYSTEMS INDEXED
                  </div>
                </Reveal>
              </div>

              <div className="md:col-span-8">
                <Reveal delayMs={80}>
                  <ProjectLedger projects={projects} />
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Band 02: Full-Bleed Inverted Matte-Ink Architectural Band (Experience & Focus) */}
        <section
          id="experience"
          className="bg-[var(--invert-bg)] text-[var(--invert-ink)] border-t border-[var(--invert-hairline)] py-20 md:py-28"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-10 items-start">
              <div className="md:col-span-4">
                <Reveal>
                  <div className="font-mono text-6xl md:text-7xl font-bold tracking-[-0.06em] leading-none tabular-nums text-[var(--invert-ink)] mb-4">
                    02
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--invert-ink)] mb-3">
                    EXPERIENCE
                  </div>
                  <div
                    className="h-[4px] w-20 mb-5"
                    style={{ background: 'var(--spectrum-hard)' }}
                    aria-hidden="true"
                  />
                  <p className="text-[14px] text-[var(--invert-muted)] leading-[1.65] max-w-[30ch]">
                    Production healthcare web and AI systems paired with
                    independent client software and local agent engineering.
                  </p>
                </Reveal>
              </div>

              <div className="md:col-span-8">
                <Reveal delayMs={80}>
                  <div className="border-y border-[var(--invert-hairline)] divide-y divide-[var(--invert-hairline)]">
                    {experience.map((item, idx) => (
                      <div key={idx} className="py-6">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                          <div>
                            <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--invert-ink)]">
                              {item.role}
                            </h3>
                            <p className="text-sm text-[var(--invert-muted)] mt-0.5">
                              {item.company}
                            </p>
                          </div>
                          <div className="sm:text-right shrink-0">
                            <div className="font-mono text-[11px] uppercase tracking-[0.08em] tabular-nums text-[var(--invert-ink)]">
                              {item.period}
                            </div>
                            <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--invert-subtle)]">
                              {item.location}
                            </div>
                          </div>
                        </div>
                        <p className="text-[14.5px] text-[var(--invert-muted)] leading-[1.65] max-w-[60ch]">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>

                {/* 3-Column Systems Focus Architectural Strip */}
                <Reveal delayMs={140}>
                  <div className="mt-12">
                    <div className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--invert-subtle)] mb-4">
                      OPERATING FOCUS
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 border border-[var(--invert-hairline)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--invert-hairline)]">
                      {SYSTEMS_FOCUS.map((focus) => (
                        <div
                          key={focus.index}
                          className="p-5 bg-[var(--invert-surface)]"
                        >
                          <div className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--invert-subtle)] mb-3">
                            SPEC / {focus.index}
                          </div>
                          <h4 className="text-[14.5px] font-semibold tracking-[-0.015em] text-[var(--invert-ink)] mb-2">
                            {focus.title}
                          </h4>
                          <p className="text-[13px] leading-[1.6] text-[var(--invert-muted)]">
                            {focus.detail}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Band 03: Stack Specification Matrix */}
        <section
          id="stack"
          className="bg-[var(--bg)] border-t border-[var(--hairline)] py-20 md:py-28"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-10 items-start">
              <div className="md:col-span-4">
                <Reveal>
                  <div className="font-mono text-6xl md:text-7xl font-bold tracking-[-0.06em] leading-none tabular-nums text-[var(--ink)] mb-4">
                    03
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink)] mb-3">
                    TECHNICAL STACK
                  </div>
                  <div className="h-px bg-[var(--hairline-strong)] w-20 mb-5" />
                  <p className="text-[14px] text-[var(--ink-muted)] leading-[1.65] max-w-[30ch]">
                    Core languages, application frameworks, agent protocols, and
                    data infrastructure used across production builds.
                  </p>
                </Reveal>
              </div>

              <div className="md:col-span-8">
                <Reveal delayMs={80}>
                  <div className="border-y border-[var(--hairline)] divide-y divide-[var(--hairline)]">
                    {stack.map((row, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 sm:grid-cols-12 py-4 px-3 gap-2 items-baseline hover:bg-[var(--band-alt)] transition-colors"
                      >
                        <div className="sm:col-span-4 flex items-center gap-3">
                          <span className="font-mono text-[10.5px] tabular-nums text-[var(--ink-subtle)]">
                            {String(row.items.length).padStart(2, '0')}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink)]">
                            {row.category}
                          </span>
                        </div>
                        <div className="sm:col-span-8 text-[14.5px] text-[var(--ink-muted)] leading-[1.65]">
                          {row.items.join(' · ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Band 04: Background & Contact */}
        <section
          id="contact"
          className="bg-[var(--band-alt)] border-t border-[var(--hairline)] py-20 md:py-28"
        >
          <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-y-10 md:gap-x-10 items-start">
              <div className="md:col-span-4">
                <Reveal>
                  <div className="font-mono text-6xl md:text-7xl font-bold tracking-[-0.06em] leading-none tabular-nums text-[var(--ink)] mb-4">
                    04
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink)] mb-3">
                    BACKGROUND & CONTACT
                  </div>
                  <div className="h-px bg-[var(--hairline-strong)] w-20 mb-5" />
                  <p className="text-[14px] text-[var(--ink-muted)] leading-[1.65] max-w-[30ch]">
                    Open to engineering collaborations, clinical or operational
                    AI builds, and technical roles.
                  </p>
                </Reveal>
              </div>

              <div className="md:col-span-8 space-y-12">
                <Reveal delayMs={60}>
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)] mb-3">
                      EDUCATION
                    </h3>
                    <div className="border-y border-[var(--hairline)] divide-y divide-[var(--hairline)]">
                      <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                        <span className="text-[15px] font-medium text-[var(--ink)]">
                          B.S. Business Analytics & Information Systems
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.07em] tabular-nums text-[var(--ink-subtle)]">
                          University of South Florida (2027)
                        </span>
                      </div>
                      <div className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                        <span className="text-[15px] font-medium text-[var(--ink)]">
                          Applied AI / RAG Certification
                        </span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.07em] text-[var(--ink-subtle)]">
                          DeepLearning.AI
                        </span>
                      </div>
                    </div>
                  </div>
                </Reveal>

                <Reveal delayMs={120}>
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-subtle)] mb-3">
                      DIRECT CHANNELS
                    </h3>
                    <div className="border-y border-[var(--hairline)] divide-y divide-[var(--hairline)]">
                      {contactLinks.map((link, idx) => (
                        <a
                          key={idx}
                          href={link.url}
                          target={
                            link.url.startsWith('mailto:') ? undefined : '_blank'
                          }
                          rel={
                            link.url.startsWith('mailto:')
                              ? undefined
                              : 'noopener noreferrer'
                          }
                          className="group relative py-4 px-3 sm:pl-4 sm:pr-3 flex items-center justify-between gap-3 hover:bg-[var(--surface-hover)] transition-colors"
                        >
                          <span
                            className="absolute left-0 top-0 bottom-0 w-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                            style={{ background: 'var(--spectrum-vertical)' }}
                            aria-hidden="true"
                          />
                          <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-subtle)] group-hover:text-[var(--ink)] transition-colors shrink-0">
                            {link.label}
                          </span>
                          <span className="text-[13px] sm:text-sm font-medium text-[var(--ink)] whitespace-nowrap inline-flex items-center gap-1.5">
                            <span>{link.display}</span>
                            <span
                              className="inline-block transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            >
                              ↗
                            </span>
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Poster Colophon Footer */}
      <footer className="bg-[var(--bg)] border-t border-[var(--hairline)] pt-14 pb-10">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-10 border-b border-[var(--hairline)]">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-16 h-[5px]"
                  style={{ background: 'var(--spectrum-hard)' }}
                  aria-hidden="true"
                />
                <div
                  className="w-[3px] h-[11px] bg-[var(--ink)]"
                  aria-hidden="true"
                />
              </div>
              <div className="text-4xl sm:text-6xl font-bold tracking-[-0.055em] leading-none text-[var(--ink)]">
                Matthew
              </div>
            </div>

            <div className="flex items-end gap-5">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--ink-subtle)] text-left sm:text-right leading-[1.6]">
                <div>TAMPA, FLORIDA</div>
                <div className="tabular-nums">27.9506° N / 82.4572° W</div>
              </div>
              <div className="font-mono text-3xl sm:text-4xl font-bold tracking-[-0.05em] tabular-nums leading-none text-[var(--ink)]">
                /26
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-subtle)]">
            <span>© 2026 MATTHEW · ARCHIVAL EDITION</span>
            <a
              href="#top"
              className="text-[var(--ink)] hover:underline underline-offset-4 whitespace-nowrap"
            >
              BACK TO TOP ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
