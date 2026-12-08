import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#17121A] text-white border-t border-white/10">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="md:col-span-5 flex flex-col items-start gap-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8290] rounded-xl"
              aria-label="RED DIGITALS Home"
            >
              <BrandLogo variant="primary" />
            </a>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {STUDIO_CONFIG.tagline} A hybrid personal brand and creative digital studio bringing
              design, web engineering, marketing, and automation together.
            </p>
            <p className="text-xs text-white/50">
              {STUDIO_CONFIG.contact.location}
            </p>
          </div>

          {/* Studio Links */}
          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white mb-4">Studio</h2>
            <ul className="space-y-3 text-sm text-white/75">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-[#FF8290] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-[#FF8290] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/services" onClick={(e) => handleLink(e, '/services')} className="hover:text-[#FF8290] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="/portfolio" onClick={(e) => handleLink(e, '/portfolio')} className="hover:text-[#FF8290] transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="hover:text-[#FF8290] transition-colors">
                  Start a Project
                </a>
              </li>
              <li>
                <a href="/privacy" onClick={(e) => handleLink(e, '/privacy')} className="hover:text-[#FF8290] transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Editable Social Placeholders */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-white mb-4">Connect</h2>
            <div className="space-y-3 text-sm">
              <div>
                <span className="block text-xs text-white/50 mb-0.5">Business Email (Editable)</span>
                <a
                  href={`mailto:${STUDIO_CONFIG.contact.businessEmail}`}
                  className="text-white/90 hover:text-[#FF8290] transition-colors break-all"
                >
                  {STUDIO_CONFIG.contact.businessEmail}
                </a>
              </div>
              <div>
                <span className="block text-xs text-white/50 mb-0.5">WhatsApp (Editable)</span>
                <a
                  href={STUDIO_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-white/90 hover:text-[#FF8290] transition-colors"
                >
                  <span>{STUDIO_CONFIG.contact.whatsappDisplay}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="pt-2">
                <span className="block text-xs text-white/50 mb-2">Social Channels (Editable)</span>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  {STUDIO_CONFIG.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/75 hover:text-[#FF8290] transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/55">
          <p>© {new Date().getFullYear()} {STUDIO_CONFIG.brandName}. All rights reserved.</p>
          <a
            href="/privacy"
            onClick={(e) => handleLink(e, '/privacy')}
            className="hover:text-white transition-colors"
          >
            Privacy Policy & Editable Placeholders
          </a>
        </div>
      </div>
    </footer>
  );
};
