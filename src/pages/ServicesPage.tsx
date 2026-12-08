import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { STUDIO_SERVICES } from '../data/services';
import { ServiceIcon } from '../components/ServiceIcon';
import { StudioScene3D } from '../components/StudioScene3D';
import { TiltCard3D } from '../components/TiltCard3D';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const handleStartService = (e: React.MouseEvent, serviceTitle: string) => {
    e.preventDefault();
    onNavigate(`/contact?service=${encodeURIComponent(serviceTitle)}`);
  };

  return (
    <div className="pt-28 sm:pt-32">
      {/* Header + 3D Disciplines Constellation */}
      <section data-tap-effect="sparks" className="relative overflow-hidden bg-[#17121A] text-white py-14 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 82% 50%, rgba(226, 61, 85, 0.22), transparent 55%)',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium text-[#FF8290] mb-3">Services &amp; Capabilities</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-[-0.025em] text-balance max-w-3xl mb-5">
                Creative Design, Modern Web Craft, and Intelligent Automation.
              </h1>
              <p className="text-base sm:text-lg text-white/78 max-w-2xl leading-relaxed">
                Engage RED DIGITALS for a single focused discipline or combine design, web creation,
                marketing, and workflow automation into one unified roadmap.
              </p>
            </div>
            <div className="lg:col-span-4 flex items-center justify-center">
              <div className="w-full h-52 sm:h-64 lg:h-72 relative">
                <StudioScene3D page="services" className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section data-tap-effect="blueprint" className="bg-white py-16 sm:py-24 overflow-hidden">
        <div className="mx-auto max-w-6xl px-6 space-y-12">
          {STUDIO_SERVICES.map((service, idx) => {
            const isTint = idx % 2 === 1;
            return (
              <motion.article
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className={`group rounded-2xl border p-7 sm:p-10 transition-colors ${
                  isTint
                    ? 'bg-[#FFF1F2]/70 border-[#E23D55]/15'
                    : 'bg-white border-[#17121A]/10'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  {/* Left: Icon, Number, Title, Intro, Includes, CTA */}
                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#E23D55] text-white shrink-0">
                        <ServiceIcon iconKey={service.iconKey} className="w-5 h-5" />
                      </span>
                      <span className="font-mono-tabular text-sm font-semibold text-[#E23D55]">
                        Service {service.number}
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#17121A]">
                      {service.title}
                    </h2>

                    <p className="text-base text-[#17121A]/80 leading-relaxed">
                      {service.intro}
                    </p>

                    <div className="rounded-xl bg-white/90 border border-[#17121A]/10 p-5 sm:p-6">
                      <h3 className="font-display font-semibold text-sm text-[#17121A] mb-3.5">
                        What This Service Includes
                      </h3>
                      <ul className="space-y-2.5">
                        {service.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-[#17121A]/80">
                            <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-[#FFF1F2] text-[#E23D55] shrink-0 mt-0.5">
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-sm text-[#17121A]/70">
                      <strong className="font-semibold text-[#17121A]">Ideal for:</strong>{' '}
                      {service.idealFor}
                    </p>

                    <div className="pt-1">
                      <a
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        onClick={(e) => handleStartService(e, service.title)}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#17121A] hover:bg-[#E23D55] active:scale-[0.97] text-white text-sm font-semibold transition-all whitespace-nowrap"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                    </div>
                  </div>

                  {/* Right: Cohesive Studio Photography Frame */}
                  <div className="lg:col-span-6">
                    <TiltCard3D maxDeg={3.5}>
                      <div className="rounded-2xl bg-[#17121A] p-3 border border-[#17121A]/15 shadow-lg">
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#221B27]">
                          <img
                            src={service.image}
                            alt={service.imageAlt}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-3">
                          <span className="text-xs font-medium text-white/85">
                            {service.title}
                          </span>
                          <span className="font-mono-tabular text-xs text-[#FF8290]">
                            {service.number}
                          </span>
                        </div>
                      </div>
                    </TiltCard3D>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
