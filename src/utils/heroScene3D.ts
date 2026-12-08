export type HeroSculptureId =
  | 'monolith-gyro'
  | 'faceted-prism'
  | 'modular-helix'
  | 'beacon-crest';

export interface HeroCameraFraming {
  fovDeg: number;
  aspect: number;
  cameraZ: number;
  halfWidth: number;
  halfHeight: number;
  isPortrait: boolean;
}

export interface HeroSculptureLayout {
  id: HeroSculptureId;
  x: number;
  y: number;
  z: number;
  scale: number;
  parallaxFactor: number;
  spinSpeed: number;
}

/**
 * Computes responsive world-space bounds at z = 0 for the Hero 3D WebGL stage.
 */
export function computeHeroCameraFraming(
  width: number,
  height: number,
  fovDeg = 40,
  cameraZ = 9.4
): HeroCameraFraming {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const aspect = safeW / safeH;
  const halfHeight = Math.tan(((fovDeg / 2) * Math.PI) / 180) * cameraZ;
  const halfWidth = halfHeight * aspect;
  return {
    fovDeg,
    aspect,
    cameraZ,
    halfWidth,
    halfHeight,
    isPortrait: aspect < 1.1,
  };
}

/**
 * Returns deterministic, non-overlapping 3D spatial anchors for all four
 * Hero sculptures so multiple large 3D mechanisms remain cleanly visible
 * around the Hero typography and showcase card across desktop and mobile.
 */
export function getHeroSculptureLayouts(
  width: number,
  height: number,
  fovDeg = 40,
  cameraZ = 9.4
): HeroSculptureLayout[] {
  const { halfWidth, halfHeight, isPortrait } = computeHeroCameraFraming(
    width,
    height,
    fovDeg,
    cameraZ
  );

  if (isPortrait) {
    return [
      {
        // Positioned in the open gap between CTA buttons and the Showcase Card
        id: 'monolith-gyro',
        x: halfWidth * 0.36,
        y: -halfHeight * 0.14,
        z: -0.25,
        scale: 0.68,
        parallaxFactor: 0.25,
        spinSpeed: 0.42,
      },
      {
        // Framing bottom-right corner below Showcase Card
        id: 'faceted-prism',
        x: halfWidth * 0.54,
        y: -halfHeight * 0.78,
        z: 0.15,
        scale: 0.56,
        parallaxFactor: 0.32,
        spinSpeed: 0.55,
      },
      {
        // Framing bottom-left corner beside/below Showcase Card
        id: 'modular-helix',
        x: -halfWidth * 0.54,
        y: -halfHeight * 0.74,
        z: -0.1,
        scale: 0.52,
        parallaxFactor: 0.22,
        spinSpeed: 0.38,
      },
      {
        // Subtle outer top-right corner clear of left-aligned headline
        id: 'beacon-crest',
        x: halfWidth * 0.72,
        y: halfHeight * 0.76,
        z: -0.9,
        scale: 0.46,
        parallaxFactor: 0.18,
        spinSpeed: 0.46,
      },
    ];
  }

  return [
    {
      // Primary enlarged Monumental Gyro-Cross framing above/left of Showcase Card
      id: 'monolith-gyro',
      x: Math.min(halfWidth * 0.22, 1.55),
      y: Math.min(halfHeight * 0.42, 1.38),
      z: -0.25,
      scale: 1.38,
      parallaxFactor: 0.3,
      spinSpeed: 0.44,
    },
    {
      // Secondary large Kinetic Dual-Gimbal Faceted Prism cleanly inside right/lower margin
      id: 'faceted-prism',
      x: Math.min(halfWidth * 0.72, 5.15),
      y: -Math.min(halfHeight * 0.54, 1.82),
      z: 0.25,
      scale: 1.05,
      parallaxFactor: 0.38,
      spinSpeed: 0.58,
    },
    {
      // Tertiary Helical Stepped Architectural Pillars centered in lower showcase gap
      id: 'modular-helix',
      x: Math.min(halfWidth * 0.06, 0.45),
      y: -Math.min(halfHeight * 0.58, 1.98),
      z: 0.05,
      scale: 1.0,
      parallaxFactor: 0.26,
      spinSpeed: 0.4,
    },
    {
      // Quaternary Atmospheric Diamond Beacon pushed cleanly to outer top-left margin
      id: 'beacon-crest',
      x: -Math.min(halfWidth * 0.9, 6.45),
      y: Math.min(halfHeight * 0.58, 1.92),
      z: -0.95,
      scale: 0.88,
      parallaxFactor: 0.18,
      spinSpeed: 0.48,
    },
  ];
}
