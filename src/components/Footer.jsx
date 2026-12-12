import { ArrowUp, Linkedin, Mail } from 'lucide-react';

export default function Footer({ personal, navigation }) {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-12">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[var(--border-hairline)]">
          <div>
            <p className="text-base font-bold text-[var(--text-primary)]">
              {personal.fullName}
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {personal.designation} · {personal.qualificationLine}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${personal.email}`}
              aria-label={`Email ${personal.fullName}`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${personal.fullName} on LinkedIn`}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors cursor-pointer"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[var(--text-secondary)]">
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="hover:text-[var(--text-primary)] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="tabular-metric shrink-0">
            © {currentYear} {personal.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
