export type ProjectClassification = 'concept' | 'client';

export type ServiceDiscipline =
  | 'Graphic Design & Branding'
  | 'Website Design & Creation'
  | 'Email Marketing'
  | 'AI Content Creation'
  | 'Digital Marketing'
  | 'Workflow Automation';

export interface PortfolioProject {
  slug: string;
  title: string;
  category: ServiceDiscipline;
  classification: ProjectClassification;
  classificationLabel: string;
  year: string;
  summary: string;
  image?: string;
  svgTheme?: 'email' | 'ai-content';
  isPlaceholderSlot?: boolean;
  overview: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  stackOrTools: string[];
  featured: boolean;
}

export type ClassificationFilter = 'all' | ProjectClassification;
export type CategoryFilter = 'all' | ServiceDiscipline;

export function filterPortfolioProjects(
  projects: readonly PortfolioProject[],
  classificationFilter: ClassificationFilter,
  categoryFilter: CategoryFilter
): PortfolioProject[] {
  return projects.filter((project) => {
    const matchesClassification =
      classificationFilter === 'all' || project.classification === classificationFilter;
    const matchesCategory = categoryFilter === 'all' || project.category === categoryFilter;
    return matchesClassification && matchesCategory;
  });
}

export function getPortfolioCounts(projects: readonly PortfolioProject[]): {
  total: number;
  concept: number;
  client: number;
} {
  let concept = 0;
  let client = 0;
  for (const project of projects) {
    if (project.classification === 'concept') {
      concept += 1;
    } else if (project.classification === 'client') {
      client += 1;
    }
  }
  return {
    total: projects.length,
    concept,
    client,
  };
}

export function findProjectBySlug(
  projects: readonly PortfolioProject[],
  slug: string | undefined
): PortfolioProject | undefined {
  if (!slug) {
    return undefined;
  }
  return projects.find((project) => project.slug === slug);
}
