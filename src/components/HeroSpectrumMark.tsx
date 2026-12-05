'use client'

import { useState, useRef, useEffect } from 'react'
import { ChromaticFrame } from './ChromaticFrame'

export default function HeroSpectrumMark() {
  const [isHovering, setIsHovering] = useState(false)
  const [skewX, setSkewX] = useState(0)
  const frameRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!frameRef.current || !isHovering) return
      
      const rect = frameRef.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const normalizedX = (e.clientX - centerX) / (rect.width / 2)
      setSkewX(normalizedX * 6)
    }

    if (isHovering) {
      window.addEventListener('mousemove', handleMouseMove)
      return () => window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [isHovering])

  return (
    <div
      ref={frameRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => {
        setIsHovering(false)
        setSkewX(0)
      }}
      className="relative"
    >
      <ChromaticFrame 
        active={isHovering} 
        idleSpeed={0.05} 
        activeSpeed={0.45}
        thickness={0.025}
      >
        <div className="relative bg-[var(--bg)] p-8 md:p-12 min-h-[320px] flex flex-col items-center justify-center">
          {/* Monochrome architectural twin-monolith silhouette */}
          <svg
            width="240"
            height="200"
            viewBox="0 0 240 200"
            fill="none"
            className="mb-6"
            style={{ color: 'var(--ink)' }}
          >
            {/* Left monolith */}
            <rect x="60" y="40" width="40" height="120" fill="currentColor" />
            {/* Right monolith */}
            <rect x="140" y="20" width="40" height="140" fill="currentColor" />
          </svg>

          {/* Hard-edged diagonal 6-band matte spectrum shadow */}
          <svg
            width="240"
            height="180"
            viewBox="0 0 240 180"
            fill="none"
            className="absolute bottom-0 left-1/2 -translate-x-1/2"
            style={{
              transform: `translateX(-50%) skewX(${skewX}deg)`,
              transition: 'transform 0.3s ease-out',
            }}
          >
            {/* 6-band crisp polygon shadow extending diagonally down-left */}
            <polygon points="60,0 100,0 120,180 80,180" fill="var(--spec-1)" />
            <polygon points="100,0 140,0 160,180 120,180" fill="var(--spec-2)" />
            <polygon points="140,0 180,0 200,180 160,180" fill="var(--spec-3)" />
            <polygon points="180,0 200,0 220,180 200,180" fill="var(--spec-4)" />
            <polygon points="200,0 220,0 230,180 220,180" fill="var(--spec-5)" />
            <polygon points="220,0 240,0 240,180 230,180" fill="var(--spec-6)" />
          </svg>
        </div>
      </ChromaticFrame>
    </div>
  )
}