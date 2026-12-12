import { useScrollReveal } from '../hooks/useScrollReveal.js';

/**
 * Renders personal interests only when explicitly populated and verified in portfolioData.js.
 * Prevents fabricating hobbies not present in the uploaded CV.
 */
export default function Interests({ interests }) {
  const { ref, isVisible } = useScrollReveal();

  if (!interests?.showSection || !Array.isArray(interests.items) || interests.items.length === 0) {
    return null;
  }

  return (
    <section
      id="interests"
      ref={ref}
      className={`section-band reveal-section ${
        isVisible ? '' : 'reveal-section--pending'
      }`}
    >
      <div className="editorial-container">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[var(--accent-primary)] mb-2">
            Beyond Operations
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Personal Interests
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {interests.items.map((item) => (
            <article key={item.title} className="editorial-card p-6">
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                {item.title}
              </h3>
              {item.description && (
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
