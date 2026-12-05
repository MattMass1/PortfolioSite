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
              className="w-full text-left py-5 px-4 -mx-4 transition-colors duration-150 hover:bg-[var(--surface-hover)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--ink)] rounded-none"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-[16px] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[var(--ink-muted)] mt-1">
                    {project.summary}
                  </p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-[var(--ink-subtle)]">
                    {project.year}
                  </span>
                  <span className="font-mono text-sm text-[var(--ink)] w-5 text-right">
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
                  <div className="pb-6 pt-4 px-4 -mx-4">
                    <ChromaticFrame active={true} idleSpeed={0} activeSpeed={0.35} thickness={0.018}>
                      <div className="bg-[var(--bg)] p-5 sm:p-6">
                        <div className="flex items-center gap-1.5 mb-4">
                          <div
                            className="h-[5px] flex-1"
                            style={{ background: 'var(--spectrum-hard)' }}
                          />
                          <div className="w-[3px] h-[11px] bg-[var(--ink)]" />
                        </div>
                        
                        <div className="space-y-4">
                          <div>
                            <p className="text-[15px] leading-[1.65] text-[var(--ink-muted)] max-w-[58ch]">
                              {project.architecture}
                            </p>
                          </div>
                          
                          <div>
                            <ul className="space-y-1.5 text-[13.5px] text-[var(--ink-muted)]">
                              {project.keyDetails.map((detail, idx) => (
                                <li key={idx}>{detail}</li>
                              ))}
                            </ul>
                          </div>
                          
                          <div className="mt-4 pt-3.5 border-t border-[var(--hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink-subtle)]">
                              {project.stack.join(' · ')}
                            </div>
                            <div className="flex items-center gap-3">
                              {project.links.map((link, idx) => (
                                <a
                                  key={idx}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink)] hover:underline"
                                >
                                  {link.label} ↗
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