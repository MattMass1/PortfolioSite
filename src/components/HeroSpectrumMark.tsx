'use client'

import { useEffect, useRef, useState } from 'react'
import { ChromaticFrame } from './ChromaticFrame'

// Archival matte pigment bands ordered from tip of cast shadow (bottom-left) to feet
const SPECTRUM_BANDS = [
  '#2E8B7E', // Muted Teal
  '#6A4B7C', // Muted Plum
  '#A83E2B', // Burnt Rust
  '#C97A3D', // Warm Ochre
  '#D8AE3B', // Vintage Gold
  '#3A7A45', // Pine Green
]

// Draws a crisp Swiss-minimal architectural figure silhouette with feet anchored at y = 0 (extending upward to -height)
function traceBuilderFigure(
  ctx: CanvasRenderingContext2D,
  cx: number,
  variant: 'left' | 'right'
) {
  if (variant === 'left') {
    // Tall architectural figure (height 148px: y = -148 to 0)
    ctx.moveTo(cx - 11, -134)
    ctx.arcTo(cx - 11, -148, cx, -148, 11)
    ctx.arcTo(cx + 11, -148, cx + 11, -134, 11)
    ctx.lineTo(cx + 10, -121)
    ctx.lineTo(cx - 10, -121)
    ctx.closePath()

    ctx.moveTo(cx - 5, -121)
    ctx.lineTo(cx + 5, -121)
    ctx.lineTo(cx + 21, -112)
    ctx.lineTo(cx + 23, -64)
    ctx.lineTo(cx + 16, -64)
    ctx.lineTo(cx + 14, -96)
    ctx.lineTo(cx + 12, -96)
    ctx.lineTo(cx + 14, -56)
    ctx.lineTo(cx + 11, 0)
    ctx.lineTo(cx + 3, 0)
    ctx.lineTo(cx + 1.5, -52)
    ctx.lineTo(cx - 1.5, -52)
    ctx.lineTo(cx - 3, 0)
    ctx.lineTo(cx - 11, 0)
    ctx.lineTo(cx - 14, -56)
    ctx.lineTo(cx - 12, -96)
    ctx.lineTo(cx - 14, -96)
    ctx.lineTo(cx - 16, -64)
    ctx.lineTo(cx - 23, -64)
    ctx.lineTo(cx - 21, -112)
    ctx.closePath()
  } else {
    // Companion architectural figure (height 138px: y = -138 to 0)
    ctx.moveTo(cx - 10.5, -125)
    ctx.arcTo(cx - 10.5, -138, cx, -138, 10.5)
    ctx.arcTo(cx + 10.5, -138, cx + 10.5, -125, 10.5)
    ctx.lineTo(cx + 9.5, -113)
    ctx.lineTo(cx - 9.5, -113)
    ctx.closePath()

    ctx.moveTo(cx - 5, -113)
    ctx.lineTo(cx + 5, -113)
    ctx.lineTo(cx + 19, -104)
    ctx.lineTo(cx + 21, -60)
    ctx.lineTo(cx + 14.5, -60)
    ctx.lineTo(cx + 13, -89)
    ctx.lineTo(cx + 11, -89)
    ctx.lineTo(cx + 13, -52)
    ctx.lineTo(cx + 10.5, 0)
    ctx.lineTo(cx + 2.8, 0)
    ctx.lineTo(cx + 1.5, -48)
    ctx.lineTo(cx - 1.5, -48)
    ctx.lineTo(cx - 2.8, 0)
    ctx.lineTo(cx - 10.5, 0)
    ctx.lineTo(cx - 13, -52)
    ctx.lineTo(cx - 11, -89)
    ctx.lineTo(cx - 13, -89)
    ctx.lineTo(cx - 14.5, -60)
    ctx.lineTo(cx - 21, -60)
    ctx.lineTo(cx - 19, -104)
    ctx.closePath()
  }
}

export default function HeroSpectrumMark() {
  const [isHovering, setIsHovering] = useState(false)
  const [azimuth, setAzimuth] = useState(228)
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const pointerRef = useRef({
    active: false,
    targetX: 0.2,
    targetY: 0.15,
    currentX: 0.2,
    currentY: 0.15,
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const W = 440
    const H = 360
    const groundY = 204
    const leftCx = 276
    const rightCx = 336

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let isDark = document.documentElement.classList.contains('dark')
    const syncTheme = () => {
      isDark = document.documentElement.classList.contains('dark')
    }
    const observer = new MutationObserver(syncTheme)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
    window.addEventListener('theme-change', syncTheme)

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = W * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    let rafId = 0
    let lastAzimuthUpdate = 0

    const render = (now: number) => {
      const p = pointerRef.current

      if (!p.active && !reducedMotion) {
        p.targetX = 0.2 + Math.sin(now * 0.00055) * 0.26
        p.targetY = 0.15 + Math.cos(now * 0.00042) * 0.14
      }

      const ease = reducedMotion ? 1 : 0.075
      p.currentX += (p.targetX - p.currentX) * ease
      p.currentY += (p.targetY - p.currentY) * ease

      const ink = isDark ? '#F3F0E6' : '#161514'
      const paper = isDark ? '#10100F' : '#F3F1E8'
      const hairline = isDark ? '#2B2925' : '#D5D0C1'
      const subtle = isDark ? '#8D8980' : '#6E6A62'

      ctx.clearRect(0, 0, W, H)

      // Subtle architectural crop marks framing the blank print plate
      ctx.strokeStyle = hairline
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(14, 24)
      ctx.lineTo(14, 14)
      ctx.lineTo(24, 14)
      ctx.moveTo(W - 24, 14)
      ctx.lineTo(W - 14, 14)
      ctx.lineTo(W - 14, 24)
      ctx.moveTo(14, H - 24)
      ctx.lineTo(14, H - 14)
      ctx.lineTo(24, H - 14)
      ctx.moveTo(W - 24, H - 14)
      ctx.lineTo(W - 14, H - 14)
      ctx.lineTo(W - 14, H - 24)
      ctx.stroke()

      // Positive shearX projects negative-y figures DIAGONALLY DOWN-AND-LEFT across the open cream paper (Poster 1!)
      // Because x' = x + shearX * y and y < 0 (-148..0), positive shearX sweeps strongly LEFT (-dx)
      const shearX = 1.42 + p.currentX * 0.42 // ranges ~ 1.00 to 1.84 (long sweeping down-left cast)
      const shadowScaleY = 0.78 + p.currentY * 0.14 // ranges ~ 0.64 to 0.92

      if (now - lastAzimuthUpdate > 90) {
        lastAzimuthUpdate = now
        const deg = Math.round(225 + p.currentX * 22)
        setAzimuth(deg)
      }

      // 1) CAST 6-BAND MATTE SPECTRUM SHADOWS (sweeping diagonally down-left from the feet at y = groundY)
      ctx.save()
      ctx.beginPath()
      ctx.save()
      ctx.translate(0, groundY)
      ctx.transform(1, 0, shearX, -shadowScaleY, 0, 0)
      traceBuilderFigure(ctx, leftCx, 'left')
      traceBuilderFigure(ctx, rightCx, 'right')
      ctx.restore()
      ctx.clip()

      // Fill clipped shadow silhouettes with 6 matte pigment bands running along the cast length
      // (Teal & Plum at the far bottom-left head tip -> Rust & Ochre through torso -> Gold & Pine near the feet)
      const shadowReachX = 148 * shearX
      const tipX = leftCx - shadowReachX - 18
      const footMaxX = rightCx + 18
      const totalSpanX = footMaxX - tipX
      const bandWidth = totalSpanX / SPECTRUM_BANDS.length
      const slant = 52

      for (let i = 0; i < SPECTRUM_BANDS.length; i++) {
        const bx = tipX + i * bandWidth
        ctx.fillStyle = SPECTRUM_BANDS[i]
        ctx.beginPath()
        ctx.moveTo(bx - slant, groundY - 4)
        ctx.lineTo(bx + bandWidth - slant + 1.5, groundY - 4)
        ctx.lineTo(bx + bandWidth + slant + 1.5, H + 10)
        ctx.lineTo(bx + slant, H + 10)
        ctx.closePath()
        ctx.fill()
      }
      ctx.restore()

      // Subtle continuous architectural datum line beneath the figures' feet
      ctx.strokeStyle = hairline
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.moveTo(240, groundY + 0.5)
      ctx.lineTo(372, groundY + 0.5)
      ctx.stroke()

      // 2) MONOCHROME ARCHITECTURAL FIGURES STANDING ON TOP
      ctx.save()
      ctx.translate(0, groundY)
      ctx.fillStyle = ink
      ctx.beginPath()
      traceBuilderFigure(ctx, leftCx, 'left')
      traceBuilderFigure(ctx, rightCx, 'right')
      ctx.fill()

      // Crisp negative-space visor cutouts
      ctx.fillStyle = paper
      ctx.fillRect(leftCx - 7.5, -138, 15, 5.5)
      ctx.beginPath()
      ctx.moveTo(rightCx - 7, -129)
      ctx.lineTo(rightCx + 7, -129)
      ctx.lineTo(rightCx + 5.5, -121.5)
      ctx.lineTo(rightCx - 5.5, -121.5)
      ctx.closePath()
      ctx.fill()
      ctx.restore()

      // Quiet archival coordinates bottom-right
      ctx.fillStyle = subtle
      ctx.font = '500 10px ui-monospace, SFMono-Regular, monospace'
      ctx.textAlign = 'right'
      ctx.fillText('27.95°N / 82.46°W', W - 22, H - 22)

      if (!reducedMotion) {
        rafId = requestAnimationFrame(render)
      }
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('theme-change', syncTheme)
    }
  }, [])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
    pointerRef.current.active = true
    pointerRef.current.targetX = Math.max(-1, Math.min(1, nx))
    pointerRef.current.targetY = Math.max(-1, Math.min(1, ny))
  }

  return (
    <div
      ref={containerRef}
      onPointerEnter={() => {
        setIsHovering(true)
        pointerRef.current.active = true
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        setIsHovering(false)
        pointerRef.current.active = false
      }}
      className="relative"
    >
      <ChromaticFrame
        active={isHovering}
        idleSpeed={0.22}
        activeSpeed={0.85}
        bezel="lg"
      >
        <div className="relative bg-[var(--bg)] p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 pb-3 mb-1 border-b border-[var(--hairline)] font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--ink-subtle)]">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-block w-[30px] h-[4px]"
                style={{ background: 'var(--spectrum-hard)' }}
                aria-hidden="true"
              />
              <span>PLATE 01 · CAST SPECTRUM</span>
            </div>
            <div className="flex items-center gap-2 tabular-nums">
              <span>AZ {azimuth}°</span>
              <span
                className="inline-block w-1.5 h-1.5 transition-colors duration-200"
                style={{
                  backgroundColor: isHovering
                    ? 'var(--spec-1)'
                    : 'var(--hairline-strong)',
                }}
                aria-hidden="true"
              />
            </div>
          </div>

          <canvas
            ref={canvasRef}
            className="w-full h-auto block cursor-crosshair select-none"
            style={{ aspectRatio: '440 / 360' }}
            role="img"
            aria-label="Interactive archival print of twin monochrome figures casting live cursor-reactive six-band matte spectrum shadows diagonally down-left across bone-cream paper"
          />

          <div className="flex items-center justify-between pt-3 mt-1 border-t border-[var(--hairline)] font-mono text-[10px] uppercase tracking-[0.09em] text-[var(--ink-subtle)]">
            <span>MOVE CURSOR TO SHIFT LIGHT</span>
            <span className="text-[var(--ink)]">{isHovering ? 'LIVE' : 'DRIFT'}</span>
          </div>
        </div>
      </ChromaticFrame>
    </div>
  )
}
