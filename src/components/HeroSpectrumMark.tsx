'use client'

import { useState, useRef } from 'react'
import { ChromaticFrame } from './ChromaticFrame'

export default function HeroSpectrumMark() {
  const [isHovering, setIsHovering] = useState(false)
  const [skewX, setSkewX] = useState(0)
  const frameRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!frameRef.current) return
    const rect = frameRef.current.getBoundingClientRect()
    const normalizedX = ((e.clientX - rect.left) / rect.width) * 2 - 1
    setSkewX(Number((normalizedX * 8).toFixed(2)))
  }

  return (
    <div
      ref={frameRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        setIsHovering(false)
        setSkewX(0)
      }}
      className="relative"
    >
      <ChromaticFrame active={isHovering} idleSpeed={0.06} activeSpeed={0.55}>
        <div className="relative bg-[var(--bg)] p-5 sm:p-6">
          {/* Quiet archival specimen header inside the print frame */}
          <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--ink-subtle)] mb-2">
            <span>FIG. 01 / SPECTRUM CAST</span>
            <span className="inline-flex items-center gap-1.5">
              <span
                className="inline-block w-1.5 h-1.5 transition-colors duration-150"
                style={{
                  backgroundColor: isHovering
                    ? 'var(--spec-1)'
                    : 'var(--hairline-strong)',
                }}
              />
              {isHovering ? 'ACTIVE' : 'STILL'}
            </span>
          </div>

          {/*
            Unified archival print SVG:
            - Cast diagonal 6-band matte spectrum shadows render BEHIND the monochrome figures
            - Shadow pivot is pinned to the ground baseline (y = 176) so cursor skew stays anchored
            - To swap in a high-contrast B&W cutout portrait later, replace the <g id="monochrome-figures"> group
          */}
          <svg
            viewBox="0 0 380 300"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="Monochrome architectural silhouettes casting a diagonal six-band matte spectrum shadow across archival paper"
          >
            <defs>
              {/* Crisp twin diagonal shadow projection clipped cleanly from the foot bases (y = 176) down-left */}
              <clipPath id="cast-spectrum-shadow">
                {/* Left figure cast shadow extending diagonally down-left */}
                <polygon points="186,176 226,176 92,284 48,284" />
                {/* Right figure cast shadow extending diagonally down-left */}
                <polygon points="248,176 286,176 164,284 122,284" />
              </clipPath>
            </defs>

            {/* Subtle registration ticks framing the print plate */}
            <g stroke="var(--hairline)" strokeWidth="1">
              <path d="M8 18V8H18" />
              <path d="M362 8H372V18" />
              <path d="M8 282V292H18" />
              <path d="M362 292H372V282" />
            </g>

            {/* Cast 6-band matte vintage spectrum shadow anchored strictly at ground baseline y = 176 */}
            <g
              style={{
                transform: `skewX(${skewX}deg)`,
                transformOrigin: '236px 176px',
                transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <g clipPath="url(#cast-spectrum-shadow)">
                {/* 6 parallel hard-edged matte pigment bands aligned to the cast angle */}
                <polygon points="120,176 162,176 42,284 0,284" fill="var(--spec-1)" />
                <polygon points="162,176 196,176 76,284 42,284" fill="var(--spec-2)" />
                <polygon points="196,176 228,176 108,284 76,284" fill="var(--spec-3)" />
                <polygon points="228,176 258,176 138,284 108,284" fill="var(--spec-4)" />
                <polygon points="258,176 286,176 166,284 138,284" fill="var(--spec-5)" />
                <polygon points="286,176 320,176 200,284 166,284" fill="var(--spec-6)" />
              </g>
            </g>

            {/* Monochrome architectural twin silhouettes rendered cleanly ON TOP of the shadow base */}
            <g id="monochrome-figures" fill="var(--ink)">
              {/* Left architectural monolith with precision horizontal visor slit */}
              <rect x="186" y="42" width="40" height="134" />
              <rect x="193" y="58" width="26" height="8" fill="var(--bg)" />
              <rect x="193" y="72" width="12" height="2" fill="var(--bg)" />

              {/* Right architectural monolith with stepped crown & aperture */}
              <rect x="248" y="60" width="38" height="116" />
              <rect x="256" y="74" width="22" height="16" fill="var(--bg)" />
              <rect x="260" y="78" width="14" height="8" fill="var(--ink)" />
            </g>

            {/* Subtle horizontal ground datum marks flanking the base */}
            <line
              x1="170"
              y1="176"
              x2="180"
              y2="176"
              stroke="var(--hairline-strong)"
              strokeWidth="1"
            />
            <line
              x1="292"
              y1="176"
              x2="302"
              y2="176"
              stroke="var(--hairline-strong)"
              strokeWidth="1"
            />
          </svg>
        </div>
      </ChromaticFrame>
    </div>
  )
}
