export interface InquiryFormInput {
  name: string;
  email: string;
  service: string;
  description: string;
  budget?: string;
  timeline?: string;
  consent: boolean;
  website?: string; // honeypot
}

export interface InquiryValidationErrors {
  name?: string;
  email?: string;
  service?: string;
  description?: string;
  consent?: string;
}

export interface InquiryValidationResult {
  valid: boolean;
  errors: InquiryValidationErrors;
  sanitized: {
    name: string;
    email: string;
    service: string;
    description: string;
    budget: string;
    timeline: string;
    consent: boolean;
  };
}

export const SERVICE_OPTIONS = [
  'Graphic Design & Branding',
  'Website Design & Creation',
  'Email Marketing',
  'AI Content Creation',
  'Digital Marketing',
  'Workflow Automation',
  'Multi-Service Studio Engagement',
] as const;

export const BUDGET_OPTIONS = [
  'Not decided yet',
  'Under $1,500',
  '$1,500 – $4,000',
  '$4,000 – $10,000',
  '$10,000+',
] as const;

export const TIMELINE_OPTIONS = [
  'Flexible',
  '2 – 4 weeks',
  '1 – 2 months',
  '2 – 3+ months',
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeField(value: unknown, maxLength = 2000): string {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

export function validateInquiryInput(input: Partial<InquiryFormInput>): InquiryValidationResult {
  const name = sanitizeField(input.name, 120);
  const email = sanitizeField(input.email, 180).toLowerCase();
  const service = sanitizeField(input.service, 120);
  const description = sanitizeField(input.description, 4000);
  const budget = sanitizeField(input.budget, 80) || 'Not specified';
  const timeline = sanitizeField(input.timeline, 80) || 'Flexible';
  const consent = Boolean(input.consent);

  const errors: InquiryValidationErrors = {};

  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!email || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!service) {
    errors.service = 'Please select the primary service you are looking for.';
  }

  if (description.length < 20) {
    errors.description = 'Please share at least 20 characters describing your goals or project.';
  }

  if (!consent) {
    errors.consent = 'Please confirm consent so we can review and respond to your inquiry.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      name,
      email,
      service,
      description,
      budget,
      timeline,
      consent,
    },
  };
}

export function formatInquiryReference(timestampMs: number, suffixHex: string): string {
  const date = new Date(timestampMs);
  const year = date.getUTCFullYear().toString().slice(-2);
  const month = String(date.getUTCMonth() + 1).padStart(2, '0');
  const day = String(date.getUTCDate()).padStart(2, '0');
  const cleanSuffix = suffixHex.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 6) || '0001';
  return `RD-${year}${month}${day}-${cleanSuffix}`;
}
