import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { findProjectBySlug } from '../utils/portfolioFilter';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { StudioScene3D } from '../components/StudioScene3D';
import { TiltCard3D } from '../components/TiltCard3D';

interface ProjectDetailPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ slug, onNavigate }) => {
  const project = findProjectBySlug(PORTFOLIO_PROJECTS, slug);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  if (!project) {
    return (
      <div className="pt-36 pb-24 bg-white">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h1 className="font-display font-bold text-3xl text-[#17121A] mb-4">
            Project Not Found
          </h1>
          <p className="text-base text-[#17121A]/70 mb-8">
            The project entry you requested could not be found in the portfolio index.
          </p>
          <a
            href="/portfolio"
            onClick={(e) => handleLink(e, '/portfolio')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#17121A] text-white text-sm font-semibold hover:bg-[#E23D55] active:scale-[0.97] transition-all"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div data-tap-effect="editorial" className="pt-28 sm:pt-32 bg-white overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        <a
          href="/portfolio"
          onClick={(e) => handleLink(e, '/portfolio')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#17121A]/75 hover:text-[#E23D55] active:scale-[0.97] transition-all mb-8"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to All Projects</span>
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8"
          >
            {/* Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-2.5 text-sm text-[#17121A]/65 mb-4">
              <span className="font-semibold text-[#E23D55]">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#17121A]">{project.classificationLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{project.year}</span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-5xl text-[#17121A] tracking-[-0.025em] text-balance mb-6">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-[#17121A]/78 leading-relaxed max-w-3xl">
              {project.summary}
            </p>
          </motion.div>

          <div className="lg:col-span-4">
            <div className="relative rounded-2xl bg-[#17121A] border border-[#17121A]/10 h-52 sm:h-60 overflow-hidden flex items-center justify-center shadow-lg">
              <div
                className="pointer-events-none absolute inset-0"
                aria-hidden="true"
                style={{
                  background:
                    'radial-gradient(circle at 50% 50%, rgba(226, 61, 85, 0.22), transparent 68%)',
                }}
              />
              <StudioScene3D page="project-detail" className="w-full h-full relative z-10" />
            </div>
          </div>
        </div>

        {/* Hero Project Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.48, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <TiltCard3D maxDeg={2.5}>
            <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-[#17121A]/12 bg-[#17121A] shadow-[0_14px_36px_rgba(23,18,26,0.08)]">
              <ProjectArtwork project={project} />
            </div>
          </TiltCard3D>
        </motion.div>

        {/* Project Transparency Note */}
        <div className="rounded-2xl bg-[#FFF1F2]/70 border border-[#E23D55]/15 p-6 mb-10">
          <p className="text-sm text-[#17121A]/85 leading-relaxed">
            <strong className="font-semibold text-[#E23D55]">Classification Note:</strong>{' '}
            {project.classification === 'concept'
              ? 'This entry is a self-initiated Concept Study created by RED DIGITALS to demonstrate design systems, engineering quality, and creative direction without inventing third-party client results.'
              : 'This entry is an editable Client Work template slot in src/data/portfolio.ts. Replace the placeholder copy and image with verified, client-approved case study information.'}
          </p>
        </div>

        {/* Structured Details */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-14 border-b border-[#17121A]/10">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-7 space-y-6"
          >
            <div className="rounded-2xl border border-[#17121A]/10 bg-white p-7 sm:p-8">
              <h2 className="font-display font-semibold text-xl text-[#17121A] mb-2.5">
                Overview
              </h2>
              <p className="text-base text-[#17121A]/78 leading-relaxed">{project.overview}</p>
            </div>

            <div className="rounded-2xl border border-[#17121A]/10 bg-white p-7 sm:p-8">
              <h2 className="font-display font-semibold text-xl text-[#17121A] mb-2.5">
                Challenge
              </h2>
              <p className="text-base text-[#17121A]/78 leading-relaxed">{project.challenge}</p>
            </div>

            <div className="rounded-2xl border border-[#17121A]/10 bg-white p-7 sm:p-8">
              <h2 className="font-display font-semibold text-xl text-[#17121A] mb-2.5">
                Studio Approach
              </h2>
              <p className="text-base text-[#17121A]/78 leading-relaxed">{project.approach}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.42, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-5 space-y-6"
          >
            <TiltCard3D maxDeg={2.5}>
              <div className="rounded-2xl border border-[#17121A]/10 hover:border-[#E23D55]/35 p-6 bg-white transition-colors">
                <h2 className="font-display font-semibold text-base text-[#17121A] mb-4">
                  Key Deliverables
                </h2>
                <ul className="space-y-3">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#17121A]/80">
                      <Check className="w-4 h-4 text-[#E23D55] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltCard3D>

            <TiltCard3D maxDeg={2.5}>
              <div className="rounded-2xl border border-[#17121A]/10 hover:border-[#E23D55]/35 p-6 bg-[#FFF1F2]/50 transition-colors">
                <h2 className="font-display font-semibold text-base text-[#17121A] mb-3">
                  Disciplines &amp; Stack
                </h2>
                <p className="text-sm text-[#17121A]/75 leading-relaxed">
                  {project.stackOrTools.join(' · ')}
                </p>
              </div>
            </TiltCard3D>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <div className="pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-bold text-2xl text-[#17121A] mb-1">
              Looking for a similar outcome for your brand?
            </h2>
            <p className="text-sm text-[#17121A]/70">
              Start a conversation with RED DIGITALS tailored to {project.category}.
            </p>
          </div>
          <a
            href={`/contact?service=${encodeURIComponent(project.category)}`}
            onClick={(e) => handleLink(e, `/contact?service=${encodeURIComponent(project.category)}`)}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#E23D55] hover:bg-[#c92f46] active:scale-[0.97] text-white text-sm font-semibold transition-all whitespace-nowrap shrink-0"
          >
            <span>Start a Similar Project</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
