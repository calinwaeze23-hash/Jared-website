import React from 'react';

interface BrandLogoProps {
  /**
   * "primary" renders the full white-ground REDS DIGITALS lockup with tagline.
   * "compact" renders the cropped emblem + wordmark lockup sized for the navbar.
   */
  variant?: 'primary' | 'compact';
  className?: string;
}

/**
 * Official RED DIGITALS brand logo lockups.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'compact', className = '' }) => {
  if (variant === 'primary') {
    return (
      <span
        className={`inline-flex items-center justify-center bg-white px-3 py-2 rounded-xl border border-[#17121A]/10 shadow-sm shrink-0 ${className}`}
      >
        <img
          src="/src/assets/images/red_digitals_logo.webp"
          alt="RED DIGITALS — Building Digital Experiences That Move Brands Forward."
          decoding="async"
          className="h-24 sm:h-28 w-auto object-contain select-none mix-blend-multiply"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center shrink-0 ${className}`}>
      <img
        src="/src/assets/images/red_digitals_logo_nav.webp"
        alt="RED DIGITALS"
        fetchPriority="high"
        decoding="async"
        className="h-10 sm:h-12 w-auto object-contain select-none mix-blend-multiply"
      />
    </span>
  );
};
