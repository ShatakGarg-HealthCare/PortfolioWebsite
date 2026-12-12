import { useScrollReveal } from '../hooks/useScrollReveal.js';

export default function Skills({ skillGroups }) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="skills"
      ref={ref}
      className={`section-band reveal-section ${
        isVisible ? '' : 'reveal-section--pending'
      }`}
    >
      <div className="editorial-container">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[var(--accent-primary)] mb-2">
            04. Skills &amp; Expertise
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Core Healthcare Competencies
          </h2>
          <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
            Grouped strictly from documented hospital administration workflows, accreditation audits, revenue-cycle portals, and primary research tools.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group, idx) => (
            <article key={group.id} className="editorial-card p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[var(--border-hairline)]">
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">
                      {group.category}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {group.description}
                    </p>
                  </div>
                  <span className="tabular-metric text-xs font-medium text-[var(--text-secondary)] shrink-0">
                    0{idx + 1}
                  </span>
                </div>

                <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-baseline gap-2 text-sm text-[var(--text-tertiary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="text-[var(--accent-primary)] font-semibold"
                      >
                        –
                      </span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
