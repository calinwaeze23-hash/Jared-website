import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isSoftwareRendererName,
  probeWebGLSupport,
  resetWebGLProbeCache,
} from './webglContext';

test('isSoftwareRendererName identifies software and disabled GPUs accurately', () => {
  assert.equal(isSoftwareRendererName('Google SwiftShader'), true);
  assert.equal(isSoftwareRendererName('llvmpipe (LLVM 15.0.7, 256 bits)'), true);
  assert.equal(isSoftwareRendererName('Disabled'), true);
  assert.equal(isSoftwareRendererName(''), true);
  assert.equal(isSoftwareRendererName('ANGLE (Apple, Apple M2 Pro, OpenGL 4.1)'), false);
  assert.equal(isSoftwareRendererName('NVIDIA GeForce RTX 4070'), false);
});

test('probeWebGLSupport safely returns unavailable when DOM/WebGL is absent', () => {
  resetWebGLProbeCache();
  const support = probeWebGLSupport();
  assert.equal(support.available, false);
  assert.equal(support.isSoftwareGl, true);
});
