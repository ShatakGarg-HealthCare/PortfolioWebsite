import { BookOpen, ExternalLink, FileText } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import { getAssetPath } from '../utils/portfolioUtils.js';

export default function Certifications({ certifications }) {
  const { ref, isVisible } = useScrollReveal();
  const hasExternal =
    Array.isArray(certifications.externalCredentials) &&
    certifications.externalCredentials.length > 0;

  return (
    <section
      id="certifications"
      ref={ref}
      className={`section-band reveal-section ${
        isVisible ? '' : 'reveal-section--pending'
      }`}
    >
      <div className="editorial-container">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[var(--accent-primary)] mb-2">
            06. Certifications &amp; Specialized Coursework
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Accredited Academic Modules &amp; Credentials
          </h2>
          <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
            Verified MBA Hospital &amp; Healthcare Management coursework from Dr. D. Y. Patil Vidyapeeth, alongside a dedicated slot for external certifications.
          </p>
        </div>

        {/* External Certifications Gallery (renders when added in portfolioData.js) */}
        {hasExternal && (
          <div className="mb-10">
            <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-4">
              Verified Certifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {certifications.externalCredentials.map((cert) => {
                const localCertHref = cert.certificateFile
                  ? getAssetPath(cert.certificateFile, import.meta.env.BASE_URL)
                  : null;
                return (
                  <article key={cert.title} className="editorial-card p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[var(--text-secondary)] tabular-metric">
                        {cert.issuer}
                        {cert.date ? ` · ${cert.date}` : ''}
                      </p>
                      <h4 className="mt-2 text-base font-bold text-[var(--text-primary)]">
                        {cert.title}
                      </h4>
                      {cert.credentialId && (
                        <p className="mt-2 text-xs font-mono text-[var(--text-secondary)]">
                          Credential ID: {cert.credentialId}
                        </p>
                      )}
                    </div>

                    <div className="mt-5 pt-4 border-t border-[var(--border-hairline)] flex flex-wrap gap-3">
                      {localCertHref && (
                        <a
                          href={localCertHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>View Certificate</span>
                        </a>
                      )}
                      {cert.credentialUrl && (
                        <a
                          href={cert.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Verify Credential</span>
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* Verified MBA Specialized Coursework Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.academicModules.map((mod) => (
            <article key={mod.title} className="editorial-card p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                  <BookOpen className="h-3.5 w-3.5 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                  <span className="tabular-metric">{mod.year}</span>
                </div>
                <h3 className="mt-2.5 text-base font-bold leading-snug text-[var(--text-primary)]">
                  {mod.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[var(--text-tertiary)]">
                  {mod.institution}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {mod.focus}
                </p>
              </div>
            </article>
          ))}

          {/* Honest, clearly editable slot when no standalone external certificates are on CV */}
          {!hasExternal && (
            <div className="editorial-card p-6 flex flex-col justify-between border-dashed">
              <div>
                <p className="text-xs font-semibold text-[var(--accent-primary)]">
                  External Credentials Slot
                </p>
                <h3 className="mt-2 text-base font-bold text-[var(--text-primary)]">
                  Additional Certifications Ready
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  No standalone external certificates were listed in the uploaded CV. Add NABH, Lean Six Sigma, or clinical quality credentials anytime in{' '}
                  <code className="font-mono text-xs text-[var(--text-primary)]">portfolioData.js</code>{' '}
                  with PDFs inside{' '}
                  <code className="font-mono text-xs text-[var(--text-primary)]">public/assets/certificates/</code>.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
