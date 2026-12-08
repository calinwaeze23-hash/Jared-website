/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { PORTFOLIO_PROJECTS } from './data/portfolio';
import { findProjectBySlug } from './utils/portfolioFilter';
import { getPageTitle, parseRoute, type RouteMatch } from './utils/router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { TapFeedbackLayer } from './components/TapFeedbackLayer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';

export default function App() {
  const [route, setRoute] = useState<RouteMatch>(() =>
    parseRoute(typeof window !== 'undefined' ? window.location.pathname : '/')
  );

  const navigate = useCallback((path: string) => {
    const [rawPath, hashPart] = path.split('#');
    const targetUrl = path.startsWith('/') ? path : `/${path}`;
    if (window.location.pathname + window.location.search !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    const nextRoute = parseRoute(rawPath || '/');
    setRoute(nextRoute);

    if (hashPart) {
      window.setTimeout(() => {
        const el = document.getElementById(hashPart);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const matchedProject =
      route.page === 'project-detail'
        ? findProjectBySlug(PORTFOLIO_PROJECTS, route.slug)
        : undefined;
    document.title = getPageTitle(route, matchedProject?.title);
  }, [route]);

  const renderPage = () => {
    switch (route.page) {
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'services':
        return <ServicesPage onNavigate={navigate} />;
      case 'portfolio':
        return <PortfolioPage onNavigate={navigate} />;
      case 'project-detail':
        return <ProjectDetailPage slug={route.slug} onNavigate={navigate} />;
      case 'contact':
        return <ContactPage onNavigate={navigate} />;
      case 'privacy':
        return <PrivacyPage onNavigate={navigate} />;
      case 'home':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF7F8] text-[#17121A]">
        <TapFeedbackLayer />
        <Navbar currentPage={route.page} onNavigate={navigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${route.page}-${route.slug ?? ''}`}
              initial={{ opacity: 0, y: 14, scale: 0.988 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: '50% 22%' }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
