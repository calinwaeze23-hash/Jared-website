import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { BrandLogo } from '../components/BrandLogo';
import { StudioScene3D } from '../components/StudioScene3D';
import { TiltCard3D } from '../components/TiltCard3D';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

const CORE_VALUES = [
  {
    number: '01',
    title: 'Creativity',
    description:
      'Original visual thinking and thoughtful problem-solving that help brands stand apart with clarity.',
  },
  {
    number: '02',
    title: 'Innovation',
    description:
      'Adopting modern web frameworks, AI content workflows, and practical automation where they create real value.',
  },
  {
    number: '03',
    title: 'Quality',
    description:
      'Disciplined typography, responsive engineering, accessible contrast, and rigorous attention to finish.',
  },
  {
    number: '04',
    title: 'Integrity',
    description:
      'Honest project scoping, transparent separation of concept studies from client work, and zero inflated claims.',
  },
  {
    number: '05',
    title: 'Continuous Learning',
    description:
      'Evolving alongside modern design tools, engineering standards, and digital platforms so clients benefit from current craft.',
  },
  {
    number: '06',
    title: 'Customer-Focused Thinking',
    description:
      'Designing every website, campaign, and workflow around the real humans who read, navigate, and rely on it.',
  },
];

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const [portraitFailed, setPortraitFailed] = useState(false);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-28 sm:pt-32">
      {/* Intro Hero */}
      <section className="bg-white py-14 sm:py-20 border-b border-[#17121A]/8 overflow-hidden">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-sm font-medium text-[#E23D55] mb-3">About RED DIGITALS</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl text-[#17121A] tracking-[-0.025em] text-balance mb-6">
                A Hybrid Personal Brand &amp; Creative Digital Studio.
              </h1>
              <p className="text-base sm:text-lg text-[#17121A]/80 leading-relaxed mb-5">
                RED DIGITALS was founded on a straightforward belief: strong brands are built when
                creative direction and modern technology work side by side rather than in separate
                silos.
              </p>
              <p className="text-base text-[#17121A]/72 leading-relaxed mb-8">
                {STUDIO_CONFIG.founder.bioShort} Whether partnering with an independent founder or a
                growing organization, every engagement is led with direct communication and crafted
                for long-term clarity.
              </p>

              {/* Signature Primary Logo Showcase */}
              <div className="inline-flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl bg-[#FFF1F2]/60 p-4 border border-[#E23D55]/15">
                <BrandLogo variant="primary" />
                <p className="text-xs text-[#17121A]/70 max-w-xs leading-relaxed">
                  Primary brand lockup: Pure White ground featuring the RD emblem, integrated Red
                  Cross, orbital swoosh, and studio tagline.
                </p>
              </div>
            </motion.div>

            {/* Profile Photo Placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotate: 1.5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="rounded-2xl bg-[#17121A] p-3 border border-[#17121A]/15 shadow-lg max-w-[400px] mx-auto lg:ml-auto">
                <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#221B27]">
                  {!portraitFailed ? (
                    <img
                      src={STUDIO_CONFIG.founder.photoUrl}
                      alt={STUDIO_CONFIG.founder.photoAlt}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/70 text-sm">
                      Profile Photo Placeholder
                    </div>
                  )}
                </div>
                <div className="px-2 pt-3 pb-1">
                  <p className="font-display text-base font-semibold text-white">
                    {STUDIO_CONFIG.founder.name}
                  </p>
                  <p className="text-xs text-[#FF8290] mt-0.5">{STUDIO_CONFIG.founder.role}</p>
                  <p className="text-[11px] text-white/50 mt-2">
                    {STUDIO_CONFIG.founder.photoCaption}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision + Interactive 3D Prism Crest */}
      <section data-tap-effect="sparks" className="bg-[#17121A] text-white py-20 overflow-hidden">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-4 relative rounded-2xl bg-[#221B27] border border-white/10 overflow-hidden min-h-[260px] flex items-center justify-center">
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(226, 61, 85, 0.22), transparent 68%)',
                }}
              />
              <StudioScene3D page="about" className="w-full h-64 lg:h-full relative z-10" />
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, rotateY: 12, scale: 0.95 }}
                whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformPerspective: 900 }}
                className="h-full"
              >
                <TiltCard3D className="h-full" maxDeg={3.5}>
                  <div className="h-full rounded-2xl bg-[#221B27] border border-white/10 hover:border-[#FF8290]/40 p-8 sm:p-9 transition-colors">
                    <p className="text-xs font-medium text-[#FF8290] uppercase tracking-wider mb-3">
                      Our Mission
                    </p>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-white leading-snug text-balance">
                      &ldquo;To turn creative ideas into effective digital experiences that help brands
                      move forward.&rdquo;
                    </h2>
                  </div>
                </TiltCard3D>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, rotateY: -12, scale: 0.95 }}
                whileInView={{ opacity: 1, rotateY: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformPerspective: 900 }}
                className="h-full"
              >
                <TiltCard3D className="h-full" maxDeg={3.5}>
                  <div className="h-full rounded-2xl bg-[#221B27] border border-white/10 hover:border-[#FF8290]/40 p-8 sm:p-9 transition-colors">
                    <p className="text-xs font-medium text-[#FF8290] uppercase tracking-wider mb-3">
                      Our Vision
                    </p>
                    <p className="font-display font-semibold text-xl sm:text-2xl text-white leading-snug mb-4">
                      Thoughtful design, dependable code, and intelligent systems made accessible to
                      ambitious brands.
                    </p>
                    <p className="text-sm text-white/75 leading-relaxed">
                      We envision a digital landscape where small and growing businesses operate with
                      the same visual clarity, web performance, and automated operational polish as
                      leading global brands—without unnecessary complexity.
                    </p>
                  </div>
                </TiltCard3D>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values + Studio Environment Showcase */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#E23D55] mb-2">What Guides Every Decision</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#17121A] tracking-[-0.02em] mb-4">
                Core Values
              </h2>
              <p className="text-base text-[#17121A]/75 leading-relaxed">
                Every brand identity, website build, and automation system is shaped around
                clarity, measurable reliability, and long-term partnership.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-[#17121A] p-2.5 border border-[#17121A]/15 shadow-md">
                <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#221B27]">
                  <img
                    src="/src/assets/images/studio_about_collab_1796726447495.webp"
                    alt="RED DIGITALS sunlit studio consultation desk featuring cohesive brand and web systems"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((value, idx) => (
              <motion.div
                key={value.number}
                initial={{ opacity: 0, scale: 0.94, rotate: idx % 2 === 0 ? -1.8 : 1.8 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <TiltCard3D className="h-full" maxDeg={4}>
                  <article className="h-full rounded-2xl border border-[#17121A]/10 hover:border-[#E23D55]/45 bg-white p-7 transition-colors">
                    <span className="font-mono-tabular text-xs font-semibold text-[#E23D55] block mb-4">
                      {value.number}
                    </span>
                    <h3 className="font-display font-semibold text-xl text-[#17121A] mb-2.5">
                      {value.title}
                    </h3>
                    <p className="text-sm text-[#17121A]/75 leading-relaxed">{value.description}</p>
                  </article>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-[#FFF1F2] border border-[#E23D55]/15 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-2xl text-[#17121A] mb-2">
                Interested in collaborating?
              </h3>
              <p className="text-sm sm:text-base text-[#17121A]/75">
                Explore our six core capabilities or send us a direct project brief.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href="/services"
                onClick={(e) => handleLink(e, '/services')}
                className="inline-flex items-center px-5 py-3 rounded-xl border border-[#17121A]/20 bg-white text-sm font-semibold text-[#17121A] hover:border-[#E23D55] hover:text-[#E23D55] active:scale-[0.97] transition-all"
              >
                Explore Services
              </a>
              <a
                href="/contact"
                onClick={(e) => handleLink(e, '/contact')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E23D55] hover:bg-[#c92f46] active:scale-[0.97] text-white text-sm font-semibold transition-all"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
