import React, { useState } from 'react';
import type { PortfolioProject } from '../utils/portfolioFilter';

interface ProjectArtworkProps {
  project: PortfolioProject;
  className?: string;
}

/**
 * Renders generated photography with zero-broken-image CSS fallback, or
 * a bespoke architectural inline SVG composition for secondary portfolio slots.
 */
export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({ project, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.image && !imgFailed) {
    return (
      <img
        src={project.image}
        alt={`${project.title} — ${project.category}`}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (project.svgTheme === 'email') {
    return (
      <div
        className={`w-full h-full bg-[#17121A] flex items-center justify-center p-8 relative overflow-hidden ${className}`}
      >
        <svg viewBox="0 0 400 300" className="w-full h-full max-w-[340px]" aria-hidden="true">
          <rect x="30" y="24" width="340" height="252" rx="14" fill="#221B27" stroke="#FFFFFF" strokeOpacity="0.12" />
          <rect x="54" y="48" width="120" height="10" rx="5" fill="#E23D55" />
          <rect x="54" y="72" width="292" height="14" rx="4" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="54" y="96" width="220" height="10" rx="4" fill="#FFFFFF" fillOpacity="0.35" />
          <rect x="54" y="128" width="136" height="86" rx="8" fill="#FFF1F2" fillOpacity="0.08" stroke="#FF8290" strokeOpacity="0.35" />
          <rect x="210" y="128" width="136" height="86" rx="8" fill="#FFF1F2" fillOpacity="0.08" stroke="#FFFFFF" strokeOpacity="0.15" />
          <path d="M115 153H129V165H141V179H129V191H115V179H103V165H115V153Z" fill="#E23D55" />
          <rect x="228" y="148" width="90" height="8" rx="4" fill="#FF8290" />
          <rect x="228" y="166" width="100" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.4" />
          <rect x="228" y="180" width="76" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.4" />
          <rect x="54" y="232" width="120" height="24" rx="6" fill="#E23D55" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-[#FFF1F2] flex flex-col items-center justify-center p-8 border border-[#E23D55]/15 relative overflow-hidden ${className}`}
    >
      <svg viewBox="0 0 360 260" className="w-full h-full max-w-[300px]" aria-hidden="true">
        <rect x="20" y="20" width="320" height="220" rx="12" fill="#FFFFFF" stroke="#17121A" strokeOpacity="0.12" strokeDasharray="6 6" />
        <path d="M170 66H190V116H240V136H190V186H170V136H120V116H170V66Z" fill="#E23D55" fillOpacity="0.18" />
        <rect x="164" y="110" width="32" height="32" rx="6" fill="#E23D55" />
        <line x1="172" y1="126" x2="188" y2="126" stroke="#FFFFFF" strokeWidth="2.5" />
        <line x1="180" y1="118" x2="180" y2="134" stroke="#FFFFFF" strokeWidth="2.5" />
        <rect x="90" y="204" width="180" height="8" rx="4" fill="#17121A" fillOpacity="0.14" />
      </svg>
      <span className="mt-2 text-xs font-medium text-[#17121A]/70 text-center">
        {project.isPlaceholderSlot ? 'Editable Client Case Study Slot' : project.category}
      </span>
    </div>
  );
};
