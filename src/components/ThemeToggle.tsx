'use client'

import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setIsDark(document.documentElement.classList.contains('dark'))
  }, [])

  const toggleTheme = () => {
    const nextIsDark = !isDark
    setIsDark(nextIsDark)

    if (nextIsDark) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }

    window.dispatchEvent(new CustomEvent('theme-change'))
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="h-full px-3.5 sm:px-4 border-l border-[var(--hairline)] font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--bg)] focus-visible:outline-offset-[-2px] inline-flex items-center gap-2 shrink-0"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {mounted && isDark ? (
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <circle cx="6.5" cy="6.5" r="2.75" />
          <path d="M6.5 1v1.2M6.5 10.8V12M1 6.5h1.2M10.8 6.5H12M2.6 2.6l.85.85M9.55 9.55l.85.85M2.6 10.4l.85-.85M9.55 3.45l.85-.85" />
        </svg>
      ) : (
        <svg
          width="13"
          height="13"
          viewBox="0 0 13 13"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="M10.7 7.6A4.7 4.7 0 1 1 5.4 2.3a3.6 3.6 0 0 0 5.3 5.3z" />
        </svg>
      )}
      <span>{mounted && isDark ? 'LIGHT' : 'DARK'}</span>
    </button>
  )
}
