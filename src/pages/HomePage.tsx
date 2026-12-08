import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { STUDIO_SERVICES } from '../data/services';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { HeroCanvas3D } from '../components/HeroCanvas3D';
import { HeroFireSparks } from '../components/HeroFireSparks';
import { ServiceIcon } from '../components/ServiceIcon';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { TiltCard3D } from '../components/TiltCard3D';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Creative thinking',
    description:
      'Every project begins with fresh visual and strategic exploration tailored to your brand rather than recycled templates.',
  },
  {
    number: '02',
    title: 'Modern solutions',
    description:
      'We pair contemporary web engineering with practical AI and workflow automation built for how teams work today.',
  },
  {
    number: '03',
    title: 'Attention to detail',
    description:
      'From typographic alignment and accessible contrast to form validation and responsive polish, small details define quality.',
  },
  {
    number: '04',
    title: 'User-focused approach',
    description:
      'Every interface and campaign is structured around real visitor clarity, intuitive navigation, and friction-free action.',
  },
  {
    number: '05',
    title: 'Clear communication',
    description:
      'You work directly with the studio from discovery to launch with transparent milestones, honest guidance, and zero jargon.',
  },
];

const WORKING_PROCESS = [
  {
    step: '01',
    title: 'Discover',
    description:
      'We listen closely to your brand story, audience goals, technical constraints, and the outcomes that matter most.',
  },
  {
    step: '02',
    title: 'Plan',
    description:
      'We map the architecture, visual direction, deliverables, and realistic timeline before production begins.',
  },
  {
    step: '03',
    title: 'Create',
    description:
      'We design brand assets, write clean code, craft messaging, and assemble connected automation workflows.',
  },
  {
    step: '04',
    title: 'Review',
    description:
      'Together we test across devices, refine copy and visual spacing, and verify every interaction end-to-end.',
  },
  {
    step: '05',
    title: 'Deliver',
    description:
      'We launch smoothly, hand over clean documentation and editable assets, and support your next stage of growth.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const featuredProjects = PORTFOLIO_PROJECTS.filter((p) => p.featured).slice(0, 4);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* 1. HERO SECTION (Dark Plum Brand Ground + Fire Sparks + Multi-Sculpture Hero 3D Stage) */}
      <section
        data-tap-effect="sparks"
        className="relative overflow-hidden bg-[#17121A] text-white pt-28 pb-20 sm:pt-36 sm:pb-28"
      >
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 78% 30%, rgba(226, 61, 85, 0.24), transparent 50%), radial-gradient(circle at 20% 80%, rgba(255, 130, 144, 0.12), transparent 45%)',
          }}
        />
        <HeroFireSparks className="z-0" density="hero" />
        <HeroCanvas3D className="absolute inset-0 w-full h-full z-0" />
        <svg
          className="pointer-events-none absolute right-0 top-16 w-[460px] h-[460px] text-[#E23D55]/12 hidden lg:block z-0"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <path d="M84 10H116V84H190V116H116V190H84V116H10V84H84V10Z" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left column: Horizontal editorial glide + protective dark vignette */}
            <motion.div
              initial={{ opacity: 0, x: -26 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative flex flex-col items-start"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-8 -inset-y-8 -z-10"
                style={{
                  background:
                    'radial-gradient(ellipse at 45% 48%, rgba(23, 18, 26, 0.72) 0%, rgba(23, 18, 26, 0.35) 60%, rgba(23, 18, 26, 0) 85%)',
                }}
              />
              <p className="text-sm font-medium text-[#FF8290] tracking-wide mb-4">
                {STUDIO_CONFIG.brandName} · Creative Digital Studio
              </p>

              <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[2.85rem] xl:text-[3.1rem] leading-[1.08] tracking-[-0.025em] text-white text-balance mb-6">
                Building Digital Experiences That Move Brands Forward.
              </h1>

              <p className="text-base sm:text-lg text-white/80 leading-relaxed max-w-xl mb-9">
                RED DIGITALS brings creativity and technology together to help individuals,
                businesses and growing brands build a stronger digital presence through graphic
                design, website creation, digital marketing and intelligent automation.
              </p>

              <div className="flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center gap-3.5 sm:gap-4">
                <a
                  href="/services"
                  onClick={(e) => handleLink(e, '/services')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#E23D55] hover:bg-[#c92f46] active:scale-[0.97] text-white font-semibold text-sm sm:text-base transition-all duration-150 shadow-[0_8px_24px_rgba(226,61,85,0.32)] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8290]"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-white/25 bg-white/5 hover:bg-white/10 active:scale-[0.97] text-white font-semibold text-sm sm:text-base transition-all duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Start a Project
                </a>
              </div>
            </motion.div>

            {/* Right column: 3D perspective swing-in + Enlarged RED DIGITALS Brand Identity Showcase */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, rotateY: -10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.56, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformPerspective: 1000 }}
              className="lg:col-span-6 relative flex justify-center lg:justify-end"
            >
              <TiltCard3D className="relative z-10 w-full max-w-[560px]" maxDeg={3.5}>
                <div className="rounded-2xl bg-[#221B27] p-3 border border-white/12 shadow-2xl">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-white flex items-center justify-center p-1 sm:p-1.5">
                    <img
                      src="/src/assets/images/red_digitals_logo.webp"
                      alt="RED DIGITALS — Building Digital Experiences That Move Brands Forward."
                      fetchPriority="high"
                      decoding="async"
                      className="w-full h-full object-contain scale-[1.08] mix-blend-multiply select-none"
                    />
                  </div>

                  <div className="mt-3 px-1.5 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {STUDIO_CONFIG.brandName}
                      </p>
                      <p className="text-xs text-[#FF8290]">
                        Creative Digital Studio · Design, Web &amp; Automation
                      </p>
                    </div>
                    <span
                      className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white shrink-0"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
                        <path d="M10 4H14V10H20V14H14V20H10V14H4V10H10V4Z" fill="#E23D55" />
                      </svg>
                    </span>
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION (Architectural Pop-In + Tactile Blueprint Tap Effect) */}
      <section
        data-tap-effect="blueprint"
        className="relative bg-white py-20 sm:py-24 border-b border-[#17121A]/8 overflow-hidden"
      >
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 12% 15%, rgba(226, 61, 85, 0.06), transparent 45%), radial-gradient(circle at 88% 85%, rgba(23, 18, 26, 0.04), transparent 45%)',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#E23D55] mb-2">Studio Capabilities</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#17121A] tracking-[-0.02em] text-balance">
                Six Disciplines Built to Work Together
              </h2>
            </div>
            <a
              href="/services"
              onClick={(e) => handleLink(e, '/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E23D55] hover:text-[#17121A] active:scale-[0.97] transition-all whitespace-nowrap shrink-0"
            >
              <span>View full service scope</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STUDIO_SERVICES.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, scale: 0.93 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.38, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <TiltCard3D className="h-full" maxDeg={4}>
                  <article className="group relative h-full flex flex-col justify-between rounded-2xl border border-[#17121A]/10 bg-white overflow-hidden transition-all duration-150 hover:border-[#E23D55]/45 hover:shadow-[0_14px_34px_rgba(23,18,26,0.08)]">
                    {/* Animated crimson progress sweep bar on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-[#E23D55] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 z-20"
                    />
                    <div>
                      <a
                        href={`/services#${service.id}`}
                        onClick={(e) => handleLink(e, `/services#${service.id}`)}
                        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#17121A]"
                      >
                        <img
                          src={service.image}
                          alt={service.imageAlt}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.05] group-active:scale-[0.98]"
                        />
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17121A]/55 via-transparent to-transparent"
                          aria-hidden="true"
                        />
                        <span className="absolute left-4 bottom-3 inline-flex items-center justify-center w-9 h-9 rounded-xl bg-white/95 text-[#E23D55] shadow-sm">
                          <ServiceIcon iconKey={service.iconKey} className="w-4 h-4" />
                        </span>
                        <span className="absolute right-4 bottom-3.5 font-mono-tabular text-xs font-semibold text-white/90">
                          {service.number}
                        </span>
                      </a>

                      <div className="p-6 pb-4">
                        <h3 className="font-display font-semibold text-xl text-[#17121A] mb-2.5">
                          <a
                            href={`/services#${service.id}`}
                            onClick={(e) => handleLink(e, `/services#${service.id}`)}
                            className="hover:text-[#E23D55] transition-colors"
                          >
                            {service.title}
                          </a>
                        </h3>
                        <p className="text-sm text-[#17121A]/72 leading-relaxed">
                          {service.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2">
                      <a
                        href={`/services#${service.id}`}
                        onClick={(e) => handleLink(e, `/services#${service.id}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E23D55] group-hover:text-[#17121A] transition-colors"
                      >
                        <span>Explore service</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </article>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED PORTFOLIO (Alternating Horizontal Slides + Editorial Tap Crosshair Stamp) */}
      <section
        data-tap-effect="editorial"
        className="bg-[#FFF1F2] py-20 sm:py-24 border-b border-[#E23D55]/10 overflow-hidden"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#E23D55] mb-2">Selected Explorations</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#17121A] tracking-[-0.02em] text-balance">
                Featured Concept Studies &amp; Editable Work Showcase
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#17121A]/75 leading-relaxed">
                Each entry clearly states whether it is an internal Concept Study or verified Client
                Work—no fabricated metrics or invented testimonials.
              </p>
            </div>
            <a
              href="/portfolio"
              onClick={(e) => handleLink(e, '/portfolio')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#17121A] hover:bg-[#E23D55] active:scale-[0.97] text-white text-sm font-medium transition-all whitespace-nowrap shrink-0"
            >
              <span>Browse Portfolio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {featuredProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -28 : 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: Math.min(idx * 0.06, 0.22), ease: [0.16, 1, 0.3, 1] }}
                className="h-full"
              >
                <TiltCard3D className="h-full" maxDeg={3.5}>
                  <article className="group relative h-full rounded-2xl bg-white border border-[#17121A]/10 hover:border-[#E23D55]/45 overflow-hidden flex flex-col transition-all duration-200 hover:shadow-[0_18px_40px_rgba(226,61,85,0.12)] active:scale-[0.985]">
                    {/* Crisp corner aperture brackets that snap visible on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-3 w-4 h-4 border-l-2 border-t-2 border-white/90 opacity-0 group-hover:opacity-100 -translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200 z-20"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-3 w-4 h-4 border-r-2 border-t-2 border-white/90 opacity-0 group-hover:opacity-100 translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-200 z-20"
                    />
                    <a
                      href={`/portfolio/${project.slug}`}
                      onClick={(e) => handleLink(e, `/portfolio/${project.slug}`)}
                      className="relative block aspect-[16/10] w-full overflow-hidden bg-[#17121A]"
                    >
                      <ProjectArtwork
                        project={project}
                        className="transition-transform duration-500 group-hover:scale-[1.06] group-active:scale-[0.98]"
                      />
                    </a>
                    <div className="p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#17121A]/60 mb-2.5">
                          <span className="font-medium text-[#E23D55]">{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.classificationLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular">{project.year}</span>
                        </div>
                        <h3 className="font-display font-semibold text-xl text-[#17121A] mb-2.5">
                          <a
                            href={`/portfolio/${project.slug}`}
                            onClick={(e) => handleLink(e, `/portfolio/${project.slug}`)}
                            className="hover:text-[#E23D55] transition-colors"
                          >
                            {project.title}
                          </a>
                        </h3>
                        <p className="text-sm text-[#17121A]/75 leading-relaxed mb-5">
                          {project.summary}
                        </p>
                      </div>

                      <a
                        href={`/portfolio/${project.slug}`}
                        onClick={(e) => handleLink(e, `/portfolio/${project.slug}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17121A] group-hover:text-[#E23D55] transition-colors"
                      >
                        <span>View case details</span>
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1.5"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </article>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT INTRODUCTION (Opposing split glide + gentle tilted photo settle) */}
      <section className="bg-white py-20 sm:py-24 border-b border-[#17121A]/8 overflow-hidden">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 space-y-5"
            >
              <div>
                <p className="text-sm font-medium text-[#E23D55] mb-2">About RED DIGITALS</p>
                <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#17121A] tracking-[-0.02em] text-balance">
                  Creativity Meets Technology.
                </h2>
              </div>

              <p className="text-base sm:text-lg text-[#17121A]/85 leading-relaxed">
                RED DIGITALS is a creative digital studio built at the intersection of visual
                design, modern web engineering, strategic digital marketing, and intelligent
                workflow automation.
              </p>
              <p className="text-base text-[#17121A]/72 leading-relaxed">
                Instead of splitting brand identity, website creation, campaigns, and back-office
                automation across disconnected vendors, we craft cohesive digital systems where
                every touchpoint feels intentional and works reliably behind the scenes.
              </p>
              <div className="pt-2">
                <a
                  href="/about"
                  onClick={(e) => handleLink(e, '/about')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#17121A]/15 bg-white hover:border-[#E23D55] active:scale-[0.97] text-sm font-semibold text-[#17121A] hover:text-[#E23D55] transition-all"
                >
                  <span>Read Our Mission &amp; Values</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 28, rotate: 1.5 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <TiltCard3D maxDeg={3}>
                <div className="rounded-2xl bg-[#17121A] p-3 border border-[#17121A]/15 shadow-lg">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#221B27]">
                    <img
                      src="/src/assets/images/studio_about_collab_1796726447495.webp"
                      alt="RED DIGITALS dual-display studio desk showcasing brand identity and web systems in warm daylight"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 px-1.5 text-xs text-white/75">
                    Design craft and modern technical systems united under one studio roof.
                  </p>
                </div>
              </TiltCard3D>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE US (3D Perspective Card Pitch-Up + Sparks Tap Effect) */}
      <section data-tap-effect="sparks" className="bg-[#17121A] text-white py-20 sm:py-24 overflow-hidden">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-[#FF8290] mb-2">Studio Standards</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-[-0.02em] text-balance">
              Why Brands Work With RED DIGITALS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, rotateX: 16, scale: 0.95 }}
                whileInView={{ opacity: 1, rotateX: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, delay: Math.min(idx * 0.06, 0.25), ease: [0.16, 1, 0.3, 1] }}
                style={{ transformPerspective: 900 }}
                className="h-full"
              >
                <TiltCard3D className="h-full" maxDeg={4}>
                  <div className="group h-full rounded-2xl bg-[#221B27] border border-white/10 hover:border-[#FF8290]/45 p-7 flex flex-col justify-between transition-all duration-200 hover:bg-[#271F2D]">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <span className="font-mono-tabular text-xs font-medium text-[#FF8290]">
                          {item.number}
                        </span>
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#E23D55]/15 group-hover:bg-[#E23D55] transition-colors">
                          <Check className="w-3.5 h-3.5 text-[#E23D55] group-hover:text-white transition-colors" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="font-display font-semibold text-xl text-white mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-white/75 leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WORKING PROCESS (5 Steps with Animated Timeline Beam + Blueprint Tap Effect) */}
      <section
        data-tap-effect="blueprint"
        className="relative bg-white py-20 sm:py-24 border-b border-[#17121A]/8 overflow-hidden"
      >
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 80% 20%, rgba(226, 61, 85, 0.07), transparent 45%)',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-[#E23D55] mb-2">How We Work</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#17121A] tracking-[-0.02em] text-balance">
              A Clear Five-Step Studio Process
            </h2>
          </div>

          <div className="relative">
            {/* Desktop timeline connector beam animating across steps */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block absolute top-11 left-8 right-8 h-[2px] bg-gradient-to-r from-[#E23D55]/30 via-[#E23D55]/65 to-[#E23D55]/30 origin-left pointer-events-none"
            />

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {WORKING_PROCESS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    type: 'spring',
                    stiffness: 240,
                    damping: 22,
                    delay: Math.min(idx * 0.08, 0.32),
                  }}
                  className="h-full"
                >
                  <TiltCard3D className="h-full" maxDeg={4}>
                    <div className="group h-full rounded-2xl border border-[#17121A]/10 hover:border-[#E23D55]/45 bg-white p-6 flex flex-col transition-all duration-200 hover:shadow-[0_12px_30px_rgba(226,61,85,0.08)]">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#FFF1F2] group-hover:bg-[#E23D55] font-mono-tabular text-xs font-semibold text-[#E23D55] group-hover:text-white mb-4 transition-colors">
                        {item.step}
                      </span>
                      <h3 className="font-display font-semibold text-lg text-[#17121A] mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#17121A]/75 leading-relaxed">{item.description}</p>
                    </div>
                  </TiltCard3D>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CALL TO ACTION (Ember Glow + Fire Sparks Backdrop) */}
      <section
        data-tap-effect="sparks"
        className="relative overflow-hidden bg-[#17121A] text-white py-20 sm:py-24"
      >
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 50% 100%, rgba(226, 61, 85, 0.28), transparent 60%)',
          }}
        />
        <HeroFireSparks className="z-0" density="subtle" />
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 mx-auto max-w-4xl px-6 text-center"
        >
          <p className="text-sm font-medium text-[#FF8290] mb-3">Ready When You Are</p>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-[-0.025em] text-balance mb-6">
            Have an Idea? Let&apos;s Bring It to Life.
          </h2>
          <p className="text-base sm:text-lg text-white/75 max-w-2xl mx-auto leading-relaxed mb-9">
            Share what you are building—whether it is a brand identity, a custom website, a launch
            campaign, or a connected automation workflow.
          </p>
          <a
            href="/contact"
            onClick={(e) => handleLink(e, '/contact')}
            className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#E23D55] hover:bg-[#c92f46] active:scale-[0.97] text-white font-medium text-base transition-all shadow-[0_10px_30px_rgba(226,61,85,0.3)] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8290]"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>
      </section>
    </div>
  );
};
