/**
 * ============================================================================
 * REDS DIGITALS — EDITABLE STUDIO CONFIGURATION & PLACEHOLDERS
 * ============================================================================
 * Beginners: Replace the placeholder values below with your real details.
 * Every page across the site (Hero, About, Contact, Footer, Privacy Policy)
 * reads directly from this single configuration file.
 */

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  isPlaceholder: boolean;
}

export interface ConnectedServiceConfig {
  id: string;
  name: string;
  purpose: string;
  enabled: boolean;
}

export const STUDIO_CONFIG = {
  brandName: 'RED DIGITALS',
  tagline: 'Building Digital Experiences That Move Brands Forward.',
  subBrandNote: 'Hybrid Personal Brand & Creative Digital Studio',

  // --------------------------------------------------------------------------
  // 1. FOUNDER / STUDIO PROFILE PLACEHOLDER
  // Replace `photoUrl` with your own image path in `/public/...` or `/src/assets/...`
  // --------------------------------------------------------------------------
  founder: {
    name: 'Studio Founder (Editable Name)',
    role: 'Founder & Creative Technologist',
    photoUrl: '/src/assets/images/founder_male_portrait_1796492810309.webp',
    photoAlt: 'Creative director portrait inside the RED DIGITALS studio',
    photoCaption: 'Profile portrait placeholder — replace in src/config/studioConfig.ts',
    bioShort:
      'RED DIGITALS combines visual brand craft, modern web engineering, digital marketing, and intelligent workflow automation into one cohesive partner.',
    isPlaceholder: true,
  },

  // --------------------------------------------------------------------------
  // 2. DIRECT CONTACT PLACEHOLDERS
  // Replace email, WhatsApp number, and location with your real contact details.
  // --------------------------------------------------------------------------
  contact: {
    businessEmail: 'hello@redsdigitals.example',
    businessEmailPlaceholderNote: 'Replace with your real studio email address',
    whatsappDisplay: '+00 000 000 0000 (WhatsApp Placeholder)',
    whatsappUrl: 'https://wa.me/00000000000',
    location: 'Remote Worldwide · Studio Base (Editable City)',
    responseWindow: 'Within 1–2 business days',
    isPlaceholder: true,
  },

  // --------------------------------------------------------------------------
  // 3. SOCIAL MEDIA PLACEHOLDERS
  // Update `handle` and `url` with your real profiles or remove unused channels.
  // --------------------------------------------------------------------------
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      handle: '@redsdigitals',
      url: 'https://instagram.com/redsdigitals-placeholder',
      isPlaceholder: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'RED DIGITALS',
      url: 'https://linkedin.com/company/redsdigitals-placeholder',
      isPlaceholder: true,
    },
    {
      id: 'x',
      label: 'X / Twitter',
      handle: '@redsdigitals',
      url: 'https://x.com/redsdigitals-placeholder',
      isPlaceholder: true,
    },
    {
      id: 'behance',
      label: 'Behance',
      handle: 'redsdigitals',
      url: 'https://behance.net/redsdigitals-placeholder',
      isPlaceholder: true,
    },
  ] as SocialLink[],

  // --------------------------------------------------------------------------
  // 4. CONNECTED SERVICES (USED BY PRIVACY POLICY & CONTACT FORM)
  // Toggle these booleans when you connect real analytics or email providers.
  // --------------------------------------------------------------------------
  connectedServices: [
    {
      id: 'contact-api',
      name: 'Studio Contact Inquiry Endpoint (/api/contact)',
      purpose: 'Receives and records project inquiries submitted voluntarily through the Contact page.',
      enabled: true,
    },
    {
      id: 'scope-brief-ai',
      name: 'Optional AI Project Scope Brief Assistant',
      purpose: 'Processes user-entered project ideas only when explicitly triggered on the Contact page.',
      enabled: true,
    },
    {
      id: 'analytics',
      name: 'Privacy-Friendly Website Analytics (Placeholder)',
      purpose: 'Aggregate traffic measurement without invasive ad tracking (enable once configured).',
      enabled: false,
    },
    {
      id: 'email-newsletter',
      name: 'Email Marketing Platform Integration (Placeholder)',
      purpose: 'Handles opt-in subscriber communications when connected to your ESP.',
      enabled: false,
    },
  ] as ConnectedServiceConfig[],
} as const;
