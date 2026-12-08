import React, { useEffect, useRef } from 'react';

interface HeroFireSparksProps {
  className?: string;
  density?: 'hero' | 'subtle';
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  tone: 'amber' | 'crimson' | 'coral';
}

const SPARK_COLORS: Record<Spark['tone'], { core: string; glow: string }> = {
  amber: { core: 'rgba(255, 224, 184, 1)', glow: 'rgba(255, 118, 64, 0.7)' },
  crimson: { core: 'rgba(255, 168, 178, 1)', glow: 'rgba(226, 61, 85, 0.85)' },
  coral: { core: 'rgba(255, 210, 215, 1)', glow: 'rgba(255, 130, 144, 0.75)' },
};

function createSpark(width: number, height: number, scatterY = false): Spark {
  const tones: Spark['tone'][] = ['crimson', 'amber', 'crimson', 'coral'];
  const tone = tones[Math.floor(Math.random() * tones.length)];
  const maxLife = 4.2 + Math.random() * 5.2;
  const life = scatterY ? Math.random() * maxLife : 0;

  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : height + 10 + Math.random() * 40,
    vx: (Math.random() - 0.5) * 14,
    vy: -(24 + Math.random() * 44),
    size: 1.2 + Math.random() * 2.6,
    alpha: 0,
    maxAlpha: 0.45 + Math.random() * 0.5,
    life,
    maxLife,
    swayAmp: 8 + Math.random() * 22,
    swayFreq: 0.9 + Math.random() * 1.6,
    phase: Math.random() * Math.PI * 2,
    tone,
  };
}

/**
 * Lightweight 2D Canvas rising fire sparks / embers layer for dark-plum hero & CTA sections.
 * Uses zero WebGL contexts, respects prefers-reduced-motion, and pauses when tab is hidden.
 */
export const HeroFireSparks: React.FC<HeroFireSparksProps> = ({
  className = '',
  density = 'hero',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let sparks: Spark[] = [];
    let pointerX = -9999;
    let pointerY = -9999;

    const getTargetCount = () => {
      const base = density === 'hero' ? 64 : 34;
      return width < 768 ? Math.round(base * 0.6) : base;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = getTargetCount();
      if (sparks.length === 0) {
        sparks = Array.from({ length: count }, () => createSpark(width, height, true));
      }
    };

    resize();

    const drawStaticEmbers = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';
      for (const s of sparks) {
        const palette = SPARK_COLORS[s.tone];
        const radius = s.size * 3.4;
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, radius);
        grad.addColorStop(0, palette.core);
        grad.addColorStop(0.35, palette.glow);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = s.maxAlpha * 0.65;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    if (prefersReduced) {
      drawStaticEmbers();
      window.addEventListener('resize', () => {
        resize();
        drawStaticEmbers();
      });
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointerX = e.clientX - rect.left;
        pointerY = e.clientY - rect.top;
      } else {
        pointerX = -9999;
        pointerY = -9999;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        const lx = e.clientX - rect.left;
        const ly = e.clientY - rect.top;
        for (let i = 0; i < 6; i++) {
          const s = createSpark(width, height, false);
          s.x = lx + (Math.random() - 0.5) * 18;
          s.y = ly + (Math.random() - 0.5) * 12;
          s.vx = (Math.random() - 0.5) * 65;
          s.vy = -(45 + Math.random() * 75);
          s.maxLife = 1.8 + Math.random() * 2.0;
          s.maxAlpha = 0.85;
          sparks.push(s);
        }
        if (sparks.length > 96) {
          sparks = sparks.slice(-96);
        }
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      rafId = window.requestAnimationFrame(frame);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      const t = now * 0.001;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      const targetCount = getTargetCount();
      while (sparks.length < targetCount) {
        sparks.push(createSpark(width, height, false));
      }

      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i];
        s.life += dt;

        if (s.life >= s.maxLife || s.y < -24) {
          if (sparks.length > targetCount) {
            sparks.splice(i, 1);
            i--;
            continue;
          }
          sparks[i] = createSpark(width, height, false);
          continue;
        }

        // Gentle pointer updraft breeze near cursor
        const dx = s.x - pointerX;
        const dy = s.y - pointerY;
        const distSq = dx * dx + dy * dy;
        if (distSq < 16000 && distSq > 4) {
          const force = (1 - Math.sqrt(distSq) / 126) * 90;
          s.vx += (dx / Math.sqrt(distSq)) * force * dt;
          s.vy -= force * 0.45 * dt;
        }

        const sway = Math.cos(t * s.swayFreq + s.phase) * s.swayAmp;
        s.x += (s.vx + sway) * dt;
        s.y += s.vy * dt;
        s.vx *= 0.985;

        const lifeProgress = s.life / s.maxLife;
        const envelope =
          lifeProgress < 0.16
            ? lifeProgress / 0.16
            : lifeProgress > 0.72
              ? (1 - lifeProgress) / 0.28
              : 1;
        const flicker = 0.72 + 0.28 * Math.sin(t * 7.5 + s.phase * 3);
        const alpha = Math.max(0, s.maxAlpha * envelope * flicker);

        const palette = SPARK_COLORS[s.tone];
        const glowRadius = s.size * 4.2;

        // Soft glowing ember halo
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, glowRadius);
        grad.addColorStop(0, palette.core);
        grad.addColorStop(0.3, palette.glow);
        grad.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.globalAlpha = alpha;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(s.x, s.y, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        // Subtle rising ember streak tail
        ctx.strokeStyle = palette.glow;
        ctx.lineWidth = Math.max(0.8, s.size * 0.65);
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - (s.vx + sway) * 0.04, s.y - s.vy * 0.08);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
};
