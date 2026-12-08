import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

type TapVariant = 'sparks' | 'editorial' | 'blueprint' | 'sonar';

interface TapEventItem {
  id: number;
  x: number;
  y: number;
  variant: TapVariant;
  angleOffset: number;
}

const SPARK_ANGLES = [18, 68, 124, 176, 232, 286, 338];

/**
 * Global interactive tap feedback overlay that adapts its visual burst style
 * to the section/page context via `[data-tap-effect]` attributes instead of repeating
 * a single identical ripple everywhere.
 */
export const TapFeedbackLayer: React.FC = () => {
  const [events, setEvents] = useState<TapEventItem[]>([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let nextId = 1;
    const timeouts: number[] = [];

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;

      const target = e.target as HTMLElement | null;
      const zone = target?.closest?.('[data-tap-effect]') as HTMLElement | null;
      const rawVariant = zone?.getAttribute('data-tap-effect');

      const variant: TapVariant =
        rawVariant === 'sparks' ||
        rawVariant === 'editorial' ||
        rawVariant === 'blueprint' ||
        rawVariant === 'sonar'
          ? rawVariant
          : 'sonar';

      const id = nextId++;
      setEvents((prev) => [
        ...prev.slice(-4),
        {
          id,
          x: e.clientX,
          y: e.clientY,
          variant,
          angleOffset: (id * 37) % 360,
        },
      ]);

      const tid = window.setTimeout(() => {
        setEvents((prev) => prev.filter((item) => item.id !== id));
      }, 540);
      timeouts.push(tid);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      timeouts.forEach((tid) => window.clearTimeout(tid));
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
    >
      <AnimatePresence>
        {events.map((ev) => {
          if (ev.variant === 'sparks') {
            return (
              <div
                key={ev.id}
                style={{ left: ev.x, top: ev.y }}
                className="fixed -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  initial={{ opacity: 0.9, scale: 0.2 }}
                  animate={{ opacity: 0, scale: 1.5 }}
                  transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="w-8 h-8 rounded-full bg-[#FF8290]/40 blur-[2px]"
                />
                {SPARK_ANGLES.map((deg, idx) => {
                  const rad = ((deg + ev.angleOffset) * Math.PI) / 180;
                  const dist = 24 + (idx % 3) * 14;
                  return (
                    <motion.span
                      key={deg}
                      initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                      animate={{
                        opacity: 0,
                        x: Math.cos(rad) * dist,
                        y: Math.sin(rad) * dist - 14,
                        scale: 0.2,
                      }}
                      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                      className={`fixed left-1/2 top-1/2 -ml-1 -mt-1 rounded-full ${
                        idx % 2 === 0
                          ? 'w-2 h-2 bg-[#FFD0A6] shadow-[0_0_8px_#E23D55]'
                          : 'w-1.5 h-1.5 bg-[#E23D55] shadow-[0_0_8px_#FF8290]'
                      }`}
                    />
                  );
                })}
              </div>
            );
          }

          if (ev.variant === 'editorial') {
            return (
              <div
                key={ev.id}
                style={{ left: ev.x, top: ev.y }}
                className="fixed -translate-x-1/2 -translate-y-1/2"
              >
                {/* Crisp architectural diamond stamp + corner crosshair */}
                <motion.div
                  initial={{ opacity: 0.95, scale: 0.35, rotate: 0 }}
                  animate={{ opacity: 0, scale: 1.85, rotate: 45 }}
                  transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
                  className="w-10 h-10 border-2 border-[#E23D55] bg-[#E23D55]/10"
                />
                <motion.span
                  initial={{ opacity: 0.9, scaleX: 0.2 }}
                  animate={{ opacity: 0, scaleX: 1.6 }}
                  transition={{ duration: 0.38 }}
                  className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-[1.5px] bg-[#E23D55]"
                />
                <motion.span
                  initial={{ opacity: 0.9, scaleY: 0.2 }}
                  animate={{ opacity: 0, scaleY: 1.6 }}
                  transition={{ duration: 0.38 }}
                  className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1.5px] h-12 bg-[#E23D55]"
                />
              </div>
            );
          }

          if (ev.variant === 'blueprint') {
            return (
              <div
                key={ev.id}
                style={{ left: ev.x, top: ev.y }}
                className="fixed -translate-x-1/2 -translate-y-1/2"
              >
                <motion.div
                  initial={{ opacity: 0.9, scale: 0.3, rotate: -6 }}
                  animate={{ opacity: 0, scale: 1.75, rotate: 8 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="w-11 h-11 rounded-xl border-2 border-[#E23D55]/85 bg-[#FF8290]/12"
                />
                <motion.div
                  initial={{ opacity: 0.7, scale: 0.2 }}
                  animate={{ opacity: 0, scale: 1.25 }}
                  transition={{ duration: 0.35, delay: 0.04 }}
                  className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-lg border border-[#17121A]/50"
                />
              </div>
            );
          }

          return (
            <div
              key={ev.id}
              style={{ left: ev.x, top: ev.y }}
              className="fixed -translate-x-1/2 -translate-y-1/2"
            >
              <motion.div
                initial={{ opacity: 0.85, scale: 0.35 }}
                animate={{ opacity: 0, scale: 2.0 }}
                transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
                className="w-11 h-11 rounded-full border-2 border-[#E23D55]/75 bg-[#FF8290]/15"
              />
              <motion.div
                initial={{ opacity: 0.65, scale: 0.25 }}
                animate={{ opacity: 0, scale: 1.5 }}
                transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border border-[#FF8290]"
              />
            </div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
