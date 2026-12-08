import type { AppPage } from './router';

export type ScenePresetId =
  | 'cross-monolith'
  | 'prism-crest'
  | 'modular-pillars'
  | 'gallery-planes'
  | 'detail-focus'
  | 'signal-beacon'
  | 'shield-vault';

export interface ScenePresetMeta {
  id: ScenePresetId;
  label: string;
  baseRotationX: number;
  baseRotationY: number;
  rotationSpeed: number;
}

const PAGE_TO_PRESET: Record<AppPage, ScenePresetMeta> = {
  home: {
    id: 'cross-monolith',
    label: 'Architectural Red Cross Monolith',
    baseRotationX: 0.22,
    baseRotationY: -0.38,
    rotationSpeed: 0.45,
  },
  about: {
    id: 'prism-crest',
    label: 'Creativity & Technology Dual Gimbal Prism',
    baseRotationX: 0.28,
    baseRotationY: -0.3,
    rotationSpeed: 0.5,
  },
  services: {
    id: 'modular-pillars',
    label: 'Six Studio Disciplines Constellation',
    baseRotationX: 0.34,
    baseRotationY: -0.25,
    rotationSpeed: 0.38,
  },
  portfolio: {
    id: 'gallery-planes',
    label: 'Curated Exhibition Showcase Planes',
    baseRotationX: 0.2,
    baseRotationY: -0.45,
    rotationSpeed: 0.36,
  },
  'project-detail': {
    id: 'detail-focus',
    label: 'Precision Case Study Caliper Core',
    baseRotationX: 0.24,
    baseRotationY: -0.32,
    rotationSpeed: 0.42,
  },
  contact: {
    id: 'signal-beacon',
    label: 'Connected Inquiry Signal Rings',
    baseRotationX: 0.26,
    baseRotationY: -0.35,
    rotationSpeed: 0.52,
  },
  privacy: {
    id: 'shield-vault',
    label: 'Architectural Privacy Vault Geometry',
    baseRotationX: 0.2,
    baseRotationY: -0.28,
    rotationSpeed: 0.34,
  },
};

export function getScenePresetForPage(page: AppPage): ScenePresetMeta {
  return PAGE_TO_PRESET[page] ?? PAGE_TO_PRESET.home;
}

/**
 * Pure clamped 3D card tilt calculation from normalized pointer offset (-0.5 .. 0.5).
 */
export function computeCardTilt(
  normX: number,
  normY: number,
  maxDeg = 4.5
): { rotateX: number; rotateY: number; glareX: number; glareY: number } {
  const cx = Math.max(-0.5, Math.min(0.5, normX));
  const cy = Math.max(-0.5, Math.min(0.5, normY));
  return {
    rotateX: Number((-cy * 2 * maxDeg).toFixed(3)) + 0,
    rotateY: Number((cx * 2 * maxDeg).toFixed(3)) + 0,
    glareX: Number(((cx + 0.5) * 100).toFixed(1)),
    glareY: Number(((cy + 0.5) * 100).toFixed(1)),
  };
}
