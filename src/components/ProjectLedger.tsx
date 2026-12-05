'use client'

import { useState } from 'react'
import { ChromaticFrame } from './ChromaticFrame'
import type { Project } from '@/data/portfolio'

interface ProjectLedgerProps {
  projects: Project[]
}

export default function ProjectLedger({ projects }: ProjectLedgerProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <div className="border-y border-[var(--hairline)] divide-y divide-[var(--hairline)]">
      {projects.map((project) => {
        const isExpanded = expandedId === project.id

        return (
          <div key={project.id}>
            <button
              type="button"
              onClick={() => setExpandedId(isExpanded ? null : project.id)}
              aria-expanded={isExpanded}
              aria-controls={`drawer-${project.id}`}
              aria-labelledby={`project-title-${project.id}`}
              className="w-full text-left py-5 px-3 sm:px-4 transition-colors duration-150 hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--ink)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <h3
                    id={`project-title-${project.id}`}
                    className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--ink)]"
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] mt-1 leading-[1.5]">
                    {project.summary}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 pt-0.5">
                  <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[var(--ink-subtle)]">
                    {project.year}
                  </span>
                  <span
                    className="font-mono text-sm text-[var(--ink)] w-4 text-right"
                    aria-hidden="true"
                  >
                    {isExpanded ? '−' : '+'}
                  </span>
                </div>
              </div>
            </button>

            <div
              id={`drawer-${project.id}`}
              className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
              }`}
            >
              <div className="overflow-hidden">
                {isExpanded && (
                  <div className="pb-6 pt-1">
                    <ChromaticFrame
                      active={true}
                      idleSpeed={0}
                      activeSpeed={0.38}
                      borderWidth="sm"
                    >
                      <div className="bg-[var(--bg)] p-5 sm:p-6">
                        {/* Poster-2 horizontal 6-band matte spectrum bar + vertical ink stop-bar */}
                        <div
                          className="flex items-center gap-1.5 mb-5"
                          aria-hidden="true"
                        >
                          <div
                            className="h-[5px] flex-1"
                            style={{ background: 'var(--spectrum-hard)' }}
                          />
                          <div className="w-[3px] h-[11px] bg-[var(--ink)]" />
                        </div>

                        <div className="space-y-4">
                          <p className="text-[14.5px] leading-[1.65] text-[var(--ink-muted)] max-w-[60ch]">
                            {project.architecture}
                          </p>

                          <ul className="space-y-2 text-[13.5px] leading-[1.55] text-[var(--ink-muted)]">
                            {project.keyDetails.map((detail, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span
                                  className="mt-[8px] h-1 w-1 shrink-0 bg-[var(--ink)]"
                                  aria-hidden="true"
                                />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-5 pt-3.5 border-t border-[var(--hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink-subtle)] leading-[1.6]">
                              {project.stack.join(' · ')}
                            </div>
                            <div className="flex items-center gap-4 shrink-0">
                              {project.links.map((link, idx) => (
                                <a
                                  key={idx}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink)] hover:underline underline-offset-4 whitespace-nowrap inline-flex items-center gap-1"
                                >
                                  <span>{link.label}</span>
                                  <span aria-hidden="true">↗</span>
                                </a>
                              ))}
                            </div>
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
