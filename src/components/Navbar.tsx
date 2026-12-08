import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppPage } from '../utils/router';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentPage: AppPage;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS: Array<{ label: string; path: string; page: AppPage }> = [
  { label: 'Home', path: '/', page: 'home' },
  { label: 'About', path: '/about', page: 'about' },
  { label: 'Services', path: '/services', page: 'services' },
  { label: 'Portfolio', path: '/portfolio', page: 'portfolio' },
  { label: 'Contact', path: '/contact', page: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="fixed top-4 inset-x-0 z-40 px-4 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <div className="flex items-center justify-between gap-8 rounded-3xl bg-white px-5 sm:px-7 py-3.5 border border-[#17121A]/10 shadow-[0_8px_30px_rgba(23,18,26,0.08)]">
          {/* Zone 1: Brand wordmark + RD white-ground emblem */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E23D55] rounded-lg"
            aria-label="RED DIGITALS Home"
          >
            <BrandLogo variant="compact" />
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentPage === item.page ||
                (item.page === 'portfolio' && currentPage === 'project-detail');
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E23D55] rounded-sm ${
                    isActive
                      ? 'text-[#E23D55] border-[#E23D55]'
                      : 'text-[#17121A]/80 border-transparent hover:text-[#17121A] hover:border-[#E23D55]/40'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA + mobile drawer toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#E23D55] hover:bg-[#c92f46] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#17121A]"
            >
              Start a Project
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-studio-nav"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#17121A]/15 text-[#17121A] hover:bg-[#FFF1F2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E23D55]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileOpen && (
          <nav
            id="mobile-studio-nav"
            aria-label="Mobile Navigation"
            className="mt-2 md:hidden rounded-2xl bg-white border border-[#17121A]/12 shadow-xl p-4 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                currentPage === item.page ||
                (item.page === 'portfolio' && currentPage === 'project-detail');
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FFF1F2] text-[#E23D55]'
                      : 'text-[#17121A] hover:bg-[#FFF1F2]/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="mt-2 inline-flex items-center justify-center px-4 py-3 text-base font-medium text-white bg-[#E23D55] hover:bg-[#c92f46] rounded-xl transition-colors"
            >
              Start a Project
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};
