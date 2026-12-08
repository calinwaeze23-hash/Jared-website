import test from 'node:test';
import assert from 'node:assert/strict';
import { computeCardTilt, getScenePresetForPage } from './scenePresets';
import type { AppPage } from './router';

test('getScenePresetForPage returns distinct 3D presets for every studio page', () => {
  const pages: AppPage[] = [
    'home',
    'about',
    'services',
    'portfolio',
    'project-detail',
    'contact',
    'privacy',
  ];
  const ids = new Set(pages.map((p) => getScenePresetForPage(p).id));
  assert.equal(ids.size, pages.length);
  assert.equal(getScenePresetForPage('services').id, 'modular-pillars');
  assert.equal(getScenePresetForPage('privacy').id, 'shield-vault');
});

test('computeCardTilt clamps pointer offsets and computes opposing X/Y rotations', () => {
  assert.deepEqual(computeCardTilt(0, 0, 5), {
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
  });

  const extreme = computeCardTilt(2.5, -3.0, 4);
  assert.equal(extreme.rotateX, 4);
  assert.equal(extreme.rotateY, 4);
  assert.equal(extreme.glareX, 100);
  assert.equal(extreme.glareY, 0);
});
