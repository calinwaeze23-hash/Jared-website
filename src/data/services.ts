import type { ServiceDiscipline } from '../utils/portfolioFilter';

export type ServiceIconKey =
  | 'palette'
  | 'globe'
  | 'mail'
  | 'sparkles'
  | 'megaphone'
  | 'workflow';

export interface StudioService {
  id: string;
  number: string;
  title: ServiceDiscipline;
  iconKey: ServiceIconKey;
  image: string;
  imageAlt: string;
  shortDescription: string;
  intro: string;
  includes: string[];
  idealFor: string;
  ctaLabel: string;
}

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'graphic-design-branding',
    number: '01',
    title: 'Graphic Design & Branding',
    iconKey: 'palette',
    image: '/src/assets/images/studio_graphic_design_ddc4dd9e.webp',
    imageAlt:
      'Sunlit walnut graphic design desk with crimson geometric brand artwork on monitor, colour swatches, and logo sketchpad',
    shortDescription:
      'Distinctive visual identities, logo systems, typography direction, and brand guidelines built for clarity and recognition.',
    intro:
      'A strong brand does more than look sharp—it communicates trust before a single word is read. We shape visual systems that stay consistent across print, digital products, and social channels.',
    includes: [
      'Custom logo systems, monograms, and responsive brand marks',
      'Colour palettes, typographic hierarchy, and visual direction',
      'Comprehensive brand guidelines for internal teams and partners',
      'Social media templates, pitch decks, and marketing collateral',
    ],
    idealFor: 'New ventures, personal brands, and growing companies ready for a cohesive identity.',
    ctaLabel: 'Start a Branding Project',
  },
  {
    id: 'website-design-creation',
    number: '02',
    title: 'Website Design & Creation',
    iconKey: 'globe',
    image: '/src/assets/images/studio_web_design_1796726443112.webp',
    imageAlt:
      'Sunlit creative studio display showing a responsive red, white, and black web design layout beside clean frontend code and printed wireframes',
    shortDescription:
      'Fast, responsive, modern websites engineered with clean code, purposeful motion, and clear user journeys.',
    intro:
      'Your website is the core hub of your digital presence. We design and build custom responsive sites that balance editorial aesthetics with fast loading, accessibility, and clear conversion paths.',
    includes: [
      'UX architecture, wireframing, and custom responsive UI design',
      'Clean TypeScript, React, and modern web engineering',
      'SEO-ready semantic structure, fast asset loading, and WCAG contrast',
      'Validated contact forms, portfolio systems, and CMS-friendly structure',
    ],
    idealFor: 'Studios, founders, and businesses seeking a custom site instead of a generic template.',
    ctaLabel: 'Start a Website Project',
  },
  {
    id: 'email-marketing',
    number: '03',
    title: 'Email Marketing',
    iconKey: 'mail',
    image: '/src/assets/images/studio_email_marketing_1796726445113.webp',
    imageAlt:
      'Warm sunlit studio desk displaying a modular crimson and white email campaign builder synced across monitor, tablet, and smartphone',
    shortDescription:
      'Structured welcome flows, campaign templates, and lifecycle sequences designed to keep audiences engaged.',
    intro:
      'Email remains one of the highest-trust channels you own directly. We design clean, readable campaign systems and automated sequences that respect your subscribers and reinforce your brand voice.',
    includes: [
      'Responsive modular email design templates aligned to your brand',
      'Welcome, onboarding, and post-inquiry nurture sequences',
      'Audience segmentation strategy and list hygiene setup',
      'Clear copywriting frameworks and campaign calendar structure',
    ],
    idealFor: 'Brands wanting reliable direct communication without noisy spam tactics.',
    ctaLabel: 'Plan Email Marketing',
  },
  {
    id: 'ai-content-creation',
    number: '04',
    title: 'AI Content Creation',
    iconKey: 'sparkles',
    image: '/src/assets/images/studio_ai_content_1796726444469.webp',
    imageAlt:
      'Sunlit creative studio workspace displaying AI content prompt blocks, editorial copy cards, and visual moodboards with brand voice checklist',
    shortDescription:
      'Human-directed AI workflows for consistent copy, visual concepts, and editorial production at studio quality.',
    intro:
      'Technology works best when guided by strong creative direction. We build practical AI-assisted content pipelines that help your brand produce structured campaigns, visual concepts, and on-brand messaging faster—without losing authenticity.',
    includes: [
      'Custom brand voice prompts and editorial style guardrails',
      'Visual concept exploration and campaign asset ideation',
      'Structured content repurposing systems across web and social formats',
      'Human-in-the-loop quality review checklists before publishing',
    ],
    idealFor: 'Lean teams and creators scaling consistent output without sacrificing brand standards.',
    ctaLabel: 'Explore AI Content Systems',
  },
  {
    id: 'digital-marketing',
    number: '05',
    title: 'Digital Marketing',
    iconKey: 'megaphone',
    image: '/src/assets/images/studio_digital_marketing_1796726445961.webp',
    imageAlt:
      'Sunlit studio workspace showing a product launch campaign landing page, multi-channel timeline, and social grid preview on tablet',
    shortDescription:
      'Goal-focused campaign strategy, landing experiences, and channel alignment that turn attention into meaningful action.',
    intro:
      'Visibility without direction wastes budget. We align messaging, landing pages, search readiness, and social campaigns so every touchpoint leads prospective clients cleanly toward working with you.',
    includes: [
      'Digital channel audit and clear positioning strategy',
      'Campaign landing pages built around a single clear objective',
      'Content calendars and launch rollout planning',
      'Tracking setup recommendations for transparent measurement',
    ],
    idealFor: 'Businesses launching new offers or strengthening consistent inbound visibility.',
    ctaLabel: 'Build a Campaign Strategy',
  },
  {
    id: 'workflow-automation',
    number: '06',
    title: 'Workflow Automation',
    iconKey: 'workflow',
    image: '/src/assets/images/studio_workflow_automation_1796726446212.webp',
    imageAlt:
      'Sunlit studio workstation displaying a dark node-based workflow automation pipeline, client onboarding checklist, and printed architecture diagrams',
    shortDescription:
      'Connected digital systems that eliminate repetitive manual tasks between forms, CRM tools, and team notifications.',
    intro:
      'Behind every smooth client experience is an organized operational backbone. We connect your website forms, email tools, project trackers, and internal notifications so leads and deliverables move cleanly without manual copy-pasting.',
    includes: [
      'Lead capture routing from web forms to CRM, Notion, or spreadsheets',
      'Automated client onboarding checklists and notification triggers',
      'API and webhook integrations tailored to your existing stack',
      'Clear system documentation so your team owns every workflow',
    ],
    idealFor: 'Service businesses and founders losing hours each week to repetitive admin work.',
    ctaLabel: 'Automate Your Workflow',
  },
];
