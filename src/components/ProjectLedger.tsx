'use client'

import { useState } from 'react'
import { ChromaticFrame } from './ChromaticFrame'
import type { Project } from '@/data/portfolio'

interface ProjectLedgerProps {
  projects: Project[]
}

export default function ProjectLedger({ projects }: ProjectLedgerProps) {
  const [expandedId, setExpandedId] = useState<string | null>(projects[0]?.id ?? null)

  return (
    <div className="border-y border-[var(--hairline)] divide-y divide-[var(--hairline)]">
      {projects.map((project, index) => {
        const isExpanded = expandedId === project.id
        const rowNum = String(index + 1).padStart(2, '0')

        return (
          <div key={project.id} className="relative group">
            {/* Crisp left-edge 6-band matte spectrum indicator on hover or active */}
            <div
              className={`absolute left-0 top-0 bottom-0 w-[3px] transition-opacity duration-200 pointer-events-none ${
                isExpanded
                  ? 'opacity-100'
                  : 'opacity-0 group-hover:opacity-100'
              }`}
              style={{ background: 'var(--spectrum-vertical)' }}
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={() => setExpandedId(isExpanded ? null : project.id)}
              aria-expanded={isExpanded}
              aria-controls={`drawer-${project.id}`}
              aria-labelledby={`project-title-${project.id}`}
              className="w-full text-left py-6 pl-4 pr-3 sm:pl-5 sm:pr-4 transition-colors duration-200 hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--ink)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0 flex-1">
                  <span className="font-mono text-xs tabular-nums text-[var(--ink-subtle)] pt-1 shrink-0">
                    {rowNum}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h3
                        id={`project-title-${project.id}`}
                        className="text-[17px] sm:text-[19px] font-semibold tracking-[-0.02em] text-[var(--ink)]"
                      >
                        {project.title}
                      </h3>
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
                        {project.category}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--ink-muted)] mt-1.5 leading-[1.55] max-w-[58ch]">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0 pt-0.5">
                  <span className="hidden sm:inline font-mono text-xs tabular-nums text-[var(--ink-subtle)]">
                    {project.year}
                  </span>
                  <span
                    className={`w-8 h-8 border inline-flex items-center justify-center font-mono text-sm transition-colors duration-150 ${
                      isExpanded
                        ? 'bg-[var(--ink)] text-[var(--bg)] border-[var(--ink)]'
                        : 'border-[var(--hairline-strong)] text-[var(--ink)] group-hover:bg-[var(--ink)] group-hover:text-[var(--bg)] group-hover:border-[var(--ink)]'
                    }`}
                    aria-hidden="true"
                  >
                    {isExpanded ? '−' : '+'}
                  </span>
                </div>
              </div>
            </button>

            <div
              id={`drawer-${project.id}`}
              className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                {isExpanded && (
                  <div className="pb-7 pt-1 pl-3 pr-0 sm:pl-5">
                    <ChromaticFrame
                      active={true}
                      idleSpeed={0.2}
                      activeSpeed={0.55}
                      bezel="md"
                    >
                      <div className="bg-[var(--bg)] p-5 sm:p-7">
                        {/* Poster-2 animated horizontal 6-band matte spectrum trail + heavy vertical stop-bar */}
                        <div
                          className="flex items-center gap-2 mb-6"
                          aria-hidden="true"
                        >
                          <div
                            className="h-[6px] flex-1 animate-spectrum-wipe"
                            style={{ background: 'var(--spectrum-hard)' }}
                          />
                          <div className="w-[4px] h-[16px] bg-[var(--ink)] shrink-0" />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                          <div className="lg:col-span-7 space-y-3">
                            <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
                              ARCHITECTURE
                            </div>
                            <p className="text-[14.5px] leading-[1.68] text-[var(--ink-muted)]">
                              {project.architecture}
                            </p>
                          </div>

                          <div className="lg:col-span-5 space-y-3 lg:border-l lg:border-[var(--hairline)] lg:pl-6">
                            <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-subtle)]">
                              KEY DETAILS
                            </div>
                            <ul className="space-y-2.5 text-[13.5px] leading-[1.55] text-[var(--ink-muted)]">
                              {project.keyDetails.map((detail, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <span
                                    className="mt-[8px] h-1.5 w-1.5 shrink-0 bg-[var(--ink)]"
                                    aria-hidden="true"
                                  />
                                  <span>{detail}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[var(--hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink-subtle)] leading-[1.6]">
                            {project.stack.join(' · ')}
                          </div>
                          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                            {project.links.map((link, idx) => (
                              <a
                                key={idx}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="h-9 px-3.5 border border-[var(--hairline-strong)] hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink)] whitespace-nowrap inline-flex items-center gap-1.5"
                              >
                                <span>{link.label}</span>
                                <span aria-hidden="true">↗</span>
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </ChromaticFrame>
                  </div>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
