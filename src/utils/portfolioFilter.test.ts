import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterPortfolioProjects,
  findProjectBySlug,
  getPortfolioCounts,
  type PortfolioProject,
} from './portfolioFilter';

const SAMPLE_PROJECTS: PortfolioProject[] = [
  {
    slug: 'kestrel-identity-concept',
    title: 'Kestrel Identity System',
    category: 'Graphic Design & Branding',
    classification: 'concept',
    classificationLabel: 'Concept Study',
    year: '2026',
    summary: 'Editorial identity exploration.',
    overview: 'Overview',
    challenge: 'Challenge',
    approach: 'Approach',
    deliverables: ['Brand Guidelines'],
    stackOrTools: ['Figma'],
    featured: true,
  },
  {
    slug: 'client-web-slot',
    title: 'Client Web Launch',
    category: 'Website Design & Creation',
    classification: 'client',
    classificationLabel: 'Client Work (Placeholder)',
    year: '2026',
    summary: 'Editable client slot.',
    overview: 'Overview',
    challenge: 'Challenge',
    approach: 'Approach',
    deliverables: ['Responsive Website'],
    stackOrTools: ['React'],
    featured: true,
    isPlaceholderSlot: true,
  },
  {
    slug: 'ops-flow-concept',
    title: 'Modular Lead Triage',
    category: 'Workflow Automation',
    classification: 'concept',
    classificationLabel: 'Concept Study',
    year: '2026',
    summary: 'Automation blueprint.',
    overview: 'Overview',
    challenge: 'Challenge',
    approach: 'Approach',
    deliverables: ['Workflow Map'],
    stackOrTools: ['TypeScript'],
    featured: false,
  },
];

test('filterPortfolioProjects filters by classification and category accurately', () => {
  assert.equal(filterPortfolioProjects(SAMPLE_PROJECTS, 'all', 'all').length, 3);
  assert.equal(filterPortfolioProjects(SAMPLE_PROJECTS, 'concept', 'all').length, 2);
  assert.equal(filterPortfolioProjects(SAMPLE_PROJECTS, 'client', 'all').length, 1);
  assert.equal(
    filterPortfolioProjects(SAMPLE_PROJECTS, 'concept', 'Workflow Automation')[0]?.slug,
    'ops-flow-concept'
  );
  assert.equal(
    filterPortfolioProjects(SAMPLE_PROJECTS, 'client', 'Workflow Automation').length,
    0
  );
});

test('getPortfolioCounts tallies concept studies vs client work separately', () => {
  assert.deepEqual(getPortfolioCounts(SAMPLE_PROJECTS), {
    total: 3,
    concept: 2,
    client: 1,
  });
});

test('findProjectBySlug returns exact project or undefined', () => {
  assert.equal(findProjectBySlug(SAMPLE_PROJECTS, 'client-web-slot')?.title, 'Client Web Launch');
  assert.equal(findProjectBySlug(SAMPLE_PROJECTS, 'nonexistent'), undefined);
});
