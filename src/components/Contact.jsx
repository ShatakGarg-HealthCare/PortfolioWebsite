import { useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal.js';
import { buildMailtoHref, validateContactForm } from '../utils/portfolioUtils.js';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact({ personal }) {
  const { ref, isVisible } = useScrollReveal();
  const mailtoAnchorRef = useRef(null);

  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [preparedMailto, setPreparedMailto] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (preparedMailto) {
      setPreparedMailto(null);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const result = validateContactForm(values);

    if (!result.isValid) {
      setErrors(result.errors);
      setPreparedMailto(null);
      return;
    }

    setErrors({});
    const href = buildMailtoHref(personal.email, values);
    setPreparedMailto({
      href,
      subject: values.subject.trim(),
      senderName: values.name.trim(),
    });

    // Programmatically trigger native mailto link without window.open/alert
    requestAnimationFrame(() => {
      if (mailtoAnchorRef.current) {
        mailtoAnchorRef.current.href = href;
        mailtoAnchorRef.current.click();
      }
    });
  };

  const handleReset = () => {
    setValues(INITIAL_FORM);
    setErrors({});
    setPreparedMailto(null);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`section-band section-band--tinted reveal-section ${
        isVisible ? '' : 'reveal-section--pending'
      }`}
    >
      <div className="editorial-container">
        <div className="max-w-2xl mb-10">
          <p className="text-xs font-semibold text-[var(--accent-primary)] mb-2">
            09. Contact
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Get in Touch
          </h2>
          <p className="mt-2 text-[15px] text-[var(--text-secondary)]">
            Open to discussions around Hospital Operations, Quality Management, and Patient Services Executive roles.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Verified Contact Channels */}
          <div className="lg:col-span-5 space-y-4">
            <div className="editorial-card p-6 space-y-5">
              <div>
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  Email
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${personal.email}`}
                    className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors break-all"
                  >
                    <Mail className="h-4 w-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                    <span>{personal.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={`Copy ${personal.email} to clipboard`}
                    className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)]">
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  Phone
                </p>
                <a
                  href={personal.phoneHref}
                  className="mt-1.5 inline-flex items-center gap-2 text-sm sm:text-base font-semibold tabular-metric text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                  <span>{personal.phone}</span>
                </a>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)]">
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  LinkedIn
                </p>
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] transition-colors"
                >
                  <Linkedin className="h-4 w-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                  <span>{personal.linkedinDisplay}</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)]">
                <p className="text-xs font-semibold text-[var(--text-secondary)]">
                  Location
                </p>
                <p className="mt-1.5 inline-flex items-center gap-2 text-sm sm:text-base font-medium text-[var(--text-primary)]">
                  <MapPin className="h-4 w-4 text-[var(--accent-primary)] shrink-0" aria-hidden="true" />
                  <span>{personal.location}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Honest Mailto-Backed Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Send an email inquiry"
              className="editorial-card p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="text-lg font-bold text-[var(--text-primary)]">
                  Compose an Email
                </h3>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Submitting validates your details and opens your default email app with a prefilled message to {personal.email}.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`form-field ${errors.name ? 'form-field--error' : ''}`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="name@organization.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`form-field ${errors.email ? 'form-field--error' : ''}`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={handleChange}
                  placeholder="Hospital Operations / Quality Executive Inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`form-field ${errors.subject ? 'form-field--error' : ''}`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Share role details, hospital department, or questions regarding my experience..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`form-field resize-y ${errors.message ? 'form-field--error' : ''}`}
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Hidden native anchor for mailto launch */}
              <a ref={mailtoAnchorRef} href={`mailto:${personal.email}`} className="hidden" aria-hidden="true" tabIndex={-1}>
                Launch mail client
              </a>

              {preparedMailto && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 text-sm"
                >
                  <p className="font-semibold text-[var(--text-primary)]">
                    Email draft prepared for {personal.email}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    Your email application should open with your message prefilled. If it did not open automatically, use the direct link below.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <a
                      href={preparedMailto.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Prefilled Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      Clear form
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button type="submit" className="btn-primary">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Email Client</span>
                </button>
                <span className="text-xs text-[var(--text-secondary)]">
                  Static frontend · Direct email delivery
                </span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
