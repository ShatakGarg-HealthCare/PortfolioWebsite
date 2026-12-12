/**
 * Pure utility functions for Shatak Garg's portfolio.
 * Decoupled from React UI components for deterministic unit testing and GitHub Pages reliability.
 */

/**
 * Resolves a public asset path cleanly against Vite's BASE_URL ('/', './', or '/portfolio/').
 * Prevents broken links or double slashes across localhost and GitHub Pages deployments.
 *
 * @param {string} relativePath - Path relative to public/ (e.g. 'assets/Shatak_Garg_CV.pdf')
 * @param {string} [baseUrl='/'] - Vite import.meta.env.BASE_URL
 * @returns {string}
 */
export function getAssetPath(relativePath, baseUrl = '/') {
  const cleanRelative = String(relativePath || '').replace(/^\/+/, '');
  const rawBase = baseUrl || '/';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  return `${normalizedBase}${cleanRelative}`;
}

/**
 * Filters project cards by selected category.
 *
 * @param {Array<{ category: string }>} projects
 * @param {string} activeCategory
 * @returns {Array}
 */
export function filterProjectsByCategory(projects, activeCategory) {
  if (!Array.isArray(projects)) return [];
  if (!activeCategory || activeCategory === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === activeCategory);
}

/**
 * Extracts unique project filter categories with 'All' first.
 *
 * @param {Array<{ category: string }>} projects
 * @returns {string[]}
 */
export function getProjectCategories(projects) {
  if (!Array.isArray(projects)) return ['All'];
  const unique = [];
  for (const project of projects) {
    if (project?.category && !unique.includes(project.category)) {
      unique.push(project.category);
    }
  }
  return ['All', ...unique];
}

/**
 * Validates the contact form fields without silently substituting fallback values.
 *
 * @param {{ name: string, email: string, subject: string, message: string }} values
 * @returns {{ isValid: boolean, errors: Record<string, string> }}
 */
export function validateContactForm(values) {
  const errors = {};
  const name = (values?.name || '').trim();
  const email = (values?.email || '').trim();
  const subject = (values?.subject || '').trim();
  const message = (values?.message || '').trim();

  if (!name) {
    errors.name = 'Please enter your name.';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!subject) {
    errors.subject = 'Please enter a subject.';
  } else if (subject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!message) {
    errors.message = 'Please enter your message.';
  } else if (message.length < 10) {
    errors.message = 'Please provide at least 10 characters so I can respond usefully.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Builds an RFC-compliant mailto URI with prefilled subject and structured message body.
 *
 * @param {string} recipientEmail
 * @param {{ name: string, email: string, subject: string, message: string }} values
 * @returns {string}
 */
export function buildMailtoHref(recipientEmail, values) {
  const recipient = (recipientEmail || '').trim();
  const name = (values?.name || '').trim();
  const senderEmail = (values?.email || '').trim();
  const subject = (values?.subject || '').trim();
  const message = (values?.message || '').trim();

  const bodyLines = [
    `Hello Shatak,`,
    '',
    message,
    '',
    '---',
    `From: ${name}`,
    `Reply-To: ${senderEmail}`,
  ];

  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(bodyLines.join('\n'));

  return `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;
}

/**
 * Determines which navigation section ID is active given vertical scroll offset
 * and an ordered array of `{ id, top }` section coordinates.
 *
 * @param {Array<{ id: string, top: number }>} sections
 * @param {number} scrollY
 * @param {number} [offset=140]
 * @returns {string}
 */
export function getActiveSectionId(sections, scrollY, offset = 140) {
  if (!Array.isArray(sections) || sections.length === 0) {
    return 'home';
  }
  const threshold = scrollY + offset;
  let active = sections[0].id;

  for (const section of sections) {
    if (section.top <= threshold) {
      active = section.id;
    } else {
      break;
    }
  }
  return active;
}
