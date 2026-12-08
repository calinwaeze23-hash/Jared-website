import type { HeroSculptureLayout } from './heroScene3D';
import type { ScenePresetId } from './scenePresets';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface ProjectedPoint {
  sx: number;
  sy: number;
  z: number;
  scale: number;
}

function rotatePoint(p: Vec3, rx: number, ry: number, rz: number): Vec3 {
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const cz = Math.cos(rz);
  const sz = Math.sin(rz);

  // Rotate Z
  const x1 = p.x * cz - p.y * sz;
  const y1 = p.x * sz + p.y * cz;
  const z1 = p.z;

  // Rotate Y
  const x2 = x1 * cy + z1 * sy;
  const y2 = y1;
  const z2 = -x1 * sy + z1 * cy;

  // Rotate X
  return {
    x: x2,
    y: y2 * cx - z2 * sx,
    z: y2 * sx + z2 * cx,
  };
}

function projectPoint(
  p: Vec3,
  cx: number,
  cy: number,
  pxPerUnit: number,
  cameraZ = 9.4
): ProjectedPoint {
  const dist = Math.max(1.2, cameraZ - p.z);
  const persp = cameraZ / dist;
  return {
    sx: cx + p.x * pxPerUnit * persp,
    sy: cy - p.y * pxPerUnit * persp,
    z: p.z,
    scale: persp,
  };
}

function drawPolygon(
  ctx: CanvasRenderingContext2D,
  pts: ProjectedPoint[],
  fill: string,
  stroke?: string,
  lineWidth = 1
) {
  if (pts.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].sx, pts[0].sy);
  for (let i = 1; i < pts.length; i += 1) {
    ctx.lineTo(pts[i].sx, pts[i].sy);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function draw3DRing(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  pxPerUnit: number,
  radius: number,
  rx: number,
  ry: number,
  rz: number,
  color: string,
  lineWidth: number,
  segments = 36
) {
  ctx.beginPath();
  for (let i = 0; i <= segments; i += 1) {
    const a = (i / segments) * Math.PI * 2;
    const local = { x: Math.cos(a) * radius, y: Math.sin(a) * radius, z: 0 };
    const rot = rotatePoint(local, rx, ry, rz);
    const pr = projectPoint(rot, centerX, centerY, pxPerUnit);
    if (i === 0) ctx.moveTo(pr.sx, pr.sy);
    else ctx.lineTo(pr.sx, pr.sy);
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
}

function draw3DCross(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  pxPerUnit: number,
  scale: number,
  rx: number,
  ry: number,
  rz: number,
  frontColor = '#D11F3C',
  sideColor = '#8E1328'
) {
  const armHalf = 0.24 * scale;
  const armLen = 1.08 * scale;
  const depth = 0.14 * scale;
  const outline: Array<[number, number]> = [
    [-armHalf, armLen],
    [armHalf, armLen],
    [armHalf, armHalf],
    [armLen, armHalf],
    [armLen, -armHalf],
    [armHalf, -armHalf],
    [armHalf, -armLen],
    [-armHalf, -armLen],
    [-armHalf, -armHalf],
    [-armLen, -armHalf],
    [-armLen, armHalf],
    [-armHalf, armHalf],
  ];

  const backPts = outline.map(([x, y]) =>
    projectPoint(rotatePoint({ x, y, z: -depth }, rx, ry, rz), centerX, centerY, pxPerUnit)
  );
  const frontPts = outline.map(([x, y]) =>
    projectPoint(rotatePoint({ x, y, z: depth }, rx, ry, rz), centerX, centerY, pxPerUnit)
  );

  drawPolygon(ctx, backPts, sideColor, 'rgba(255,130,144,0.22)', 1);
  for (let i = 0; i < outline.length; i += 1) {
    const next = (i + 1) % outline.length;
    drawPolygon(
      ctx,
      [frontPts[i], frontPts[next], backPts[next], backPts[i]],
      sideColor
    );
  }
  drawPolygon(ctx, frontPts, frontColor, 'rgba(255,160,175,0.55)', 1.2);
}

function draw3DOctahedron(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  pxPerUnit: number,
  radius: number,
  rx: number,
  ry: number,
  rz: number
) {
  const verts: Vec3[] = [
    { x: 0, y: radius, z: 0 },
    { x: radius, y: 0, z: 0 },
    { x: 0, y: 0, z: radius },
    { x: -radius, y: 0, z: 0 },
    { x: 0, y: 0, z: -radius },
    { x: 0, y: -radius, z: 0 },
  ];
  const faces: Array<[number, number, number]> = [
    [0, 1, 2],
    [0, 2, 3],
    [0, 3, 4],
    [0, 4, 1],
    [5, 2, 1],
    [5, 3, 2],
    [5, 4, 3],
    [5, 1, 4],
  ];

  const projected = verts.map((v) => {
    const r = rotatePoint(v, rx, ry, rz);
    return projectPoint(r, centerX, centerY, pxPerUnit);
  });

  const sorted = faces
    .map((f, idx) => {
      const avgZ = (projected[f[0]].z + projected[f[1]].z + projected[f[2]].z) / 3;
      return { f, avgZ, idx };
    })
    .sort((a, b) => a.avgZ - b.avgZ);

  sorted.forEach(({ f, avgZ }) => {
    if (avgZ < -radius * 0.25) return;
    const shade = avgZ > 0 ? '#E23D55' : '#9D1830';
    drawPolygon(
      ctx,
      [projected[f[0]], projected[f[1]], projected[f[2]]],
      shade,
      'rgba(255,255,255,0.65)',
      1
    );
  });
}

function draw3DBox(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  pxPerUnit: number,
  offset: Vec3,
  size: Vec3,
  rx: number,
  ry: number,
  rz: number,
  color: string,
  accentStroke = 'rgba(255,255,255,0.22)'
) {
  const hx = size.x / 2;
  const hy = size.y / 2;
  const hz = size.z / 2;
  const corners: Vec3[] = [
    { x: -hx, y: -hy, z: -hz },
    { x: hx, y: -hy, z: -hz },
    { x: hx, y: hy, z: -hz },
    { x: -hx, y: hy, z: -hz },
    { x: -hx, y: -hy, z: hz },
    { x: hx, y: -hy, z: hz },
    { x: hx, y: hy, z: hz },
    { x: -hx, y: hy, z: hz },
  ];
  const quads: Array<[number, number, number, number]> = [
    [4, 5, 6, 7],
    [1, 2, 6, 5],
    [3, 2, 6, 7],
    [0, 3, 7, 4],
    [0, 1, 5, 4],
    [0, 1, 2, 3],
  ];
  const projected = corners.map((c) => {
    const world = rotatePoint(
      { x: c.x + offset.x, y: c.y + offset.y, z: c.z + offset.z },
      rx,
      ry,
      rz
    );
    return projectPoint(world, centerX, centerY, pxPerUnit);
  });

  quads
    .map((q) => ({
      q,
      avgZ: (projected[q[0]].z + projected[q[1]].z + projected[q[2]].z + projected[q[3]].z) / 4,
    }))
    .sort((a, b) => a.avgZ - b.avgZ)
    .slice(-3)
    .forEach(({ q }) => {
      drawPolygon(
        ctx,
        [projected[q[0]], projected[q[1]], projected[q[2]], projected[q[3]]],
        color,
        accentStroke,
        0.9
      );
    });
}

/**
 * Software 3D-projection fallback renderer for the Hero 4-sculpture stage
 * when WebGL is disabled or blocked by a sandboxed browser.
 */
export function renderHero3DFallbackFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  elapsed: number,
  layouts: HeroSculptureLayout[],
  pointerX: number,
  pointerY: number,
  kineticSurge: number
): void {
  ctx.clearRect(0, 0, width, height);
  const fovRad = (40 * Math.PI) / 180;
  const halfH = Math.tan(fovRad / 2) * 9.4;
  const pxPerUnit = height / (halfH * 2);
  const centerX = width / 2;
  const centerY = height / 2;

  // Ambient 3D shards
  for (let i = 0; i < 24; i += 1) {
    const gr = (i * 0.61803398875) % 1;
    const bx = (gr - 0.5) * 14;
    const by = (((i * 0.381966) % 1) - 0.5) * 5.2;
    const sx =
      centerX +
      (bx + Math.cos(elapsed * 0.6 + i) * 0.22 + pointerX * 0.35) * pxPerUnit;
    const sy =
      centerY -
      (by + Math.sin(elapsed * 0.75 + i) * 0.22 - pointerY * 0.25) * pxPerUnit;
    const size = (4.5 + (i % 4) * 2) * (1 + kineticSurge * 0.15);
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(elapsed * (0.7 + (i % 3) * 0.3) + i);
    ctx.fillStyle = i % 3 === 0 ? 'rgba(226,61,85,0.75)' : i % 3 === 1 ? 'rgba(255,130,144,0.7)' : 'rgba(255,255,255,0.65)';
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.75, 0);
    ctx.lineTo(0, size);
    ctx.lineTo(-size * 0.75, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  for (const layout of layouts) {
    const floatY = Math.sin(elapsed * 0.95 + layout.parallaxFactor * 8) * 0.14;
    const driftX = Math.cos(elapsed * 0.65 + layout.parallaxFactor * 6) * 0.08;
    const wx = layout.x + driftX + pointerX * layout.parallaxFactor * 1.15;
    const wy = layout.y + floatY - pointerY * layout.parallaxFactor * 0.85;
    const sx = centerX + wx * pxPerUnit;
    const sy = centerY - wy * pxPerUnit;
    const s = layout.scale * (1 + kineticSurge * 0.075);

    const rotY = -0.28 + Math.sin(elapsed * layout.spinSpeed) * 0.34 + pointerX * 0.32 + kineticSurge * 0.35;
    const rotX = 0.2 + Math.cos(elapsed * layout.spinSpeed * 0.85) * 0.18 + pointerY * 0.2;

    if (layout.id === 'monolith-gyro') {
      draw3DRing(ctx, sx, sy, pxPerUnit * s, 1.85, rotX - elapsed * 0.34, rotY + 0.45, 0, 'rgba(244,102,120,0.85)', 2.4);
      draw3DRing(ctx, sx, sy, pxPerUnit * s, 1.5, rotX + 0.24, rotY - elapsed * 0.26, 0, 'rgba(90,68,108,0.9)', 4.5);
      draw3DCross(ctx, sx, sy, pxPerUnit * s, 1, rotX, rotY, 0);
      draw3DRing(ctx, sx, sy, pxPerUnit * s, 1.24, rotX + Math.PI / 5, rotY + Math.PI / 6, elapsed * 0.42, 'rgba(255,130,144,0.9)', 2);
    } else if (layout.id === 'faceted-prism') {
      draw3DRing(ctx, sx, sy, pxPerUnit * s, 1.42, rotX - Math.PI / 4, rotY + Math.PI / 5, -elapsed * 0.36, 'rgba(244,102,120,0.8)', 2.2);
      draw3DRing(ctx, sx, sy, pxPerUnit * s, 1.16, rotX + elapsed * 0.44, rotY + 0.35, 0, 'rgba(90,68,108,0.92)', 3.6);
      draw3DOctahedron(ctx, sx, sy, pxPerUnit * s, 0.78, rotX, rotY + elapsed * 0.62, 0);
    } else if (layout.id === 'modular-helix') {
      draw3DRing(ctx, sx, sy + 0.52 * pxPerUnit * s, pxPerUnit * s, 1.28, Math.PI / 2 + rotX * 0.4, rotY * 0.3, 0, 'rgba(244,102,120,0.8)', 2.2);
      for (let i = 0; i < 6; i += 1) {
        const ang = (i / 6) * Math.PI * 2 + elapsed * 0.32;
        const bob = Math.sin(elapsed * 1.55 + i * (Math.PI / 3)) * 0.22;
        draw3DBox(
          ctx,
          sx,
          sy,
          pxPerUnit * s,
          { x: Math.cos(ang) * 1.06, y: bob, z: Math.sin(ang) * 1.06 },
          { x: 0.28, y: 0.78, z: 0.28 },
          rotX,
          rotY,
          0,
          i % 2 === 0 ? '#3A2B45' : '#D11F3C',
          i % 2 === 0 ? 'rgba(255,130,144,0.65)' : 'rgba(255,255,255,0.65)'
        );
      }
      draw3DOctahedron(ctx, sx, sy, pxPerUnit * s, 0.42, rotX, rotY + elapsed * 0.72, 0);
    } else {
      draw3DRing(ctx, sx, sy, pxPerUnit * s, 1.22, rotX + Math.PI / 3, rotY - elapsed * 0.38, 0, 'rgba(244,102,120,0.8)', 2);
      draw3DCross(ctx, sx, sy, pxPerUnit * s, 0.75, rotX, rotY, elapsed * 0.22, '#E23D55', '#3A2B45');
    }
  }
}

/**
 * Software 3D-projection fallback renderer for StudioScene3D subpage sculptures
 * when WebGL is disabled in sandboxed browsers.
 */
export function renderStudio3DFallbackFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  elapsed: number,
  preset: ScenePresetId,
  baseRotX: number,
  baseRotY: number,
  rotSpeed: number,
  pointerX: number,
  pointerY: number
): void {
  ctx.clearRect(0, 0, width, height);
  const pxPerUnit = Math.min(width, height) / 4.1;
  const cx = width / 2;
  const cy = height / 2;
  const rx = baseRotX + Math.cos(elapsed * rotSpeed * 0.8) * 0.09 + pointerY * 0.14;
  const ry = baseRotY + Math.sin(elapsed * rotSpeed) * 0.18 + pointerX * 0.24;

  if (preset === 'prism-crest') {
    draw3DRing(ctx, cx, cy, pxPerUnit, 1.56, rx - Math.PI / 4, ry - elapsed * 0.28, 0, 'rgba(255,130,144,0.85)', 2.4);
    draw3DRing(ctx, cx, cy, pxPerUnit, 1.32, rx + elapsed * 0.32, ry + 0.3, 0, 'rgba(95,72,112,0.9)', 4);
    draw3DOctahedron(ctx, cx, cy, pxPerUnit, 0.92, rx, ry + elapsed * 0.45, 0);
  } else if (preset === 'modular-pillars') {
    draw3DRing(ctx, cx, cy + 0.62 * pxPerUnit, pxPerUnit, 1.54, Math.PI / 2 + rx * 0.3, ry * 0.3, 0, 'rgba(255,130,144,0.85)', 2.4);
    for (let i = 0; i < 6; i += 1) {
      const ang = (i / 6) * Math.PI * 2 + elapsed * 0.24;
      const bob = Math.sin(elapsed * 1.4 + i * (Math.PI / 3)) * 0.18;
      draw3DBox(
        ctx,
        cx,
        cy,
        pxPerUnit,
        { x: Math.cos(ang) * 1.24, y: bob, z: Math.sin(ang) * 1.24 },
        { x: 0.34, y: 0.9, z: 0.34 },
        rx,
        ry,
        0,
        i % 2 === 0 ? '#3A2B45' : '#E23D55',
        i % 2 === 0 ? 'rgba(255,130,144,0.65)' : 'rgba(255,255,255,0.65)'
      );
    }
    draw3DOctahedron(ctx, cx, cy, pxPerUnit, 0.48, rx, ry + elapsed * 0.5, 0);
  } else if (preset === 'gallery-planes') {
    draw3DRing(ctx, cx, cy, pxPerUnit, 1.64, rx + Math.PI / 2.4, ry + 0.2, elapsed * 0.2, 'rgba(255,130,144,0.85)', 2);
    [-0.55, 0, 0.55].forEach((zOff, idx) => {
      const bob = Math.sin(elapsed * 1.4 + idx * 1.1) * 0.09;
      draw3DBox(
        ctx,
        cx,
        cy,
        pxPerUnit,
        { x: (idx - 1) * 0.45, y: (idx - 1) * 0.12 + bob, z: zOff * 0.7 },
        { x: 1.25, y: 1.6, z: 0.08 },
        rx,
        ry + (idx - 1) * 0.18,
        0,
        idx === 1 ? '#E23D55' : '#3A2B45',
        idx === 1 ? 'rgba(255,255,255,0.8)' : 'rgba(255,130,144,0.5)'
      );
    });
  } else if (preset === 'signal-beacon') {
    [0.86, 1.24, 1.62].forEach((radius, idx) => {
      const spin = (idx % 2 === 0 ? 1 : -1) * (0.28 + idx * 0.08) * elapsed;
      draw3DRing(
        ctx,
        cx,
        cy,
        pxPerUnit,
        radius,
        rx + 0.55 * (idx + 1) + (idx % 2 === 0 ? spin : 0),
        ry + 0.4 * idx + (idx % 2 === 1 ? spin : 0),
        0,
        idx === 0 ? 'rgba(255,255,255,0.85)' : idx === 1 ? 'rgba(95,72,112,0.95)' : 'rgba(255,130,144,0.9)',
        idx === 1 ? 3.8 : 2.2
      );
    });
    draw3DOctahedron(ctx, cx, cy, pxPerUnit, 0.5, rx, ry, 0);
  } else {
    // cross-monolith / detail-focus / shield-vault
    draw3DRing(ctx, cx, cy, pxPerUnit, 1.54, rx, ry, 0, 'rgba(95,72,112,0.92)', 4.2);
    draw3DRing(ctx, cx, cy, pxPerUnit, 1.32, rx + Math.PI / 5, ry + Math.PI / 6, elapsed * 0.25, 'rgba(255,130,144,0.9)', 2.2);
    draw3DCross(ctx, cx, cy, pxPerUnit, 0.96, rx, ry, 0);
  }
}
