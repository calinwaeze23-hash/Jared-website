import test from 'node:test';
import assert from 'node:assert/strict';
import { formatInquiryReference, sanitizeField, validateInquiryInput } from './inquiry';

test('validateInquiryInput flags all missing required fields accurately', () => {
  const result = validateInquiryInput({
    name: '',
    email: 'invalid-email',
    service: '',
    description: 'Too short',
    consent: false,
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.service);
  assert.ok(result.errors.description);
  assert.ok(result.errors.consent);
});

test('validateInquiryInput passes and sanitizes valid inquiry submissions', () => {
  const result = validateInquiryInput({
    name: '  Maya Lin  ',
    email: 'MAYA@Example.com ',
    service: 'Website Design & Creation',
    description: 'We need a clean studio website with fast mobile navigation and an integrated inquiry workflow.',
    budget: '$4,000 – $10,000',
    timeline: '1 – 2 months',
    consent: true,
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.name, 'Maya Lin');
  assert.equal(result.sanitized.email, 'maya@example.com');
  assert.equal(result.sanitized.budget, '$4,000 – $10,000');
});

test('sanitizeField strips control characters and respects max length', () => {
  const raw = 'Hello\u0000\u0007World';
  assert.equal(sanitizeField(raw, 5), 'Hello');
});

test('formatInquiryReference formats deterministic UTC date and uppercase suffix', () => {
  const ts = Date.UTC(2026, 11, 5, 10, 0, 0);
  assert.equal(formatInquiryReference(ts, 'a9f31c99'), 'RD-261205-A9F31C');
});
