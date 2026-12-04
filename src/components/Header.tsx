import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-t-[3px] border-[var(--ink)] border-b border-[var(--hairline)] bg-[var(--bg)]/95 backdrop-blur-sm">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="w-[42px] h-[5px] rounded-none"
            style={{ background: 'var(--spectrum-hard)' }}
          />
          <a
            href="#top"
            className="font-semibold text-sm tracking-[0.06em] uppercase text-[var(--ink)]"
          >
            MATTHEW
          </a>
          <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--ink-subtle)]">
            / TAMPA, FL
          </span>
        </div>
        
        <nav className="flex items-center gap-0">
          <a
            href="#work"
            className="h-full inline-flex items-center font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-muted)] hover:text-[var(--ink)] border-b-2 border-transparent hover:border-[var(--ink)] transition-colors px-3"
          >
            WORK
          </a>
          <a
            href="#experience"
            className="h-full inline-flex items-center font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-muted)] hover:text-[var(--ink)] border-b-2 border-transparent hover:border-[var(--ink)] transition-colors px-3"
          >
            EXPERIENCE
          </a>
          <a
            href="#stack"
            className="h-full inline-flex items-center font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-muted)] hover:text-[var(--ink)] border-b-2 border-transparent hover:border-[var(--ink)] transition-colors px-3"
          >
            STACK
          </a>
          <a
            href="#contact"
            className="h-full inline-flex items-center font-mono text-[11px] uppercase tracking-[0.09em] text-[var(--ink-muted)] hover:text-[var(--ink)] border-b-2 border-transparent hover:border-[var(--ink)] transition-colors px-3"
          >
            CONTACT
          </a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}