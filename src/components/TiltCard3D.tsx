import React, { useEffect, useRef, useState } from 'react';
import { computeCardTilt } from '../utils/scenePresets';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  maxDeg?: number;
}

/**
 * Tactile CSS 3D perspective wrapper for cards.
 * Responds to desktop pointer tilt, displays a soft crimson surface sheen,
 * and triggers a crisp 3D press compression + pulse ring when tapped or clicked.
 */
export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  maxDeg = 4,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<number | null>(null);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const isReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || isReducedMotion()) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    const next = computeCardTilt(normX, normY, maxDeg);
    setTilt({
      rotateX: next.rotateX,
      rotateY: next.rotateY,
      glareX: next.glareX,
      glareY: next.glareY,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setPressed(false);
    setTilt({
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 50,
      active: false,
    });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isReducedMotion()) return;
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.width && rect.height) {
        const glareX = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        const glareY = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
        setTilt((prev) => ({ ...prev, glareX, glareY, active: true }));
      }
    }
    setPressed(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setPressed(false), 260);
  };

  const handlePointerUp = () => {
    setPressed(false);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${pressed ? 0.982 : 1}) translateZ(0)`,
        transition: pressed
          ? 'transform 110ms cubic-bezier(0.16, 1, 0.3, 1)'
          : tilt.active
            ? 'transform 130ms cubic-bezier(0.16, 1, 0.3, 1)'
            : 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
        willChange: 'transform',
      }}
      className={`relative rounded-2xl ${className}`}
    >
      {children}

      {/* Soft cursor / tap crimson radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-200"
        style={{
          opacity: pressed ? 0.24 : tilt.active ? 0.1 : 0,
          background: `radial-gradient(360px circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(226, 61, 85, 0.45), transparent 65%)`,
        }}
      />
    </div>
  );
};
