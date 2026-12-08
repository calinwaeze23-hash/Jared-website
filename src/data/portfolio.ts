import type { PortfolioProject } from '../utils/portfolioFilter';

/**
 * ============================================================================
 * REDS DIGITALS — PORTFOLIO & CASE STUDIES (EDITABLE PLACEHOLDERS)
 * ============================================================================
 * Note on transparency:
 * - "concept" items showcase studio craft, design systems, and technical architecture.
 * - "client" items represent commissioned work. Replace the placeholder slot below
 *   with your first verified client project, real deliverables, and authentic media.
 * - Never add fabricated client testimonials, fake brands, or invented statistics.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'kestrel-monogram-identity-study',
    title: 'Kestrel Architectural Identity',
    category: 'Graphic Design & Branding',
    classification: 'concept',
    classificationLabel: 'Concept Study',
    year: '2026',
    summary:
      'A tactile stationery, monogram, and monograph visual identity concept built around disciplined contrast and crimson foil precision.',
    image: '/src/assets/images/portfolio_kestrel_brand_1796727496587.webp',
    overview:
      'This self-initiated studio concept explores how an architectural consultancy or luxury craft brand can pair understated neutral textures with a single confident crimson mark.',
    challenge:
      'Avoid decorative clutter while making print stationery, packaging, and digital marks immediately recognizable at small and large scales.',
    approach:
      'Constructed a modular geometric monogram grid paired with tactile uncoated paper stock, deep charcoal cloth binding, and strict typographic spacing.',
    deliverables: [
      'Primary geometric emblem & monogram lockup',
      'Print stationery & tactile packaging mockups',
      'Monograph layout grid and colour hierarchy',
      'Digital brand guidelines specification',
    ],
    stackOrTools: ['Brand Strategy', 'Vector Systems', 'Print Direction', 'Typography'],
    featured: true,
  },
  {
    slug: 'velvet-steel-editorial-web-concept',
    title: 'Editorial Studio Web Platform',
    category: 'Website Design & Creation',
    classification: 'concept',
    classificationLabel: 'Concept Study',
    year: '2026',
    summary:
      'A high-contrast dark-plum and crimson editorial website concept designed for long-form storytelling and responsive reading comfort.',
    image: '/src/assets/images/portfolio_editorial_web_1796727498056.webp',
    overview:
      'Designed as an exploration in digital publishing and creative studio presentation, prioritizing typographic rhythm, image framing, and fast keyboard navigation.',
    challenge:
      'Deliver atmospheric dark surfaces without sacrificing reading contrast or overwhelming mobile viewports.',
    approach:
      'Balanced deep plum backgrounds with measured hairline borders, generous reading margins, and crisp crimson action cues.',
    deliverables: [
      'Responsive desktop, tablet, and mobile layouts',
      'Interactive article & case study template system',
      'Accessible keyboard-navigable menu architecture',
      'Performance-conscious asset loading strategy',
    ],
    stackOrTools: ['React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    featured: true,
  },
  {
    slug: 'modular-lead-triage-automation',
    title: 'Modular Lead & Ops Automation',
    category: 'Workflow Automation',
    classification: 'concept',
    classificationLabel: 'Concept Study',
    year: '2026',
    summary:
      'A structured inquiry-to-onboarding automation architecture connecting web forms, brief qualification, and project workspaces.',
    image: '/src/assets/images/portfolio_automation_ops_1796727498511.webp',
    overview:
      'Built to demonstrate how service studios can eliminate manual intake bottlenecks by connecting validated web forms directly to structured project briefs and team notifications.',
    challenge:
      'Prospective client inquiries often arrive incomplete across email and chat, creating delays before discovery calls.',
    approach:
      'Designed a modular pipeline: validated intake schema, automated reference ID generation, structured brief formatting, and webhook routing.',
    deliverables: [
      'Validated API intake endpoint & schema',
      'Webhook dispatch with security safeguards',
      'Automated brief structuring & reference tracking',
      'Owner-readable documentation & maintenance guide',
    ],
    stackOrTools: ['Express API', 'TypeScript', 'Webhooks', 'Structured AI Briefs'],
    featured: true,
  },
  {
    slug: 'solstice-campaign-art-direction',
    title: 'Sculptural Light Campaign Direction',
    category: 'Digital Marketing',
    classification: 'concept',
    classificationLabel: 'Concept Study',
    year: '2026',
    summary:
      'A multi-channel launch direction concept combining architectural still-life photography with focused campaign landing flows.',
    image: '/src/assets/images/portfolio_campaign_light_1796727498775.webp',
    overview:
      'An exploration in campaign art direction where bold directional crimson light unifies landing pages, launch graphics, and social storytelling.',
    challenge:
      'Create cohesive launch visuals that stand out cleanly in crowded feeds while guiding visitors to one clear landing destination.',
    approach:
      'Paired dramatic architectural photography with concise headline messaging and a single focused conversion pathway.',
    deliverables: [
      'Campaign visual moodboard & lighting direction',
      'Dedicated conversion-focused landing layout',
      'Cross-channel visual crop system (16:9, 4:3, 1:1)',
      'Launch rollout checklist and messaging matrix',
    ],
    stackOrTools: ['Art Direction', 'Campaign Strategy', 'Landing UX', 'Copywriting'],
    featured: true,
  },
  {
    slug: 'lifecycle-email-architecture-study',
    title: 'Lifecycle Email Design System',
    category: 'Email Marketing',
    classification: 'concept',
    classificationLabel: 'Concept Study',
    year: '2026',
    summary:
      'A modular email component library and five-part onboarding sequence engineered for clarity across dark and light inboxes.',
    image: '/src/assets/images/portfolio_email_system_1796727498825.webp',
    svgTheme: 'email',
    overview:
      'An internal concept system demonstrating clean editorial newsletters and automated welcome flows that render predictably across desktop and mobile mail clients.',
    challenge:
      'Many marketing emails break on mobile or rely on heavy image blocks that fail when images are blocked.',
    approach:
      'Structured HTML-friendly modular blocks with live web-safe typography fallbacks, clear hierarchy, and accessible button contrast.',
    deliverables: [
      '6 reusable modular email section blocks',
      '5-step onboarding & nurture sequence map',
      'Plain-text fallback pairing strategy',
      'Subject line & preview text editorial guide',
    ],
    stackOrTools: ['Email UX', 'Modular Systems', 'Copy Architecture', 'Segmentation'],
    featured: false,
  },
  {
    slug: 'client-work-editable-template',
    title: 'Client Commission (Editable Placeholder)',
    category: 'Website Design & Creation',
    classification: 'client',
    classificationLabel: 'Client Work (Placeholder)',
    year: '2026',
    isPlaceholderSlot: true,
    image: '/src/assets/images/portfolio_client_showcase_1796727499726.webp',
    svgTheme: 'ai-content',
    summary:
      'Editable template slot reserved for verified completed client work. Replace this entry in src/data/portfolio.ts with real project details.',
    overview:
      'RED DIGITALS keeps concept explorations strictly separate from completed client engagements. This slot is provided so you can drop in your own verified client project title, real images, authentic deliverables, and real client-approved description.',
    challenge:
      '[Placeholder] Describe the real client problem or objective in 2–3 clear sentences once you add your completed project.',
    approach:
      '[Placeholder] Outline the real design, development, marketing, or automation work delivered—without inventing unverified metrics.',
    deliverables: [
      'Editable deliverable 01 (e.g., Custom Brand Identity)',
      'Editable deliverable 02 (e.g., Responsive Website Launch)',
      'Editable deliverable 03 (e.g., Connected Lead Workflow)',
    ],
    stackOrTools: ['Editable Tool 1', 'Editable Tool 2', 'Editable Tool 3'],
    featured: false,
  },
];
