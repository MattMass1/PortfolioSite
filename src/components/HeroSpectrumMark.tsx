export default function HeroSpectrumMark() {
  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-auto"
      role="img"
      aria-label="Architectural monolith composition with spectrum cast shadow"
    >
      <defs>
        <linearGradient id="spectrum-shadow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--spec-1)" />
          <stop offset="16.66%" stopColor="var(--spec-1)" />
          <stop offset="16.66%" stopColor="var(--spec-2)" />
          <stop offset="33.33%" stopColor="var(--spec-2)" />
          <stop offset="33.33%" stopColor="var(--spec-3)" />
          <stop offset="50%" stopColor="var(--spec-3)" />
          <stop offset="50%" stopColor="var(--spec-4)" />
          <stop offset="66.66%" stopColor="var(--spec-4)" />
          <stop offset="66.66%" stopColor="var(--spec-5)" />
          <stop offset="83.33%" stopColor="var(--spec-5)" />
          <stop offset="83.33%" stopColor="var(--spec-6)" />
          <stop offset="100%" stopColor="var(--spec-6)" />
        </linearGradient>
      </defs>
      
      {/* Monolith silhouettes */}
      <rect x="220" y="80" width="35" height="120" fill="var(--ink)" />
      <rect x="270" y="100" width="28" height="100" fill="var(--ink)" />
      
      {/* Cast shadow polygons */}
      <polygon points="220,200 270,200 340,260 290,260" fill="url(#spectrum-shadow)" opacity="0.9" />
      <polygon points="270,200 298,200 380,240 350,240" fill="var(--ink)" opacity="0.15" />
    </svg>
  )
}