'use client'

import { useEffect, useState } from 'react'
import { PulsingBorder } from '@paper-design/shaders-react'

interface ChromaticFrameProps {
  active?: boolean
  idleSpeed?: number
  activeSpeed?: number
  bezel?: 'md' | 'lg'
  children: React.ReactNode
}

// Restrained monotone-chromatic archival print ink currents (charcoal-anchored, zero neon)
const LIGHT_COLORS = ['#161514', '#383530', '#161514', '#2E8B7E', '#8F4332']
const DARK_COLORS = ['#EAE6DA', '#5E5B53', '#23221F', '#2E8B7E', '#8F4332']

export function ChromaticFrame({
  active = false,
  idleSpeed = 0.22,
  activeSpeed = 0.85,
  bezel = 'lg',
  children,
}: ChromaticFrameProps) {
  const [isDark, setIsDark] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'))
    }

    const syncMotion = () => {
      setReducedMotion(
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      )
    }

    syncTheme()
    syncMotion()

    const observer = new MutationObserver(syncTheme)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    window.addEventListener('theme-change', syncTheme)
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    motionQuery.addEventListener('change', syncMotion)

    return () => {
      observer.disconnect()
      window.removeEventListener('theme-change', syncTheme)
      motionQuery.removeEventListener('change', syncMotion)
    }
  }, [])

  const colors = isDark ? DARK_COLORS : LIGHT_COLORS
  const colorBack = isDark ? '#10100F' : '#F3F1E8'
  const currentSpeed = reducedMotion ? 0 : active ? activeSpeed : idleSpeed
  const bezelPadding =
    bezel === 'lg' ? 'p-[8px] sm:p-[10px]' : 'p-[5px] sm:p-[6px]'

  return (
    <div
      className={`relative ${bezelPadding} bg-[var(--bg)] border border-[var(--hairline)]`}
    >
      {mounted && (
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <PulsingBorder
            colors={colors}
            colorBack={colorBack}
            aspectRatio="auto"
            roundness={0}
            softness={0.34}
            thickness={bezel === 'lg' ? 0.058 : 0.05}
            intensity={0.32}
            bloom={0}
            spots={4}
            spotSize={0.55}
            pulse={0.1}
            smoke={0.14}
            smokeSize={0.3}
            scale={1}
            marginLeft={0}
            marginRight={0}
            marginTop={0}
            marginBottom={0}
            speed={currentSpeed}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              pointerEvents: 'none',
            }}
          />
        </div>
      )}
      <div className="relative z-10 bg-[var(--bg)] border border-[var(--hairline)]">
        {children}
      </div>
    </div>
  )
}
