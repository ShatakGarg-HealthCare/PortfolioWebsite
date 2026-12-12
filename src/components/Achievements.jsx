import { useScrollReveal } from '../hooks/useScrollReveal.js';

export default function Achievements({ achievements }) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="achievements"
      ref={ref}
      className={`section-band section-band--tinted reveal-section ${
        isVisible ? '' : 'reveal-section--pending'
      }`}
    >
      <div className="editorial-container">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[var(--accent-primary)] mb-2">
            07. Achievements &amp; Verified Milestones
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Documented Academic &amp; Operational Highlights
          </h2>
          <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
            Every figure below reflects verified academic standing, tertiary hospital exposure, and primary research directly documented in my CV.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((item) => (
            <article key={item.id} className="editorial-card p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <p className="tabular-metric text-2xl sm:text-3xl font-medium text-[var(--accent-primary)]">
                  {item.metric}
                </p>
                <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                  {item.context}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
