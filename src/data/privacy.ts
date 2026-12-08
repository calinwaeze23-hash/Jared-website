export interface PrivacySection {
  id: string;
  number: string;
  title: string;
  body: string[];
}

export interface PrivacyCustomizationState {
  collectsContactForm: boolean;
  usesAiBriefAssistant: boolean;
  usesAnalytics: boolean;
  usesEmailNewsletter: boolean;
  businessEmail: string;
  brandName: string;
}

export function buildPrivacySections(config: PrivacyCustomizationState): PrivacySection[] {
  const collectedItems: string[] = [];
  if (config.collectsContactForm) {
    collectedItems.push(
      'Contact and project inquiry details you voluntarily submit (such as your name, email address, selected service, project description, and optional budget or timeline).'
    );
  }
  if (config.usesAiBriefAssistant) {
    collectedItems.push(
      'Optional project scope notes you enter when explicitly requesting an AI-assisted project brief draft on the Contact page.'
    );
  }
  if (config.usesAnalytics) {
    collectedItems.push(
      'Basic aggregate usage metrics (such as page views, device type, and referring source) collected via privacy-conscious analytics.'
    );
  } else {
    collectedItems.push(
      'Essential technical server logs required to deliver the website securely and reliably. Third-party behavioural analytics are currently disabled.'
    );
  }

  const sharingItems: string[] = [
    `${config.brandName} does not sell, rent, or trade your personal information to third parties.`,
  ];
  if (config.collectsContactForm) {
    sharingItems.push(
      'Inquiry submissions are stored securely on the studio application server and, where configured by the studio owner, forwarded to the studio’s designated notification webhook or email inbox.'
    );
  }
  if (config.usesAiBriefAssistant) {
    sharingItems.push(
      'When you explicitly invoke the optional Project Scope Brief Assistant, the project text you enter is processed server-side through the configured Gemini API integration strictly to generate your requested draft brief.'
    );
  }
  if (config.usesEmailNewsletter) {
    sharingItems.push(
      'If you opt in to email updates, your email address is managed through the studio’s connected email marketing provider under their data-processing terms.'
    );
  }

  return [
    {
      id: 'information-collected',
      number: '01',
      title: 'Information We Collect',
      body: collectedItems,
    },
    {
      id: 'how-information-is-used',
      number: '02',
      title: 'How Information Is Used',
      body: [
        'To review project inquiries, prepare accurate proposals, and respond to your questions within our stated studio response window.',
        'To maintain website reliability, prevent automated spam submissions, and improve service clarity.',
        'To communicate updates or deliverables strictly related to services you have requested or opted into.',
      ],
    },
    {
      id: 'data-sharing',
      number: '03',
      title: 'Data Sharing & Connected Services',
      body: sharingItems,
    },
    {
      id: 'data-security',
      number: '04',
      title: 'Data Security',
      body: [
        'We apply sensible technical and organizational safeguards—including HTTPS transport encryption, server-side input validation, and restricted access to stored inquiry records.',
        'No method of internet transmission is 100% immune to risk; please avoid sending sensitive passwords, payment card details, or confidential legal records through the general inquiry form.',
      ],
    },
    {
      id: 'visitor-choices',
      number: '05',
      title: 'Your Choices & Rights',
      body: [
        'You may browse this website without submitting personal details. Providing budget range or project timeline fields on the Contact page is optional.',
        `You may request access to, correction of, or deletion of any inquiry record you have submitted by writing to ${config.businessEmail}.`,
      ],
    },
    {
      id: 'contact-information',
      number: '06',
      title: 'Privacy Contact Information',
      body: [
        `For privacy questions, data removal requests, or policy updates regarding ${config.brandName}, contact us directly at ${config.businessEmail}.`,
        'Editable Policy Note: Update connected services in src/config/studioConfig.ts (or toggle them in the Policy Customizer below) whenever new analytics, CRM, or email tools are connected.',
      ],
    },
  ];
}
