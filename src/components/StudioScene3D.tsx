import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { ScenePresetId } from '../utils/scenePresets';
import type { AppPage } from '../utils/router';
import { getScenePresetForPage } from '../utils/scenePresets';
import {
  createVerifiedCanvasContext,
  probeWebGLSupport,
} from '../utils/webglContext';
import { renderStudio3DFallbackFrame } from '../utils/fallback3D';

interface StudioScene3DProps {
  preset?: ScenePresetId;
  page?: AppPage;
  className?: string;
}

/**
 * Reusable architectural PBR 3D viewport for REDS DIGITALS.
 * Renders a curated multi-part Three.js sculpture tailored to each page,
 * using RoomEnvironment reflections, software-WebGL detection + afterDraw pacing,
 * prefers-reduced-motion static fallback, and full WebGL resource disposal.
 */
export const StudioScene3D: React.FC<StudioScene3DProps> = ({
  preset,
  page = 'home',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const presetMeta = getScenePresetForPage(page);
  const activePreset = preset ?? presetMeta.id;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const { available, isSoftwareGl } = probeWebGLSupport();

    const mount2D3DFallback = () => {
      const canvas = document.createElement('canvas');
      canvas.style.display = 'block';
      canvas.style.width = '100%';
      canvas.style.height = '100%';
      container.appendChild(canvas);

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        if (canvas.parentNode === container) container.removeChild(canvas);
        return () => {};
      }

      let disposed = false;
      let rafId = 0;
      let w = container.clientWidth || 320;
      let h = container.clientHeight || 320;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      let pointerX = 0;
      let pointerY = 0;
      let smoothPointerX = 0;
      let smoothPointerY = 0;

      const syncSize = () => {
        w = container.clientWidth || 320;
        h = container.clientHeight || 320;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      syncSize();

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      const onResize = () => {
        if (disposed) return;
        syncSize();
        if (prefersReducedMotion) {
          renderStudio3DFallbackFrame(
            ctx,
            w,
            h,
            0,
            activePreset,
            presetMeta.baseRotationX,
            presetMeta.baseRotationY,
            presetMeta.rotationSpeed,
            0,
            0
          );
        }
      };

      window.addEventListener('resize', onResize);
      if (!prefersReducedMotion) {
        window.addEventListener('pointermove', onPointerMove, { passive: true });
      }

      const startTime = performance.now();
      let lastTime = startTime;
      const drawLoop = () => {
        if (disposed) return;
        const now = performance.now();
        const delta = Math.min((now - lastTime) / 1000, 0.1);
        const elapsed = (now - startTime) / 1000;
        lastTime = now;

        smoothPointerX += (pointerX - smoothPointerX) * Math.min(1, delta * 3.2);
        smoothPointerY += (pointerY - smoothPointerY) * Math.min(1, delta * 3.2);

        renderStudio3DFallbackFrame(
          ctx,
          w,
          h,
          elapsed,
          activePreset,
          presetMeta.baseRotationX,
          presetMeta.baseRotationY,
          presetMeta.rotationSpeed,
          smoothPointerX,
          smoothPointerY
        );

        if (!prefersReducedMotion) {
          rafId = window.requestAnimationFrame(drawLoop);
        }
      };

      if (prefersReducedMotion) {
        renderStudio3DFallbackFrame(
          ctx,
          w,
          h,
          0,
          activePreset,
          presetMeta.baseRotationX,
          presetMeta.baseRotationY,
          presetMeta.rotationSpeed,
          0,
          0
        );
      } else {
        drawLoop();
      }

      return () => {
        disposed = true;
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pointermove', onPointerMove);
        if (canvas.parentNode === container) container.removeChild(canvas);
      };
    };

    const acquired = available ? createVerifiedCanvasContext(isSoftwareGl) : null;
    if (!acquired) {
      return mount2D3DFallback();
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: acquired.canvas,
        context: acquired.context,
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return mount2D3DFallback();
    }

    const handleContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost, false);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 0.15, 6.2);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xfff1f2, 0x17121a, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff8290, 1.9);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const disposables: Array<{ dispose: () => void }> = [envTarget];

    const crimsonMat = new THREE.MeshPhysicalMaterial({
      color: 0xe23d55,
      metalness: 0.35,
      roughness: 0.18,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
    });
    const plumMat = new THREE.MeshStandardMaterial({
      color: 0x2a2030,
      metalness: 0.86,
      roughness: 0.25,
    });
    const coralMat = new THREE.MeshStandardMaterial({
      color: 0xff8290,
      metalness: 0.65,
      roughness: 0.2,
      emissive: 0xe23d55,
      emissiveIntensity: 0.2,
    });
    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.12,
      roughness: 0.3,
    });
    disposables.push(crimsonMat, plumMat, coralMat, whiteMat);

    const rootGroup = new THREE.Group();
    const animatedParts: Array<{
      obj: THREE.Object3D;
      axis: 'x' | 'y' | 'z';
      speed: number;
      bobAmp?: number;
      bobPhase?: number;
      baseY?: number;
    }> = [];

    const createCrossMesh = (scale = 1) => {
      const shape = new THREE.Shape();
      const armHalf = 0.28 * scale;
      const armLen = 1.25 * scale;
      shape.moveTo(-armHalf, armLen);
      shape.lineTo(armHalf, armLen);
      shape.lineTo(armHalf, armHalf);
      shape.lineTo(armLen, armHalf);
      shape.lineTo(armLen, -armHalf);
      shape.lineTo(armHalf, -armHalf);
      shape.lineTo(armHalf, -armLen);
      shape.lineTo(-armHalf, -armLen);
      shape.lineTo(-armHalf, -armHalf);
      shape.lineTo(-armLen, -armHalf);
      shape.lineTo(-armLen, armHalf);
      shape.lineTo(-armHalf, armHalf);
      shape.closePath();

      const geo = new THREE.ExtrudeGeometry(shape, {
        depth: 0.3 * scale,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: 0.042 * scale,
        bevelThickness: 0.042 * scale,
      });
      geo.center();
      disposables.push(geo);
      return new THREE.Mesh(geo, crimsonMat);
    };

    if (activePreset === 'cross-monolith') {
      rootGroup.add(createCrossMesh(1));

      const outerRingGeo = new THREE.TorusGeometry(1.62, 0.06, 18, 72);
      disposables.push(outerRingGeo);
      const outerRing = new THREE.Mesh(outerRingGeo, plumMat);
      outerRing.position.z = -0.22;
      rootGroup.add(outerRing);

      const accentRingGeo = new THREE.TorusGeometry(1.38, 0.022, 12, 64);
      disposables.push(accentRingGeo);
      const accentRing = new THREE.Mesh(accentRingGeo, coralMat);
      accentRing.rotation.set(Math.PI / 5, Math.PI / 6, 0);
      rootGroup.add(accentRing);
      animatedParts.push({ obj: accentRing, axis: 'z', speed: 0.22 });

      const bracketGeo = new THREE.BoxGeometry(0.18, 0.18, 0.42);
      disposables.push(bracketGeo);
      const offsets: Array<[number, number]> = [
        [0.92, 0.92],
        [-0.92, 0.92],
        [0.92, -0.92],
        [-0.92, -0.92],
      ];
      offsets.forEach(([bx, by]) => {
        const bracket = new THREE.Mesh(bracketGeo, plumMat);
        bracket.position.set(bx, by, -0.18);
        bracket.rotation.z = Math.PI / 4;
        rootGroup.add(bracket);
      });

      const pinGeo = new THREE.BoxGeometry(0.18, 0.18, 0.46);
      disposables.push(pinGeo);
      rootGroup.add(new THREE.Mesh(pinGeo, whiteMat));
    } else if (activePreset === 'prism-crest') {
      const octGeo = new THREE.OctahedronGeometry(0.88, 0);
      disposables.push(octGeo);
      const corePrism = new THREE.Mesh(octGeo, crimsonMat);
      rootGroup.add(corePrism);
      animatedParts.push({ obj: corePrism, axis: 'y', speed: 0.45 });

      const gimbal1Geo = new THREE.TorusGeometry(1.32, 0.055, 16, 64);
      const gimbal2Geo = new THREE.TorusGeometry(1.58, 0.03, 14, 64);
      disposables.push(gimbal1Geo, gimbal2Geo);

      const gimbal1 = new THREE.Mesh(gimbal1Geo, plumMat);
      gimbal1.rotation.set(Math.PI / 3, 0.3, 0);
      rootGroup.add(gimbal1);
      animatedParts.push({ obj: gimbal1, axis: 'x', speed: 0.32 });

      const gimbal2 = new THREE.Mesh(gimbal2Geo, coralMat);
      gimbal2.rotation.set(-Math.PI / 4, Math.PI / 5, 0);
      rootGroup.add(gimbal2);
      animatedParts.push({ obj: gimbal2, axis: 'y', speed: -0.28 });

      const nodeGeo = new THREE.BoxGeometry(0.16, 0.16, 0.16);
      disposables.push(nodeGeo);
      [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((ang) => {
        const node = new THREE.Mesh(nodeGeo, whiteMat);
        node.position.set(Math.cos(ang) * 1.32, Math.sin(ang) * 1.32, 0);
        gimbal1.add(node);
      });
    } else if (activePreset === 'modular-pillars') {
      const coreGeo = new THREE.IcosahedronGeometry(0.45, 0);
      disposables.push(coreGeo);
      const core = new THREE.Mesh(coreGeo, crimsonMat);
      rootGroup.add(core);
      animatedParts.push({ obj: core, axis: 'y', speed: 0.5 });

      const pillarGeo = new THREE.BoxGeometry(0.36, 0.92, 0.36);
      const capGeo = new THREE.BoxGeometry(0.4, 0.1, 0.4);
      disposables.push(pillarGeo, capGeo);

      const orbitRing = new THREE.Group();
      for (let i = 0; i < 6; i += 1) {
        const angle = (i / 6) * Math.PI * 2;
        const unit = new THREE.Group();
        const pillar = new THREE.Mesh(pillarGeo, i % 2 === 0 ? plumMat : crimsonMat);
        const cap = new THREE.Mesh(capGeo, i % 2 === 0 ? coralMat : whiteMat);
        cap.position.y = 0.52;
        unit.add(pillar, cap);
        unit.position.set(Math.cos(angle) * 1.28, 0, Math.sin(angle) * 1.28);
        unit.lookAt(0, 0, 0);
        orbitRing.add(unit);
        animatedParts.push({
          obj: unit,
          axis: 'y',
          speed: 0,
          bobAmp: 0.18,
          bobPhase: i * (Math.PI / 3),
          baseY: 0,
        });
      }
      rootGroup.add(orbitRing);
      animatedParts.push({ obj: orbitRing, axis: 'y', speed: 0.24 });

      const baseRingGeo = new THREE.TorusGeometry(1.56, 0.025, 12, 64);
      disposables.push(baseRingGeo);
      const baseRing = new THREE.Mesh(baseRingGeo, coralMat);
      baseRing.rotation.x = Math.PI / 2;
      baseRing.position.y = -0.62;
      rootGroup.add(baseRing);
    } else if (activePreset === 'gallery-planes') {
      const frameGeo = new THREE.BoxGeometry(1.35, 1.72, 0.08);
      const innerGeo = new THREE.BoxGeometry(1.08, 1.44, 0.1);
      const accentBarGeo = new THREE.BoxGeometry(0.32, 0.08, 0.12);
      disposables.push(frameGeo, innerGeo, accentBarGeo);

      [-0.55, 0, 0.55].forEach((zOff, idx) => {
        const card = new THREE.Group();
        const frame = new THREE.Mesh(frameGeo, idx === 1 ? crimsonMat : plumMat);
        const inner = new THREE.Mesh(innerGeo, idx === 1 ? whiteMat : plumMat);
        const bar = new THREE.Mesh(accentBarGeo, coralMat);
        bar.position.set(-0.32, -0.55, 0.02);
        card.add(frame, inner, bar);
        card.position.set((idx - 1) * 0.45, (idx - 1) * 0.12, zOff * 0.7);
        card.rotation.y = (idx - 1) * 0.18;
        rootGroup.add(card);
        animatedParts.push({
          obj: card,
          axis: 'y',
          speed: 0,
          bobAmp: 0.09,
          bobPhase: idx * 1.1,
          baseY: (idx - 1) * 0.12,
        });
      });

      const railGeo = new THREE.TorusGeometry(1.65, 0.022, 12, 64);
      disposables.push(railGeo);
      const rail = new THREE.Mesh(railGeo, coralMat);
      rail.rotation.set(Math.PI / 2.4, 0.2, 0);
      rootGroup.add(rail);
      animatedParts.push({ obj: rail, axis: 'z', speed: 0.2 });
    } else if (activePreset === 'detail-focus') {
      rootGroup.add(createCrossMesh(0.75));

      const frameRingGeo = new THREE.TorusGeometry(1.28, 0.04, 14, 64);
      const outerGeo = new THREE.TorusGeometry(1.56, 0.022, 12, 64);
      disposables.push(frameRingGeo, outerGeo);
      const ring1 = new THREE.Mesh(frameRingGeo, plumMat);
      const ring2 = new THREE.Mesh(outerGeo, coralMat);
      ring2.rotation.x = Math.PI / 3;
      rootGroup.add(ring1, ring2);
      animatedParts.push({ obj: ring2, axis: 'y', speed: 0.35 });
    } else if (activePreset === 'signal-beacon') {
      const coreGeo = new THREE.OctahedronGeometry(0.44, 1);
      disposables.push(coreGeo);
      const core = new THREE.Mesh(coreGeo, crimsonMat);
      rootGroup.add(core);

      [0.86, 1.24, 1.62].forEach((radius, idx) => {
        const arcGeo = new THREE.TorusGeometry(radius, idx === 1 ? 0.045 : 0.026, 14, 64);
        disposables.push(arcGeo);
        const arc = new THREE.Mesh(arcGeo, idx === 0 ? whiteMat : idx === 1 ? plumMat : coralMat);
        arc.rotation.set(0.55 * (idx + 1), 0.4 * idx, 0);
        rootGroup.add(arc);
        animatedParts.push({
          obj: arc,
          axis: idx % 2 === 0 ? 'x' : 'y',
          speed: (idx % 2 === 0 ? 1 : -1) * (0.28 + idx * 0.08),
        });
      });
    } else {
      // shield-vault
      const shieldShape = new THREE.Shape();
      for (let i = 0; i < 6; i += 1) {
        const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
        const px = Math.cos(a) * 1.15;
        const py = Math.sin(a) * 1.28;
        if (i === 0) shieldShape.moveTo(px, py);
        else shieldShape.lineTo(px, py);
      }
      shieldShape.closePath();

      const shieldGeo = new THREE.ExtrudeGeometry(shieldShape, {
        depth: 0.22,
        bevelEnabled: true,
        bevelSegments: 2,
        bevelSize: 0.04,
        bevelThickness: 0.04,
      });
      shieldGeo.center();
      disposables.push(shieldGeo);
      const shield = new THREE.Mesh(shieldGeo, plumMat);
      rootGroup.add(shield);

      const lockCross = createCrossMesh(0.58);
      lockCross.position.z = 0.2;
      rootGroup.add(lockCross);

      const perimeterGeo = new THREE.TorusGeometry(1.52, 0.026, 12, 64);
      disposables.push(perimeterGeo);
      const perimeter = new THREE.Mesh(perimeterGeo, coralMat);
      perimeter.rotation.x = Math.PI / 4;
      rootGroup.add(perimeter);
      animatedParts.push({ obj: perimeter, axis: 'z', speed: 0.25 });
    }

    rootGroup.rotation.set(presetMeta.baseRotationX, presetMeta.baseRotationY, 0.05);
    scene.add(rootGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let pointerX = 0;
    let pointerY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handleResize = () => {
      if (disposed) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 320;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener('resize', handleResize);
    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const startTime = performance.now();
    let lastTime = startTime;

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      const elapsed = (now - startTime) / 1000;
      lastTime = now;

      const targetRotY =
        presetMeta.baseRotationY +
        Math.sin(elapsed * presetMeta.rotationSpeed) * 0.18 +
        pointerX * 0.24;
      const targetRotX =
        presetMeta.baseRotationX +
        Math.cos(elapsed * (presetMeta.rotationSpeed * 0.8)) * 0.09 +
        pointerY * 0.14;

      rootGroup.rotation.y = THREE.MathUtils.damp(rootGroup.rotation.y, targetRotY, 3.2, delta);
      rootGroup.rotation.x = THREE.MathUtils.damp(rootGroup.rotation.x, targetRotX, 3.2, delta);

      for (const part of animatedParts) {
        if (part.speed !== 0) {
          part.obj.rotation[part.axis] += delta * part.speed;
        }
        if (part.bobAmp && part.bobPhase !== undefined && part.baseY !== undefined) {
          part.obj.position.y = part.baseY + Math.sin(elapsed * 1.4 + part.bobPhase) * part.bobAmp;
        }
      }

      renderer.render(scene, camera);

      if (prefersReducedMotion) {
        return;
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else if (isSoftwareGl) {
      renderer.render(scene, camera);
      afterDraw(tick);
    } else {
      frameId = window.requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost, false);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activePreset, presetMeta.baseRotationX, presetMeta.baseRotationY, presetMeta.rotationSpeed]);

  return (
    <div
      ref={containerRef}
      data-testid={`studio-3d-${activePreset}`}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
};
