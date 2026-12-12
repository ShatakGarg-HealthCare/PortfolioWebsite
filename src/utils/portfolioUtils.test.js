import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getAssetPath,
  filterProjectsByCategory,
  getProjectCategories,
  validateContactForm,
  buildMailtoHref,
  getActiveSectionId,
} from './portfolioUtils.js';

test('getAssetPath resolves dev, relative, and GitHub Pages base paths cleanly', () => {
  assert.equal(getAssetPath('assets/Shatak_Garg_CV.pdf', '/'), '/assets/Shatak_Garg_CV.pdf');
  assert.equal(getAssetPath('/assets/Shatak_Garg_CV.pdf', '/portfolio/'), '/portfolio/assets/Shatak_Garg_CV.pdf');
  assert.equal(getAssetPath('assets/Shatak_Garg_CV.pdf', '/portfolio'), '/portfolio/assets/Shatak_Garg_CV.pdf');
  assert.equal(getAssetPath('assets/Shatak_Garg_CV.pdf', './'), './assets/Shatak_Garg_CV.pdf');
});

test('filterProjectsByCategory and getProjectCategories handle All and specific categories', () => {
  const sample = [
    { id: '1', category: 'Quality & Research' },
    { id: '2', category: 'TPA & Revenue Cycle' },
    { id: '3', category: 'Quality & Research' },
  ];

  assert.deepEqual(getProjectCategories(sample), ['All', 'Quality & Research', 'TPA & Revenue Cycle']);
  assert.equal(filterProjectsByCategory(sample, 'All').length, 3);
  assert.equal(filterProjectsByCategory(sample, 'Quality & Research').length, 2);
  assert.equal(filterProjectsByCategory(sample, 'TPA & Revenue Cycle').length, 1);
  assert.equal(filterProjectsByCategory(sample, 'Unknown').length, 0);
});

test('validateContactForm rejects empty or invalid inputs and accepts valid submissions', () => {
  const emptyResult = validateContactForm({ name: '', email: '', subject: '', message: '' });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.subject);
  assert.ok(emptyResult.errors.message);

  const badEmail = validateContactForm({
    name: 'Dr. Meera',
    email: 'invalid-email',
    subject: 'Interview',
    message: 'We would like to discuss a Hospital Operations Executive role.',
  });
  assert.equal(badEmail.isValid, false);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.name, undefined);

  const valid = validateContactForm({
    name: 'Dr. Meera',
    email: 'meera@hospital.org',
    subject: 'Hospital Operations Executive Role',
    message: 'Hello Shatak, we reviewed your profile and would like to connect.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('buildMailtoHref encodes subject and formatted message body safely', () => {
  const href = buildMailtoHref('shatakgarg@gmail.com', {
    name: 'Ananya Verma',
    email: 'ananya@healthcare.org',
    subject: 'Quality & Operations Discussion',
    message: 'Interested in connecting regarding a Quality Executive opening.',
  });

  assert.ok(href.startsWith('mailto:shatakgarg@gmail.com?subject='));
  assert.ok(href.includes(encodeURIComponent('Quality & Operations Discussion')));
  assert.ok(href.includes(encodeURIComponent('From: Ananya Verma')));
  assert.ok(href.includes(encodeURIComponent('Reply-To: ananya@healthcare.org')));
});

test('getActiveSectionId selects the deepest section past scroll threshold', () => {
  const sections = [
    { id: 'home', top: 0 },
    { id: 'about', top: 700 },
    { id: 'education', top: 1450 },
    { id: 'experience', top: 2200 },
  ];

  assert.equal(getActiveSectionId(sections, 0, 140), 'home');
  assert.equal(getActiveSectionId(sections, 600, 140), 'about');
  assert.equal(getActiveSectionId(sections, 1400, 140), 'education');
  assert.equal(getActiveSectionId(sections, 2500, 140), 'experience');
});
