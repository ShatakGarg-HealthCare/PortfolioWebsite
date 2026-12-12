import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle.jsx';

export default function Navbar({ fullName, navigation, activeSection, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="site-navbar sticky top-0 z-50 w-full">
      <div className="editorial-container flex h-16 items-center justify-between gap-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          className="text-base font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 transition-colors hover:text-[var(--accent-primary)]"
        >
          {fullName}
        </a>

        {/* Zone 2: Clean single-line editorial navigation */}
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-5">
          {navigation.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link ${isActive ? 'nav-link--active' : ''}`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Theme toggle + primary Resume CTA / Mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href="#resume"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent-text-on-fill)] whitespace-nowrap shrink-0 transition-colors hover:bg-[var(--accent-hover)]"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex xl:hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Mobile navigation"
          className="xl:hidden border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]"
        >
          <div className="editorial-container py-4 flex flex-col gap-1">
            {navigation.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleLinkClick}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--accent-tint)] text-[var(--accent-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-mono text-[var(--accent-primary)]">Current</span>
                  )}
                </a>
              );
            })}
            <div className="mt-3 pt-3 border-t border-[var(--border-hairline)] sm:hidden">
              <a
                href="#resume"
                onClick={handleLinkClick}
                className="btn-primary w-full justify-center"
              >
                Download CV
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
