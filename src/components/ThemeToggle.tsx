'use client'

import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'))
  }, [])

  const toggleTheme = () => {
    const newIsDark = !isDark
    setIsDark(newIsDark)
    
    if (newIsDark) {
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
      className="h-full px-4 border-l border-[var(--hairline)] font-mono text-[11px] uppercase tracking-[0.09em] hover:bg-[var(--ink)] hover:text-[var(--bg)] transition-colors flex items-center gap-2"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
    >
      {isDark ? (
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="6.5" cy="6.5" r="3" />
          <path d="M6.5 1v1M6.5 11v1M1 6.5h1M11 6.5h1M2.71 2.71l.7.7M9.59 9.59l.7.7M2.71 10.29l.7-.7M9.59 3.41l.7-.7" />
        </svg>
      ) : (
        <svg width="13" height="13" viewBox="0 0 13 13" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M11 7.5A5 5 0 1 1 5.5 2 3.5 3.5 0 0 0 11 7.5z" />
        </svg>
      )}
      <span>{isDark ? 'LIGHT' : 'DARK'}</span>
    </button>
  )
}