import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  computeHeroCameraFraming,
  getHeroSculptureLayouts,
  type HeroSculptureId,
  type HeroSculptureLayout,
} from '../utils/heroScene3D';
import {
  createVerifiedCanvasContext,
  probeWebGLSupport,
} from '../utils/webglContext';
import { renderHero3DFallbackFrame } from '../utils/fallback3D';

interface HeroCanvas3DProps {
  className?: string;
}

// Pre-allocated scratch math objects (zero per-frame GC allocations)
const _scratchPos = new THREE.Vector3();
const _scratchScale = new THREE.Vector3();
const _scratchEuler = new THREE.Euler();
const _scratchQuat = new THREE.Quaternion();
const _scratchMat4 = new THREE.Matrix4();

interface SubSpinPart {
  obj: THREE.Object3D;
  axis: 'x' | 'y' | 'z';
  speed: number;
  bobAmp?: number;
  bobPhase?: number;
  baseY?: number;
}

interface ShardDescriptor {
  baseX: number;
  baseY: number;
  baseZ: number;
  orbitRadius: number;
  orbitSpeed: number;
  phase: number;
  scale: number;
  rotSpeedX: number;
  rotSpeedY: number;
}

/**
 * Full-Hero Multi-Sculpture 3D WebGL Stage for REDS DIGITALS.
 * Renders four distinct multi-part procedural sculptures (an enlarged
 * Monumental Gyro-Cross, Kinetic Dual-Gimbal Prism Engine, Helical Stepped
 * Pillars, and Architectural Diamond Beacon) plus a 28-shard instanced
 * parallax constellation, responding to pointer drift and tap kinetic surges.
 */
export const HeroCanvas3D: React.FC<HeroCanvas3DProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const fovDeg = 40;
    const cameraZ = 9.4;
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
      let w = container.clientWidth || 1280;
      let h = container.clientHeight || 680;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);
      let layouts = getHeroSculptureLayouts(w, h, fovDeg, cameraZ);
      let pointerX = 0;
      let pointerY = 0;
      let smoothPointerX = 0;
      let smoothPointerY = 0;
      let kineticSurge = 0;

      const syncSize = () => {
        w = container.clientWidth || 1280;
        h = container.clientHeight || 680;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        layouts = getHeroSculptureLayouts(w, h, fovDeg, cameraZ);
      };
      syncSize();

      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };
      const onPointerDown = () => {
        kineticSurge = Math.min(2.2, kineticSurge + 1.35);
      };
      const onResize = () => {
        if (disposed) return;
        syncSize();
        if (prefersReducedMotion) {
          renderHero3DFallbackFrame(ctx, w, h, 0, layouts, 0, 0, 0);
        }
      };

      window.addEventListener('resize', onResize);
      if (!prefersReducedMotion) {
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('pointerdown', onPointerDown, { passive: true });
      }

      const startTime = performance.now();
      let lastTime = startTime;
      const drawLoop = () => {
        if (disposed) return;
        const now = performance.now();
        const delta = Math.min((now - lastTime) / 1000, 0.1);
        const elapsed = (now - startTime) / 1000;
        lastTime = now;

        smoothPointerX += (pointerX - smoothPointerX) * Math.min(1, delta * 3.6);
        smoothPointerY += (pointerY - smoothPointerY) * Math.min(1, delta * 3.6);
        kineticSurge += (0 - kineticSurge) * Math.min(1, delta * 3.2);

        renderHero3DFallbackFrame(
          ctx,
          w,
          h,
          elapsed,
          layouts,
          smoothPointerX,
          smoothPointerY,
          kineticSurge
        );

        if (!prefersReducedMotion) {
          rafId = window.requestAnimationFrame(drawLoop);
        }
      };

      if (prefersReducedMotion) {
        renderHero3DFallbackFrame(ctx, w, h, 0, layouts, 0, 0, 0);
      } else {
        drawLoop();
      }

      return () => {
        disposed = true;
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerdown', onPointerDown);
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
    const width = container.clientWidth || 1280;
    const height = container.clientHeight || 680;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(fovDeg, width / height, 0.1, 80);
    camera.position.set(0, 0, cameraZ);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xfff1f2, 0x17121a, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.95);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff6b7f, 1.75);
    rimLight.position.set(-6, -3, -4);
    scene.add(rimLight);

    const crimsonFill = new THREE.DirectionalLight(0xe23d55, 1.35);
    crimsonFill.position.set(2, -5, 4);
    scene.add(crimsonFill);

    const disposables: Array<{ dispose: () => void }> = [envTarget];

    const crimsonMat = new THREE.MeshPhysicalMaterial({
      color: 0xd11f3c,
      metalness: 0.34,
      roughness: 0.18,
      emissive: 0x2c050c,
      emissiveIntensity: 0.35,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });
    const plumMat = new THREE.MeshStandardMaterial({
      color: 0x2b2032,
      metalness: 0.86,
      roughness: 0.26,
    });
    const coralMat = new THREE.MeshStandardMaterial({
      color: 0xf46678,
      metalness: 0.58,
      roughness: 0.22,
      emissive: 0xc81d38,
      emissiveIntensity: 0.2,
    });
    const whiteMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.14,
      roughness: 0.28,
    });
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.68,
      roughness: 0.22,
      emissive: 0xe23d55,
      emissiveIntensity: 0.18,
    });
    disposables.push(crimsonMat, plumMat, coralMat, whiteMat, shardMat);

    const createCrossMesh = (scale = 1) => {
      const shape = new THREE.Shape();
      const armHalf = 0.24 * scale;
      const armLen = 1.08 * scale;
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
        depth: 0.28 * scale,
        bevelEnabled: true,
        bevelSegments: 3,
        steps: 1,
        bevelSize: 0.04 * scale,
        bevelThickness: 0.04 * scale,
      });
      geo.center();
      disposables.push(geo);
      return new THREE.Mesh(geo, crimsonMat);
    };

    const subSpinParts: SubSpinPart[] = [];
    const sculptureGroups = new Map<HeroSculptureId, THREE.Group>();

    // 1. Enlarged Monumental Gyro-Cross Monolith (10+ precision components)
    const monolithGroup = new THREE.Group();
    const heroCross = createCrossMesh(1.0);
    monolithGroup.add(heroCross);

    const hubGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.42, 20);
    hubGeo.rotateX(Math.PI / 2);
    const pinGeo = new THREE.BoxGeometry(0.16, 0.16, 0.5);
    disposables.push(hubGeo, pinGeo);
    monolithGroup.add(new THREE.Mesh(hubGeo, whiteMat));
    monolithGroup.add(new THREE.Mesh(pinGeo, plumMat));

    const innerGlowRingGeo = new THREE.TorusGeometry(1.24, 0.026, 12, 64);
    const midGyroGeo = new THREE.TorusGeometry(1.52, 0.062, 18, 72);
    const outerArcGeo = new THREE.TorusGeometry(1.86, 0.032, 14, 72);
    disposables.push(innerGlowRingGeo, midGyroGeo, outerArcGeo);

    const innerGlowRing = new THREE.Mesh(innerGlowRingGeo, coralMat);
    innerGlowRing.rotation.set(Math.PI / 5, Math.PI / 6, 0);
    monolithGroup.add(innerGlowRing);
    subSpinParts.push({ obj: innerGlowRing, axis: 'z', speed: 0.42 });

    const midGyro = new THREE.Mesh(midGyroGeo, plumMat);
    midGyro.rotation.set(0.24, -0.35, 0);
    const lugGeo = new THREE.BoxGeometry(0.1, 0.18, 0.14);
    disposables.push(lugGeo);
    for (let i = 0; i < 8; i += 1) {
      const angle = (i / 8) * Math.PI * 2;
      const lug = new THREE.Mesh(lugGeo, i % 2 === 0 ? whiteMat : coralMat);
      lug.position.set(Math.cos(angle) * 1.52, Math.sin(angle) * 1.52, 0);
      lug.rotation.z = angle + Math.PI / 2;
      midGyro.add(lug);
    }
    monolithGroup.add(midGyro);
    subSpinParts.push({ obj: midGyro, axis: 'y', speed: -0.26 });

    const outerArc = new THREE.Mesh(outerArcGeo, coralMat);
    outerArc.rotation.set(-Math.PI / 3.2, 0.45, 0);
    monolithGroup.add(outerArc);
    subSpinParts.push({ obj: outerArc, axis: 'x', speed: 0.34 });

    const bracketGeo = new THREE.BoxGeometry(0.18, 0.18, 0.36);
    disposables.push(bracketGeo);
    const bracketCoords: Array<[number, number]> = [
      [0.98, 0.98],
      [-0.98, 0.98],
      [0.98, -0.98],
      [-0.98, -0.98],
    ];
    bracketCoords.forEach(([bx, by], idx) => {
      const bracket = new THREE.Mesh(bracketGeo, plumMat);
      bracket.position.set(bx, by, -0.24);
      bracket.rotation.z = Math.PI / 4;
      monolithGroup.add(bracket);
      subSpinParts.push({
        obj: bracket,
        axis: 'z',
        speed: 0,
        bobAmp: 0.08,
        bobPhase: idx * 1.2,
        baseY: by,
      });
    });

    scene.add(monolithGroup);
    sculptureGroups.set('monolith-gyro', monolithGroup);

    // 2. Kinetic Dual-Gimbal Faceted Prism Engine
    const prismGroup = new THREE.Group();
    const octGeo = new THREE.OctahedronGeometry(0.76, 0);
    const octEdgesGeo = new THREE.EdgesGeometry(octGeo);
    const edgeLineMat = new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72 });
    disposables.push(octGeo, octEdgesGeo, edgeLineMat);

    const octCore = new THREE.Mesh(octGeo, crimsonMat);
    const octCage = new THREE.LineSegments(octEdgesGeo, edgeLineMat);
    octCage.scale.setScalar(1.09);
    const octPivot = new THREE.Group();
    octPivot.add(octCore, octCage);
    prismGroup.add(octPivot);
    subSpinParts.push({ obj: octPivot, axis: 'y', speed: 0.62 });

    const gimbalAGeo = new THREE.TorusGeometry(1.16, 0.048, 16, 64);
    const gimbalBGeo = new THREE.TorusGeometry(1.42, 0.028, 14, 64);
    const satGeo = new THREE.OctahedronGeometry(0.14, 0);
    disposables.push(gimbalAGeo, gimbalBGeo, satGeo);

    const gimbalA = new THREE.Mesh(gimbalAGeo, plumMat);
    gimbalA.rotation.set(Math.PI / 3, 0.35, 0);
    [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].forEach((ang, idx) => {
      const sat = new THREE.Mesh(satGeo, idx % 2 === 0 ? whiteMat : coralMat);
      sat.position.set(Math.cos(ang) * 1.16, Math.sin(ang) * 1.16, 0);
      gimbalA.add(sat);
    });
    prismGroup.add(gimbalA);
    subSpinParts.push({ obj: gimbalA, axis: 'x', speed: 0.44 });

    const gimbalB = new THREE.Mesh(gimbalBGeo, coralMat);
    gimbalB.rotation.set(-Math.PI / 4, Math.PI / 5, 0);
    prismGroup.add(gimbalB);
    subSpinParts.push({ obj: gimbalB, axis: 'z', speed: -0.36 });

    scene.add(prismGroup);
    sculptureGroups.set('faceted-prism', prismGroup);

    // 3. Helical Stepped Architectural Pillars Constellation
    const helixGroup = new THREE.Group();
    const helixCoreGeo = new THREE.IcosahedronGeometry(0.38, 0);
    const helixRailGeo = new THREE.TorusGeometry(1.28, 0.026, 12, 64);
    const colGeo = new THREE.BoxGeometry(0.28, 0.78, 0.28);
    const colCapGeo = new THREE.BoxGeometry(0.32, 0.09, 0.32);
    disposables.push(helixCoreGeo, helixRailGeo, colGeo, colCapGeo);

    const helixCore = new THREE.Mesh(helixCoreGeo, crimsonMat);
    helixGroup.add(helixCore);
    subSpinParts.push({ obj: helixCore, axis: 'y', speed: 0.72 });

    const helixOrbit = new THREE.Group();
    for (let i = 0; i < 6; i += 1) {
      const ang = (i / 6) * Math.PI * 2;
      const unit = new THREE.Group();
      const pillar = new THREE.Mesh(colGeo, i % 2 === 0 ? plumMat : crimsonMat);
      const cap = new THREE.Mesh(colCapGeo, i % 2 === 0 ? coralMat : whiteMat);
      cap.position.y = 0.46;
      unit.add(pillar, cap);
      unit.position.set(Math.cos(ang) * 1.06, 0, Math.sin(ang) * 1.06);
      unit.lookAt(0, 0, 0);
      helixOrbit.add(unit);
      subSpinParts.push({
        obj: unit,
        axis: 'y',
        speed: 0,
        bobAmp: 0.22,
        bobPhase: i * (Math.PI / 3),
        baseY: 0,
      });
    }
    helixGroup.add(helixOrbit);
    subSpinParts.push({ obj: helixOrbit, axis: 'y', speed: 0.32 });

    const helixRail = new THREE.Mesh(helixRailGeo, coralMat);
    helixRail.rotation.x = Math.PI / 2;
    helixRail.position.y = -0.52;
    helixGroup.add(helixRail);

    scene.add(helixGroup);
    sculptureGroups.set('modular-helix', helixGroup);

    // 4. Architectural Diamond Beacon Crest
    const beaconGroup = new THREE.Group();
    const hexShape = new THREE.Shape();
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
      const hx = Math.cos(a) * 0.92;
      const hy = Math.sin(a) * 1.04;
      if (i === 0) hexShape.moveTo(hx, hy);
      else hexShape.lineTo(hx, hy);
    }
    hexShape.closePath();

    const hexGeo = new THREE.ExtrudeGeometry(hexShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelSegments: 2,
      bevelSize: 0.035,
      bevelThickness: 0.035,
    });
    hexGeo.center();
    const crestRingGeo = new THREE.TorusGeometry(1.22, 0.028, 12, 56);
    disposables.push(hexGeo, crestRingGeo);

    beaconGroup.add(new THREE.Mesh(hexGeo, plumMat));
    const crestCross = createCrossMesh(0.46);
    crestCross.position.z = 0.18;
    beaconGroup.add(crestCross);
    subSpinParts.push({ obj: crestCross, axis: 'z', speed: 0.22 });

    const crestRing = new THREE.Mesh(crestRingGeo, coralMat);
    crestRing.rotation.set(Math.PI / 3, 0.25, 0);
    beaconGroup.add(crestRing);
    subSpinParts.push({ obj: crestRing, axis: 'y', speed: -0.38 });

    scene.add(beaconGroup);
    sculptureGroups.set('beacon-crest', beaconGroup);

    // 5. Instanced 28-Shard 3D Parallax Constellation
    const SHARD_COUNT = 28;
    const shardGeo = new THREE.OctahedronGeometry(0.11, 0);
    disposables.push(shardGeo);
    const shardsMesh = new THREE.InstancedMesh(shardGeo, shardMat, SHARD_COUNT);
    shardsMesh.frustumCulled = false;

    const shardPalette = [
      new THREE.Color(0xe23d55),
      new THREE.Color(0xff8290),
      new THREE.Color(0xffffff),
      new THREE.Color(0x3a2c44),
    ];
    const shards: ShardDescriptor[] = [];
    for (let i = 0; i < SHARD_COUNT; i += 1) {
      const goldenRatio = (i * 0.61803398875) % 1;
      const spreadX = (goldenRatio - 0.5) * 14.5;
      const spreadY = (((i * 0.381966) % 1) - 0.5) * 5.6;
      const spreadZ = -2.8 + ((i % 7) / 6) * 3.1;
      shards.push({
        baseX: spreadX,
        baseY: spreadY,
        baseZ: spreadZ,
        orbitRadius: 0.18 + (i % 4) * 0.09,
        orbitSpeed: 0.45 + (i % 5) * 0.16,
        phase: i * 0.85,
        scale: 0.55 + (i % 5) * 0.24,
        rotSpeedX: 0.6 + (i % 3) * 0.35,
        rotSpeedY: 0.8 + (i % 4) * 0.25,
      });
      shardsMesh.setColorAt(i, shardPalette[i % shardPalette.length]);
    }
    if (shardsMesh.instanceColor) shardsMesh.instanceColor.needsUpdate = true;
    scene.add(shardsMesh);

    let activeLayouts: HeroSculptureLayout[] = getHeroSculptureLayouts(
      width,
      height,
      fovDeg,
      cameraZ
    );

    const applyLayouts = (elapsed: number, pointerX: number, pointerY: number, surge: number) => {
      for (const layout of activeLayouts) {
        const group = sculptureGroups.get(layout.id);
        if (!group) continue;
        const floatY = Math.sin(elapsed * 0.95 + layout.parallaxFactor * 8) * 0.14;
        const driftX = Math.cos(elapsed * 0.65 + layout.parallaxFactor * 6) * 0.08;
        group.position.set(
          layout.x + driftX + pointerX * layout.parallaxFactor * 1.15,
          layout.y + floatY - pointerY * layout.parallaxFactor * 0.85,
          layout.z
        );
        const pulseScale = layout.scale * (1 + surge * 0.075);
        group.scale.setScalar(pulseScale);
      }

      for (let i = 0; i < SHARD_COUNT; i += 1) {
        const s = shards[i];
        const t = elapsed * s.orbitSpeed + s.phase;
        _scratchPos.set(
          s.baseX + Math.cos(t) * s.orbitRadius + pointerX * (0.28 + i * 0.01),
          s.baseY + Math.sin(t * 1.2) * s.orbitRadius - pointerY * (0.2 + i * 0.008),
          s.baseZ
        );
        _scratchEuler.set(
          elapsed * s.rotSpeedX + s.phase,
          elapsed * s.rotSpeedY + surge * 1.2,
          s.phase
        );
        _scratchQuat.setFromEuler(_scratchEuler);
        _scratchScale.setScalar(s.scale * (1 + surge * 0.18));
        _scratchMat4.compose(_scratchPos, _scratchQuat, _scratchScale);
        shardsMesh.setMatrixAt(i, _scratchMat4);
      }
      shardsMesh.instanceMatrix.needsUpdate = true;
      if (shardsMesh.boundingSphere === null) {
        shardsMesh.computeBoundingSphere();
      }
    };

    applyLayouts(0, 0, 0, 0);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let disposed = false;
    let pointerX = 0;
    let pointerY = 0;
    let smoothPointerX = 0;
    let smoothPointerY = 0;
    let kineticSurge = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const handlePointerDown = () => {
      kineticSurge = Math.min(2.2, kineticSurge + 1.35);
    };

    const handleResize = () => {
      if (disposed) return;
      const w = container.clientWidth || 1280;
      const h = container.clientHeight || 680;
      const framing = computeHeroCameraFraming(w, h, fovDeg, cameraZ);
      camera.aspect = framing.aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      activeLayouts = getHeroSculptureLayouts(w, h, fovDeg, cameraZ);
      if (prefersReducedMotion) {
        applyLayouts(0, 0, 0, 0);
        renderer.render(scene, camera);
      }
    };

    window.addEventListener('resize', handleResize);
    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
      window.addEventListener('pointerdown', handlePointerDown, { passive: true });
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

      smoothPointerX = THREE.MathUtils.damp(smoothPointerX, pointerX, 3.6, delta);
      smoothPointerY = THREE.MathUtils.damp(smoothPointerY, pointerY, 3.6, delta);
      kineticSurge = THREE.MathUtils.damp(kineticSurge, 0, 3.2, delta);

      const speedMultiplier = 1 + kineticSurge * 2.4;

      for (const layout of activeLayouts) {
        const group = sculptureGroups.get(layout.id);
        if (!group) continue;
        const targetRotY =
          -0.28 +
          Math.sin(elapsed * layout.spinSpeed) * 0.34 +
          smoothPointerX * 0.32 +
          kineticSurge * 0.35;
        const targetRotX =
          0.2 +
          Math.cos(elapsed * layout.spinSpeed * 0.85) * 0.18 +
          smoothPointerY * 0.2;
        group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 3.4, delta);
        group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetRotX, 3.4, delta);
      }

      for (const part of subSpinParts) {
        if (part.speed !== 0) {
          part.obj.rotation[part.axis] += delta * part.speed * speedMultiplier;
        }
        if (part.bobAmp && part.bobPhase !== undefined && part.baseY !== undefined) {
          part.obj.position.y =
            part.baseY + Math.sin(elapsed * 1.55 + part.bobPhase) * part.bobAmp;
        }
      }

      applyLayouts(elapsed, smoothPointerX, smoothPointerY, kineticSurge);
      renderer.render(scene, camera);

      if (prefersReducedMotion) return;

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
      window.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost, false);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="hero-3d-stage"
      data-sculptures="4"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
};
