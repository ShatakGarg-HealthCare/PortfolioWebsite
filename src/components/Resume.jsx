import { Download, ExternalLink, FileText } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import { getAssetPath } from '../utils/portfolioUtils.js';

export default function Resume({ personal }) {
  const { ref, isVisible } = useScrollReveal();
  const resumeHref = getAssetPath(personal.resumeFile, import.meta.env.BASE_URL);

  return (
    <section
      id="resume"
      ref={ref}
      className={`section-band reveal-section ${
        isVisible ? '' : 'reveal-section--pending'
      }`}
    >
      <div className="editorial-container">
        <div className="editorial-card p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-[var(--accent-primary)] mb-2">
                08. Curriculum Vitae
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
                Download Full Curriculum Vitae
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] max-w-2xl">
                Access my complete, formatted 2-page PDF CV detailing my MBA in Hospital &amp; Healthcare Management, Shri Mahant Indiresh Hospital administration internship across seven departments, core healthcare operations competencies, and MBA patient satisfaction research study.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)]">
                  <FileText className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span className="font-mono">{personal.resumeDownloadName}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span>{personal.resumePages}</span>
                <span aria-hidden="true">·</span>
                <span>{personal.resumeUpdatedLabel}</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-stretch">
              <a
                href={resumeHref}
                download={personal.resumeDownloadName}
                className="btn-primary justify-center"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download My CV</span>
              </a>

              <a
                href={resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary justify-center"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Preview PDF</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
