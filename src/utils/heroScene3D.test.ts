import test from 'node:test';
import assert from 'node:assert/strict';
import { computeHeroCameraFraming, getHeroSculptureLayouts } from './heroScene3D';

test('computeHeroCameraFraming detects portrait vs landscape aspect ratios', () => {
  const desktop = computeHeroCameraFraming(1440, 680);
  assert.equal(desktop.isPortrait, false);
  assert.ok(desktop.halfWidth > desktop.halfHeight);

  const mobile = computeHeroCameraFraming(390, 760);
  assert.equal(mobile.isPortrait, true);
  assert.ok(mobile.halfHeight > mobile.halfWidth);
});

test('getHeroSculptureLayouts places four distinct sculptures with ample separation', () => {
  const desktopLayouts = getHeroSculptureLayouts(1440, 680);
  assert.equal(desktopLayouts.length, 4);

  const uniqueIds = new Set(desktopLayouts.map((s) => s.id));
  assert.equal(uniqueIds.size, 4);

  // Primary monolith-gyro is enlarged (> 1.3 scale)
  const monolith = desktopLayouts.find((s) => s.id === 'monolith-gyro');
  assert.ok(monolith && monolith.scale >= 1.35);

  // Pairwise 2D separation exceeds 2.3 units on desktop so sculptures never pile up
  for (let i = 0; i < desktopLayouts.length; i += 1) {
    for (let j = i + 1; j < desktopLayouts.length; j += 1) {
      const a = desktopLayouts[i];
      const b = desktopLayouts[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      assert.ok(dist > 2.3, `Expected ${a.id} and ${b.id} to be separated, got ${dist}`);
    }
  }

  // Mobile layout keeps all four inside visible portrait frustum
  const mobileFraming = computeHeroCameraFraming(390, 760);
  const mobileLayouts = getHeroSculptureLayouts(390, 760);
  assert.equal(mobileLayouts.length, 4);
  for (const s of mobileLayouts) {
    assert.ok(Math.abs(s.x) < mobileFraming.halfWidth);
    assert.ok(Math.abs(s.y) < mobileFraming.halfHeight);
  }
});
