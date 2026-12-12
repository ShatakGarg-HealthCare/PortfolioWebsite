import { useScrollReveal } from '../hooks/useScrollReveal.js';

export default function About({ about }) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`section-band section-band--tinted reveal-section ${
        isVisible ? '' : 'reveal-section--pending'
      }`}
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Section Heading & Editorial Context */}
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold text-[var(--accent-primary)] mb-2">
              01. About
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold leading-tight text-[var(--text-primary)]">
              {about.heading}
            </h2>
          </div>

          {/* Right Column: Concise Biography + Highlighted Professional Attributes */}
          <div className="lg:col-span-8">
            <p
              className="text-lg sm:text-[1.2rem] leading-relaxed text-[var(--text-primary)] font-medium"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              {about.lead}
            </p>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {about.attributes.map((item) => (
                <div key={item.title} className="editorial-card p-5">
                  <h3 className="text-sm font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
