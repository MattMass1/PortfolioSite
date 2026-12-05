'use client'

import { useEffect, useRef, useState } from 'react'
import { PulsingBorder } from '@paper-design/shaders-react'

interface ChromaticFrameProps {
  active?: boolean
  idleSpeed?: number
  activeSpeed?: number
  thickness?: number
  children: React.ReactNode
}

export function ChromaticFrame({ 
  active = false, 
  idleSpeed = 0.05, 
  activeSpeed = 0.45,
  thickness = 0.025,
  children 
}: ChromaticFrameProps) {
  const [isDark, setIsDark] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [shouldAnimate, setShouldAnimate] = useState(false)
  const frameRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'))
    }

    const checkReducedMotion = () => {
      setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    }

    checkTheme()
    checkReducedMotion()

    const observer = new MutationObserver(checkTheme)
    observer.observe(document.documentElement, { 
      attributes: true, 
      attributeFilter: ['class'] 
    })

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    motionQuery.addEventListener('change', checkReducedMotion)

    return () => {
      observer.disconnect()
      motionQuery.removeEventListener('change', checkReducedMotion)
    }
  }, [])

  useEffect(() => {
    if (reducedMotion) {
      setShouldAnimate(false)
    } else {
      setShouldAnimate(active)
    }
  }, [active, reducedMotion])

  const colors = isDark
    ? ['#EAE6DA', '#2E8B7E', '#EAE6DA', '#C97A3D', '#6A4B7C']
    : ['#181716', '#2E8B7E', '#181716', '#A83E2B', '#C97A3D']

  const currentSpeed = reducedMotion ? 0 : (shouldAnimate ? activeSpeed : idleSpeed)

  return (
    <div ref={frameRef} className="relative">
      <div className="absolute inset-0 pointer-events-none">
        <PulsingBorder
          colors={colors}
          colorBack="#00000000"
          aspectRatio="auto"
          roundness={0}
          softness={0.05}
          thickness={thickness}
          intensity={0.05}
          bloom={0}
          spots={3}
          spotSize={0.45}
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
      <div className="relative p-[3px] bg-[var(--bg)]">
        {children}
      </div>
    </div>
  )
}