'use client'

import { useEffect, useState } from 'react'
import { PulsingBorder } from '@paper-design/shaders-react'

interface ChromaticFrameProps {
  active?: boolean
  idleSpeed?: number
  activeSpeed?: number
  borderWidth?: 'sm' | 'md'
  children: React.ReactNode
}

const LIGHT_COLORS = ['#181716', '#2E8B7E', '#181716', '#A83E2B', '#C97A3D']
const DARK_COLORS = ['#EAE6DA', '#2E8B7E', '#EAE6DA', '#C97A3D', '#6A4B7C']

export function ChromaticFrame({
  active = false,
  idleSpeed = 0.06,
  activeSpeed = 0.5,
  borderWidth = 'md',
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
  const colorBack = isDark ? '#282622' : '#D6D2C4'
  const currentSpeed = reducedMotion ? 0 : active ? activeSpeed : idleSpeed
  const paddingClass = borderWidth === 'sm' ? 'p-[2px]' : 'p-[3px]'

  return (
    <div className={`relative ${paddingClass} bg-[var(--hairline)]`}>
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
            softness={0.08}
            thickness={0.14}
            intensity={0.12}
            bloom={0}
            spots={4}
            spotSize={0.55}
            pulse={0}
            smoke={0}
            smokeSize={0}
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
      <div className="relative z-10 bg-[var(--bg)]">{children}</div>
    </div>
  )
}
