import { useState } from 'react';
import { ArrowDownRight, Download, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { getAssetPath } from '../utils/portfolioUtils.js';

export default function Hero({ personal, hero }) {
  const [photoError, setPhotoError] = useState(false);
  const resumeHref = getAssetPath(personal.resumeFile, import.meta.env.BASE_URL);
  const photoHref = personal.profilePhoto
    ? getAssetPath(personal.profilePhoto, import.meta.env.BASE_URL)
    : null;
  const showPhoto = Boolean(photoHref) && !photoError;

  return (
    <section id="home" className="pt-12 pb-16 lg:pt-20 lg:pb-20">
      <div className="editorial-container">
        {/* Split Hero: Left Typographic Identity + Right Architectural Portrait Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[var(--accent-primary)] tracking-normal mb-4">
                {hero.kicker}
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[var(--text-primary)]">
                {personal.fullName}
              </h1>

              <p className="mt-3 text-lg sm:text-xl font-semibold text-[var(--text-tertiary)]">
                {personal.designation}
                <span className="mx-2 text-[var(--border-strong)]" aria-hidden="true">/</span>
                <span className="font-normal text-[var(--text-secondary)]">
                  {personal.qualificationLine}
                </span>
              </p>

              <p
                className="mt-6 text-xl sm:text-2xl font-medium leading-[1.35] text-[var(--text-primary)] max-w-2xl"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {hero.headline}
              </p>

              <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl">
                {hero.summary}
              </p>
            </div>

            {/* Actions & Verified Direct Links */}
            <div className="mt-8 pt-6 border-t border-[var(--border-hairline)]">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={resumeHref}
                  download={personal.resumeDownloadName}
                  className="btn-primary"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
                <a href="#experience" className="btn-secondary">
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{personal.location}</span>
                </span>
                <a
                  href={`mailto:${personal.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)] transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{personal.email}</span>
                </a>
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent-primary)] transition-colors"
                >
                  <Linkedin className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personal.phoneHref}
                  className="inline-flex items-center gap-1.5 tabular-metric text-[13px] hover:text-[var(--accent-primary)] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span>{personal.phone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Executive Profile Card with Circular Portrait */}
          <div className="lg:col-span-5 flex">
            <div className="relative w-full min-h-[340px] lg:h-full rounded-xl overflow-hidden border border-[var(--border-hairline)] flex flex-col justify-between portrait-dossier-bg text-white">
              <div className="flex h-full flex-col justify-between p-7 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-300">Executive Profile</p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {personal.location}
                    </p>
                  </div>
                  <span className="tabular-metric text-xs text-slate-300">
                    MBA 2026
                  </span>
                </div>

                {/* Circular Portrait Centerpiece (falls back to SG monogram if unavailable) */}
                <div className="my-6 flex flex-col items-center justify-center text-center">
                  <div className="flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border-2 border-white/30 bg-white/10 shadow-sm">
                    {showPhoto ? (
                      <img
                        src={photoHref}
                        alt={personal.profilePhotoAlt}
                        loading="eager"
                        decoding="async"
                        fetchPriority="high"
                        referrerPolicy="no-referrer"
                        onError={() => setPhotoError(true)}
                        className="h-full w-full object-cover object-[50%_28%] scale-[3.5] origin-center"
                      />
                    ) : (
                      <span
                        className="text-4xl font-semibold tracking-tight text-white"
                        style={{ fontFamily: 'var(--font-serif)' }}
                      >
                        {personal.initials}
                      </span>
                    )}
                  </div>
                  <p className="mt-4 text-base font-semibold text-white">
                    {personal.fullName}
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    {personal.qualificationLine}
                  </p>
                </div>

                {/* Target Roles Summary anchored inside frame */}
                <div className="border-t border-white/15 pt-4">
                  <p className="text-xs font-medium text-slate-300 mb-2">
                    Target Functional Roles
                  </p>
                  <p className="text-xs leading-relaxed text-slate-100">
                    {hero.targetRoles.join('  ·  ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Quantitative Evidence Strip (4-column KPI row below hero split) */}
        <div
          aria-label="Verified career metrics"
          className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[var(--border-hairline)] rounded-xl bg-[var(--bg-elevated)] overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-hairline)]"
        >
          {hero.keyMetrics.map((metric) => (
            <div key={metric.label} className="p-6 flex flex-col justify-between">
              <div className="flex items-baseline gap-2">
                <span className="tabular-metric text-2xl sm:text-3xl font-medium text-[var(--accent-primary)]">
                  {metric.value}
                </span>
                <span className="text-xs font-semibold text-[var(--text-secondary)]">
                  {metric.unit}
                </span>
              </div>
              <div className="mt-3">
                <p className="text-sm font-semibold text-[var(--text-primary)]">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {metric.context}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
