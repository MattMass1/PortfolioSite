'use client'

import { useState } from 'react'
import ThemeToggle from './ThemeToggle'

const NAV_ITEMS = [
  { href: '#work', label: 'WORK' },
  { href: '#experience', label: 'EXPERIENCE' },
  { href: '#stack', label: 'STACK' },
  { href: '#contact', label: 'CONTACT' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-t-[3px] border-[var(--ink)] border-b border-[var(--hairline)] bg-[var(--bg)]">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-[42px] h-[5px] shrink-0"
            style={{ background: 'var(--spectrum-hard)' }}
            aria-hidden="true"
          />
          <a
            href="#top"
            className="font-semibold text-sm tracking-[0.06em] uppercase text-[var(--ink)] shrink-0"
          >
            MATTHEW
          </a>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-subtle)] truncate">
            / TAMPA, FL
          </span>
        </div>

        {/* Desktop full-height nav */}
        <div className="flex items-center h-full">
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center h-full"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="h-full inline-flex items-center font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-muted)] hover:text-[var(--ink)] border-b-2 border-transparent hover:border-[var(--ink)] transition-colors px-3.5"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden h-full px-3.5 border-l border-[var(--hairline)] font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink)] hover:bg-[var(--surface-hover)] focus-visible:outline-offset-[-2px] transition-colors inline-flex items-center gap-1.5"
          >
            <span>MENU</span>
            <span className="w-3 text-center">{menuOpen ? '−' : '+'}</span>
          </button>

          <ThemeToggle />
        </div>
      </div>

      {/* Mobile hairline nav drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[var(--hairline)] bg-[var(--bg)]"
        >
          <div className="max-w-[1140px] mx-auto px-5 divide-y divide-[var(--hairline)]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-3.5 font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink)] hover:text-[var(--ink-muted)] transition-colors"
              >
                <span>{item.label}</span>
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
