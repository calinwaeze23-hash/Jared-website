export type AppPage =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'project-detail'
  | 'contact'
  | 'privacy';

export interface RouteMatch {
  page: AppPage;
  slug?: string;
}

export function parseRoute(pathname: string): RouteMatch {
  const clean = pathname.split('?')[0].split('#')[0].replace(/\/+$/, '') || '/';

  if (clean === '/') {
    return { page: 'home' };
  }
  if (clean === '/about') {
    return { page: 'about' };
  }
  if (clean === '/services') {
    return { page: 'services' };
  }
  if (clean === '/portfolio') {
    return { page: 'portfolio' };
  }
  if (clean.startsWith('/portfolio/')) {
    const slug = clean.slice('/portfolio/'.length).trim();
    if (slug) {
      return { page: 'project-detail', slug: decodeURIComponent(slug) };
    }
    return { page: 'portfolio' };
  }
  if (clean === '/contact') {
    return { page: 'contact' };
  }
  if (clean === '/privacy') {
    return { page: 'privacy' };
  }

  return { page: 'home' };
}

export function getPageTitle(route: RouteMatch, projectTitle?: string): string {
  switch (route.page) {
    case 'about':
      return 'About — RED DIGITALS';
    case 'services':
      return 'Services — RED DIGITALS';
    case 'portfolio':
      return 'Portfolio — RED DIGITALS';
    case 'project-detail':
      return projectTitle ? `${projectTitle} — RED DIGITALS` : 'Project — RED DIGITALS';
    case 'contact':
      return 'Start a Project — RED DIGITALS';
    case 'privacy':
      return 'Privacy Policy — RED DIGITALS';
    case 'home':
    default:
      return 'RED DIGITALS — Building Digital Experiences That Move Brands Forward';
  }
}
