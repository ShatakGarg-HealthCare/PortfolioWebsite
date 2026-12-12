import { GraduationCap, MapPin } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal.js';

export default function Education({ education }) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="education"
      ref={ref}
      className={`section-band reveal-section ${
        isVisible ? '' : 'reveal-section--pending'
      }`}
    >
      <div className="editorial-container">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[var(--accent-primary)] mb-2">
            02. Education
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Academic Foundation
          </h2>
          <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
            Combining postgraduate specialization in hospital &amp; healthcare administration with undergraduate life sciences.
          </p>
        </div>

        <div className="space-y-6">
          {education.map((edu) => (
            <article key={edu.id} className="editorial-card p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-[var(--border-hairline)]">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
                    <GraduationCap className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span className="tabular-metric">{edu.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {edu.location}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)]">
                    {edu.degree}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-[var(--text-tertiary)]">
                    {edu.institution}
                  </p>
                </div>

                <div className="shrink-0 md:text-right">
                  <p className="text-xs font-medium text-[var(--text-secondary)]">
                    Academic Standing
                  </p>
                  <p className="mt-0.5 tabular-metric text-2xl font-semibold text-[var(--accent-primary)]">
                    {edu.scoreValue} <span className="text-xs font-sans font-semibold text-[var(--text-secondary)]">{edu.scoreLabel}</span>
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6">
                  <h4 className="text-xs font-semibold text-[var(--text-secondary)] mb-2.5">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2 text-sm leading-relaxed text-[var(--text-secondary)] list-disc pl-4 marker:text-[var(--accent-primary)]">
                    {edu.highlights.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-6">
                  <h4 className="text-xs font-semibold text-[var(--text-secondary)] mb-2.5">
                    Relevant Coursework
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-tertiary)]">
                    {edu.coursework.join('  ·  ')}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
