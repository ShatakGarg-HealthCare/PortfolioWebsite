import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import { filterProjectsByCategory, getProjectCategories } from '../utils/portfolioUtils.js';

function ProjectVisualHeader({ projectId }) {
  if (projectId === 'patient-satisfaction-study') {
    return (
      <div
        aria-hidden="true"
        className="h-36 w-full border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-5 flex flex-col justify-between overflow-hidden"
      >
        <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-secondary)]">
          <span>PILOT SURVEY STUDY</span>
          <span>n = 50 PATIENTS</span>
        </div>
        <svg viewBox="0 0 360 64" className="w-full h-14 text-[var(--accent-primary)]" fill="none">
          <line x1="0" y1="54" x2="360" y2="54" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1" />
          <rect x="14" y="24" width="38" height="30" rx="2" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeOpacity="0.45" />
          <rect x="70" y="14" width="38" height="40" rx="2" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeOpacity="0.55" />
          <rect x="126" y="30" width="38" height="24" rx="2" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeOpacity="0.45" />
          <rect x="182" y="18" width="38" height="36" rx="2" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeOpacity="0.55" />
          <rect x="238" y="34" width="38" height="20" rx="2" fill="currentColor" fillOpacity="0.32" stroke="currentColor" strokeOpacity="0.7" />
          <rect x="294" y="12" width="38" height="42" rx="2" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeOpacity="0.5" />
        </svg>
        <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
          <span>Care · Communication · Cleanliness · Wait Time</span>
          <span className="font-mono">CQI</span>
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="h-36 w-full border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-5 flex flex-col justify-between overflow-hidden"
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-secondary)]">
        <span>CASHLESS WORKFLOW STUDY</span>
        <span>IRDAI TAT AUDIT</span>
      </div>
      <svg viewBox="0 0 360 64" className="w-full h-14 text-[var(--accent-primary)]" fill="none">
        <line x1="82" y1="32" x2="104" y2="32" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="174" y1="32" x2="196" y2="32" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 3" />
        <line x1="266" y1="32" x2="288" y2="32" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="3 3" />
        <rect x="12" y="18" width="70" height="28" rx="4" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.45" />
        <rect x="104" y="18" width="70" height="28" rx="4" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.55" />
        <rect x="196" y="18" width="70" height="28" rx="4" fill="var(--bg-elevated)" stroke="currentColor" strokeOpacity="0.55" />
        <rect x="288" y="18" width="60" height="28" rx="4" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeOpacity="0.7" />
        <text x="47" y="35" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="500" fontFamily="monospace">PRE-AUTH</text>
        <text x="139" y="35" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="500" fontFamily="monospace">ENHANCE</text>
        <text x="231" y="35" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="500" fontFamily="monospace">QUERIES</text>
        <text x="318" y="35" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="600" fontFamily="monospace">DISCH</text>
      </svg>
      <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
        <span>BIS 2.0 · TMS 2.0 · UTIITSL</span>
        <span className="font-mono">1-HR / 3-HR</span>
      </div>
    </div>
  );
}

export default function Projects({ projects }) {
  const { ref, isVisible } = useScrollReveal();
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedIds, setExpandedIds] = useState({});

  const categories = useMemo(() => getProjectCategories(projects), [projects]);
  const visibleProjects = useMemo(
    () => filterProjectsByCategory(projects, activeCategory),
    [projects, activeCategory]
  );

  const toggleProject = (id) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section
      id="projects"
      ref={ref}
      className={`section-band section-band--tinted reveal-section ${
        isVisible ? '' : 'reveal-section--pending'
      }`}
    >
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[var(--accent-primary)] mb-2">
              05. Projects &amp; Case Studies
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Healthcare Research &amp; Process Studies
            </h2>
            <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
              Documented MBA research and hospital operational workflow analyses focused on patient experience and turnaround time compliance.
            </p>
          </div>

          {categories.length > 2 && (
            <div
              role="group"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] self-start md:self-auto"
            >
              {categories.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    aria-pressed={active}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-text-on-fill)]'
                        : 'bg-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {visibleProjects.length === 0 ? (
          <div className="editorial-card p-8 text-center">
            <p className="text-base font-semibold text-[var(--text-primary)]">
              No projects match this filter yet.
            </p>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Add additional case studies in <code className="font-mono text-xs">src/data/portfolioData.js</code>.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            {visibleProjects.map((project) => {
              const isExpanded = Boolean(expandedIds[project.id]);

              return (
                <article
                  key={project.id}
                  className="editorial-card editorial-card--interactive overflow-hidden flex flex-col"
                >
                  <ProjectVisualHeader projectId={project.id} />

                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--text-secondary)]">
                      <span className="font-semibold text-[var(--accent-primary)]">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-metric">{project.timeframe}</span>
                    </div>

                    <h3 className="mt-2.5 text-xl font-bold leading-snug text-[var(--text-primary)]">
                      {project.title}
                    </h3>

                    <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                      {project.institution}
                    </p>

                    <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
                      {project.summary}
                    </p>

                    {/* Quantitative Snapshot Row */}
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 py-4 border-y border-[var(--border-hairline)]">
                      {project.keyFigures.map((fig) => (
                        <div key={fig.label}>
                          <p className="text-[11px] font-medium text-[var(--text-secondary)]">
                            {fig.label}
                          </p>
                          <p className="mt-0.5 text-xs sm:text-[13px] font-semibold text-[var(--text-primary)] tabular-metric">
                            {fig.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Tools & Skills as Clean Unboxed Text */}
                    <div className="mt-4">
                      <p className="text-[11px] font-semibold text-[var(--text-secondary)] mb-1">
                        Tools &amp; Methods
                      </p>
                      <p className="text-xs leading-relaxed text-[var(--text-tertiary)]">
                        {project.tools.join('  ·  ')}
                      </p>
                    </div>

                    {/* Expandable Detailed Breakdown */}
                    {isExpanded && (
                      <div
                        id={`project-details-${project.id}`}
                        className="mt-5 pt-5 border-t border-[var(--border-hairline)] space-y-4"
                      >
                        <div>
                          <h4 className="text-xs font-semibold text-[var(--accent-primary)] mb-1.5">
                            Objective
                          </h4>
                          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                            {project.objective}
                          </p>
                        </div>

                        <div>
                          <h4 className="text-xs font-semibold text-[var(--accent-primary)] mb-1.5">
                            Key Contributions &amp; Outcomes
                          </h4>
                          <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)] list-disc pl-4 marker:text-[var(--accent-primary)]">
                            {project.contribution.map((point, idx) => (
                              <li key={idx}>{point}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    <div className="mt-6 pt-2">
                      <button
                        type="button"
                        onClick={() => toggleProject(project.id)}
                        aria-expanded={isExpanded}
                        aria-controls={`project-details-${project.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-primary)] hover:underline cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide study details' : 'View full case study'}</span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
