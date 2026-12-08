import test from 'node:test';
import assert from 'node:assert/strict';
import { getPageTitle, parseRoute } from './router';

test('parseRoute resolves all studio routes and project slugs', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/about/'), { page: 'about' });
  assert.deepEqual(parseRoute('/services'), { page: 'services' });
  assert.deepEqual(parseRoute('/portfolio'), { page: 'portfolio' });
  assert.deepEqual(parseRoute('/portfolio/kestrel-identity-concept'), {
    page: 'project-detail',
    slug: 'kestrel-identity-concept',
  });
  assert.deepEqual(parseRoute('/contact?service=branding'), { page: 'contact' });
  assert.deepEqual(parseRoute('/privacy'), { page: 'privacy' });
  assert.deepEqual(parseRoute('/unknown-path'), { page: 'home' });
});

test('getPageTitle formats contextual page titles', () => {
  assert.equal(getPageTitle({ page: 'about' }), 'About — RED DIGITALS');
  assert.equal(
    getPageTitle({ page: 'project-detail', slug: 'demo' }, 'Vanguard Concept'),
    'Vanguard Concept — RED DIGITALS'
  );
});
