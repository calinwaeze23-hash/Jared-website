import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import {
  filterPortfolioProjects,
  getPortfolioCounts,
  type CategoryFilter,
  type ClassificationFilter,
  type ServiceDiscipline,
} from '../utils/portfolioFilter';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { StudioScene3D } from '../components/StudioScene3D';
import { TiltCard3D } from '../components/TiltCard3D';

interface PortfolioPageProps {
  onNavigate: (path: string) => void;
}

const DISCIPLINES: ServiceDiscipline[] = [
  'Graphic Design & Branding',
  'Website Design & Creation',
  'Email Marketing',
  'AI Content Creation',
  'Digital Marketing',
  'Workflow Automation',
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({ onNavigate }) => {
  const [classification, setClassification] = useState<ClassificationFilter>('all');
  const [category, setCategory] = useState<CategoryFilter>('all');

  const counts = getPortfolioCounts(PORTFOLIO_PROJECTS);
  const filtered = filterPortfolioProjects(PORTFOLIO_PROJECTS, classification, category);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="pt-28 sm:pt-32">
      {/* Header + 3D Exhibition Showcase */}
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
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <p className="text-sm font-medium text-[#FF8290] mb-3">Portfolio &amp; Case Studies</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-[-0.025em] text-balance max-w-3xl mb-5">
                Transparent Showcase of Concept Studies &amp; Studio Work.
              </h1>
              <p className="text-base sm:text-lg text-white/78 max-w-2xl leading-relaxed">
                We clearly separate self-initiated Concept Studies from verified Client Work. Every
                placeholder slot is structured for simple replacement in{' '}
                <code className="font-mono-tabular text-sm text-[#FF8290]">src/data/portfolio.ts</code>.
              </p>
            </motion.div>
            <div className="lg:col-span-4 flex items-center justify-center">
              <div className="w-full h-52 sm:h-64 lg:h-72 relative">
                <StudioScene3D page="portfolio" className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Controls & Grid */}
      <section data-tap-effect="editorial" className="bg-white py-14 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-6xl px-6">
          {/* Interactive Classification & Discipline Filters */}
          <div className="flex flex-col gap-5 pb-10 mb-10 border-b border-[#17121A]/10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div
                role="group"
                aria-label="Filter by work classification"
                className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#FFF1F2]/70 border border-[#E23D55]/15"
              >
                <button
                  type="button"
                  onClick={() => setClassification('all')}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 active:scale-[0.96] whitespace-nowrap ${
                    classification === 'all'
                      ? 'bg-[#17121A] text-white'
                      : 'text-[#17121A]/75 hover:text-[#17121A] hover:bg-[#FFF1F2]/60'
                  }`}
                >
                  All Work ({counts.total})
                </button>
                <button
                  type="button"
                  onClick={() => setClassification('concept')}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 active:scale-[0.96] whitespace-nowrap ${
                    classification === 'concept'
                      ? 'bg-[#E23D55] text-white'
                      : 'text-[#17121A]/75 hover:text-[#17121A] hover:bg-[#FFF1F2]/60'
                  }`}
                >
                  Concept Projects ({counts.concept})
                </button>
                <button
                  type="button"
                  onClick={() => setClassification('client')}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 active:scale-[0.96] whitespace-nowrap ${
                    classification === 'client'
                      ? 'bg-[#E23D55] text-white'
                      : 'text-[#17121A]/75 hover:text-[#17121A] hover:bg-[#FFF1F2]/60'
                  }`}
                >
                  Client Work ({counts.client})
                </button>
              </div>

              <span className="text-xs font-mono-tabular text-[#17121A]/60">
                Showing {filtered.length} of {counts.total} entries
              </span>
            </div>

            {/* Category filter row */}
            <div
              role="group"
              aria-label="Filter by service category"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                onClick={() => setCategory('all')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all duration-150 active:scale-[0.96] whitespace-nowrap ${
                  category === 'all'
                    ? 'border-[#17121A] bg-[#17121A] text-white'
                    : 'border-[#17121A]/15 bg-white text-[#17121A]/75 hover:border-[#E23D55]'
                }`}
              >
                All Categories
              </button>
              {DISCIPLINES.map((disc) => (
                <button
                  key={disc}
                  type="button"
                  onClick={() => setCategory(disc)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all duration-150 active:scale-[0.96] whitespace-nowrap ${
                    category === disc
                      ? 'border-[#E23D55] bg-[#E23D55] text-white'
                      : 'border-[#17121A]/15 bg-white text-[#17121A]/75 hover:border-[#E23D55]'
                  }`}
                >
                  {disc}
                </button>
              ))}
            </div>
          </div>

          {/* Results Grid or Honest Empty State */}
          {filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-[#17121A]/12 bg-white p-12 text-center shadow-sm"
            >
              <h2 className="font-display font-semibold text-xl text-[#17121A] mb-2">
                No projects match this filter combination
              </h2>
              <p className="text-sm text-[#17121A]/70 mb-6">
                Try switching back to All Work or All Categories to inspect all concept studies and
                editable client templates.
              </p>
              <button
                type="button"
                onClick={() => {
                  setClassification('all');
                  setCategory('all');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#17121A] text-white text-sm font-medium hover:bg-[#E23D55] active:scale-[0.97] transition-all"
              >
                Reset Filters
              </button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filtered.map((project, idx) => (
                <motion.div
                  key={`${classification}-${category}-${project.slug}`}
                  initial={{ opacity: 0, scale: 0.94, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                  transition={{
                    duration: 0.38,
                    delay: Math.min(idx * 0.05, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="h-full"
                >
                  <TiltCard3D className="h-full" maxDeg={3.5}>
                    <article className="group relative h-full rounded-2xl border border-[#17121A]/10 hover:border-[#E23D55]/45 bg-white overflow-hidden flex flex-col transition-all duration-200 hover:shadow-[0_18px_38px_rgba(226,61,85,0.12)] active:scale-[0.985]">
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
                        <div
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17121A]/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                          aria-hidden="true"
                        />
                      </a>

                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#17121A]/60 mb-2">
                            <span className="font-semibold text-[#E23D55]">{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.classificationLabel}</span>
                          </div>

                          <h2 className="font-display font-semibold text-lg text-[#17121A] mb-2">
                            <a
                              href={`/portfolio/${project.slug}`}
                              onClick={(e) => handleLink(e, `/portfolio/${project.slug}`)}
                              className="hover:text-[#E23D55] transition-colors"
                            >
                              {project.title}
                            </a>
                          </h2>

                          <p className="text-sm text-[#17121A]/75 leading-relaxed mb-5">
                            {project.summary}
                          </p>
                        </div>

                        <a
                          href={`/portfolio/${project.slug}`}
                          onClick={(e) => handleLink(e, `/portfolio/${project.slug}`)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#17121A] group-hover:text-[#E23D55] transition-colors"
                        >
                          <span>Open Project Details</span>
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
          )}
        </div>
      </section>
    </div>
  );
};
