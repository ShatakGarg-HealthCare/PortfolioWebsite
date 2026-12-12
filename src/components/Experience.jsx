import { useState } from 'react';
import {
  Activity,
  Building2,
  Calendar,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  FileSpreadsheet,
  FolderKanban,
  MapPin,
  Microscope,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

const DOMAIN_ICONS = {
  'opd-ipd': FolderKanban,
  emergency: Activity,
  'mrd-his': ClipboardCheck,
  'tpa-billing': FileSpreadsheet,
  'quality-nabh': ShieldCheck,
  'nursing-pharmacy': Stethoscope,
  'diagnostics-support': Microscope,
};

export default function Experience({ experience }) {
  const { ref, isVisible } = useScrollReveal();
  const [expandedDomains, setExpandedDomains] = useState(() => ({
    'opd-ipd': true,
    'tpa-billing': true,
    'quality-nabh': true,
  }));

  const toggleDomain = (domainId) => {
    setExpandedDomains((prev) => ({
      ...prev,
      [domainId]: !prev[domainId],
    }));
  };

  const setAllDomains = (domains, expanded) => {
    const next = {};
    for (const d of domains) {
      next[d.id] = expanded;
    }
    setExpandedDomains(next);
  };

  return (
    <section
      id="experience"
      ref={ref}
      className={`section-band section-band--tinted reveal-section ${
        isVisible ? '' : 'reveal-section--pending'
      }`}
    >
      <div className="editorial-container">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[var(--accent-primary)] mb-2">
            03. Professional Experience &amp; Internship
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Hospital Administration Exposure
          </h2>
          <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
            Department-level operational, quality, and revenue-cycle exposure clearly distinguishing hands-on responsibilities from reviewed support workflows.
          </p>
        </div>

        {experience.map((exp) => {
          const allExpanded = exp.domains.every((d) => Boolean(expandedDomains[d.id]));

          return (
            <div key={exp.id} className="space-y-6">
              {/* Organization Summary Header Card */}
              <div className="editorial-card p-6 sm:p-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-primary)] text-[var(--accent-text-on-fill)] text-xs font-bold tracking-wider"
                    >
                      {exp.organizationMonogram}
                    </div>
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                        {exp.role}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-[var(--accent-primary)]">
                        {exp.organization}
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                        {exp.organizationDescriptor}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col lg:items-end gap-2 text-sm text-[var(--text-secondary)] shrink-0">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] tabular-metric">
                      <Calendar className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      {exp.location}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs">
                      <Building2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                      {exp.tenureNote}
                    </span>
                  </div>
                </div>

                <p className="mt-5 pt-5 border-t border-[var(--border-hairline)] text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  {exp.overview}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-[var(--text-secondary)]">
                    Select any department rotation below to inspect detailed responsibilities, observed workflows, and key learnings.
                  </p>
                  <button
                    type="button"
                    onClick={() => setAllDomains(exp.domains, !allExpanded)}
                    className="text-xs font-semibold text-[var(--accent-primary)] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {allExpanded ? 'Collapse all rotations' : 'Expand all 7 rotations'}
                  </button>
                </div>
              </div>

              {/* Vertical Timeline of 7 Department Rotations */}
              <div className="relative pl-6 sm:pl-8 space-y-4">
                <div
                  aria-hidden="true"
                  className="absolute left-2 sm:left-3 top-3 bottom-3 w-px bg-[var(--border-strong)]"
                />

                {exp.domains.map((domain, index) => {
                  const Icon = DOMAIN_ICONS[domain.id] || FolderKanban;
                  const isOpen = Boolean(expandedDomains[domain.id]);
                  const hasResponsibilities = domain.responsibilities.length > 0;
                  const hasObserved = domain.observed.length > 0;

                  return (
                    <div key={domain.id} className="relative">
                      {/* Clean timeline node */}
                      <span
                        aria-hidden="true"
                        className="absolute -left-[1.35rem] sm:-left-[1.6rem] top-6 flex h-3 w-3 items-center justify-center rounded-full border-2 border-[var(--accent-primary)] bg-[var(--bg-canvas)]"
                      />

                      <article className="editorial-card overflow-hidden">
                        <button
                          type="button"
                          onClick={() => toggleDomain(domain.id)}
                          aria-expanded={isOpen}
                          aria-controls={`domain-panel-${domain.id}`}
                          className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 hover:bg-[var(--accent-tint)] transition-colors cursor-pointer"
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-surface)] text-[var(--accent-primary)]">
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--text-secondary)]">
                                <span className="tabular-metric font-medium text-[var(--accent-primary)]">
                                  0{index + 1}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span className="font-medium text-[var(--text-tertiary)]">
                                  {domain.involvementType}
                                </span>
                              </div>
                              <h4 className="mt-1 text-base sm:text-lg font-bold text-[var(--text-primary)]">
                                {domain.title}
                              </h4>
                              <p className="mt-1.5 text-xs sm:text-[13px] text-[var(--text-secondary)] tabular-metric">
                                {domain.metrics.join('  ·  ')}
                              </p>
                            </div>
                          </div>

                          <span className="mt-1 shrink-0 text-[var(--text-secondary)]">
                            {isOpen ? (
                              <ChevronUp className="h-5 w-5" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-5 w-5" aria-hidden="true" />
                            )}
                          </span>
                        </button>

                        {isOpen && (
                          <div
                            id={`domain-panel-${domain.id}`}
                            className="px-5 pb-6 sm:px-6 sm:pb-6 pt-1 border-t border-[var(--border-hairline)] space-y-5"
                          >
                            {hasResponsibilities && (
                              <div className="pt-4">
                                <h5 className="text-xs font-semibold text-[var(--accent-primary)] mb-2">
                                  Responsibilities Performed
                                </h5>
                                <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)] list-disc pl-4 marker:text-[var(--accent-primary)]">
                                  {domain.responsibilities.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {hasObserved && (
                              <div className="pt-4">
                                <h5 className="text-xs font-semibold text-[var(--text-tertiary)] mb-2">
                                  Activities Reviewed &amp; Observed
                                </h5>
                                <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)] list-disc pl-4 marker:text-[var(--text-secondary)]">
                                  {domain.observed.map((item, idx) => (
                                    <li key={idx}>{item}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            <div className="rounded-lg bg-[var(--bg-surface)] p-4">
                              <p className="text-xs font-semibold text-[var(--text-primary)] mb-1">
                                Key Operational Takeaway
                              </p>
                              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                                {domain.keyLearning}
                              </p>
                            </div>
                          </div>
                        )}
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
