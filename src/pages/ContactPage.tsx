import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Loader2,
  Mail,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import {
  BUDGET_OPTIONS,
  SERVICE_OPTIONS,
  TIMELINE_OPTIONS,
  validateInquiryInput,
  type InquiryValidationErrors,
} from '../utils/inquiry';
import { StudioScene3D } from '../components/StudioScene3D';
import { TiltCard3D } from '../components/TiltCard3D';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

interface SubmissionReceipt {
  referenceId: string;
  submittedAt: string;
  webhookForwarded: boolean;
  summary: {
    name: string;
    email: string;
    service: string;
    budget: string;
    timeline: string;
  };
}

interface StructuredBrief {
  executiveSummary: string;
  recommendedServices: string[];
  keyDeliverables: string[];
  fiveStepRoadmap: Array<{ phase: string; focus: string }>;
  clarifyingQuestions: string[];
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState<string>('Not decided yet');
  const [timeline, setTimeline] = useState<string>('Flexible');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<InquiryValidationErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  // Optional Thinking-Mode Project Brief Architect state (gemini-4-carbon)
  const [architectOpen, setArchitectOpen] = useState(false);
  const [rawIdea, setRawIdea] = useState('');
  const [businessContext, setBusinessContext] = useState('');
  const [briefLoading, setBriefLoading] = useState(false);
  const [briefError, setBriefError] = useState<string | null>(null);
  const [generatedBrief, setGeneratedBrief] = useState<StructuredBrief | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get('service');
    if (serviceParam) {
      const matched = SERVICE_OPTIONS.find(
        (opt) => opt.toLowerCase() === serviceParam.trim().toLowerCase()
      );
      if (matched) {
        setService(matched);
      }
    }
  }, []);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    const validation = validateInquiryInput({
      name,
      email,
      service,
      description,
      budget,
      timeline,
      consent,
      website: honeypot,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: validation.sanitized.name,
          email: validation.sanitized.email,
          service: validation.sanitized.service,
          description: validation.sanitized.description,
          budget: validation.sanitized.budget,
          timeline: validation.sanitized.timeline,
          consent: validation.sanitized.consent,
          website: honeypot,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        setServerError(
          data.message || 'We could not process your inquiry. Please check your entries and try again.'
        );
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        submittedAt: data.submittedAt,
        webhookForwarded: Boolean(data.webhookForwarded),
        summary: data.summary,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setServerError(
        'Network error while submitting your inquiry. Please try again or email us directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetForm = () => {
    setName('');
    setEmail('');
    setService('');
    setDescription('');
    setBudget('Not decided yet');
    setTimeline('Flexible');
    setConsent(false);
    setErrors({});
    setServerError(null);
    setReceipt(null);
  };

  const handleGenerateBrief = async (e: React.FormEvent) => {
    e.preventDefault();
    setBriefError(null);

    if (rawIdea.trim().length < 15) {
      setBriefError('Please enter at least 15 characters describing your project idea.');
      return;
    }

    setBriefLoading(true);
    try {
      const response = await fetch('/api/scope-brief', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectIdea: rawIdea,
          serviceFocus: service || 'Multi-Service Studio Engagement',
          businessContext,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setBriefError(data.message || 'Unable to generate scope brief right now.');
        return;
      }
      setGeneratedBrief(data.brief);
    } catch {
      setBriefError('Unable to reach the project brief service right now.');
    } finally {
      setBriefLoading(false);
    }
  };

  const applyBriefToForm = () => {
    if (!generatedBrief) return;
    const formatted = [
      generatedBrief.executiveSummary,
      '',
      'Target Deliverables:',
      ...generatedBrief.keyDeliverables.map((d) => `- ${d}`),
    ].join('\n');
    setDescription(formatted);
    if (!service && generatedBrief.recommendedServices?.[0]) {
      const matched = SERVICE_OPTIONS.find((opt) =>
        generatedBrief.recommendedServices[0].toLowerCase().includes(opt.toLowerCase())
      );
      if (matched) setService(matched);
    }
    setErrors((prev) => ({ ...prev, description: undefined }));
  };

  return (
    <div className="pt-28 sm:pt-32">
      {/* Page Header + 3D Signal Beacon */}
      <section data-tap-effect="sparks" className="relative overflow-hidden bg-[#17121A] text-white py-14 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 82% 50%, rgba(226, 61, 85, 0.22), transparent 55%)',
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium text-[#FF8290] mb-3">Contact &amp; Project Inquiry</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-[-0.025em] text-balance max-w-3xl mb-5">
                Start a Conversation About Your Next Digital Build.
              </h1>
              <p className="text-base sm:text-lg text-white/78 max-w-2xl leading-relaxed">
                Share your project goals below. Inquiries are validated and recorded by our studio
                backend with a tracked reference number—no silent dummy confirmations.
              </p>
            </div>
            <div className="lg:col-span-4 flex items-center justify-center">
              <div className="w-full h-52 sm:h-64 lg:h-72 relative">
                <StudioScene3D page="contact" className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-16 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left: Main Contact Form + Optional Thinking-Mode Brief Architect */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-8"
            >
              {/* Optional Project Brief Architect */}
              <div className="rounded-2xl border border-[#E23D55]/20 bg-[#FFF1F2]/60 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setArchitectOpen((prev) => !prev)}
                  aria-expanded={architectOpen}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#FFF1F2] active:scale-[0.99] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E23D55]"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#E23D55] text-white shrink-0">
                      <Sparkles className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="font-display font-semibold text-sm sm:text-base text-[#17121A] block">
                        Need help structuring a complex idea?
                      </span>
                      <span className="text-xs text-[#17121A]/70 block">
                        Optional AI Project Brief Architect (high-reasoning scope planner)
                      </span>
                    </div>
                  </div>
                  {architectOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#17121A] shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#17121A] shrink-0" aria-hidden="true" />
                  )}
                </button>

                {architectOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-[#E23D55]/12 bg-white">
                    <form onSubmit={handleGenerateBrief} className="space-y-4">
                      <div>
                        <label
                          htmlFor="architect-idea"
                          className="block text-xs font-semibold text-[#17121A] mb-1.5"
                        >
                          Describe your raw idea, challenges, or multi-step goals
                        </label>
                        <textarea
                          id="architect-idea"
                          rows={3}
                          value={rawIdea}
                          onChange={(e) => setRawIdea(e.target.value)}
                          placeholder="e.g., We need a rebrand, a fast service website, and an automated intake flow that sends qualified leads to our workspace."
                          className="w-full rounded-xl border border-[#17121A]/20 px-3.5 py-2.5 text-sm text-[#17121A] focus:border-[#E23D55] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="architect-context"
                          className="block text-xs font-semibold text-[#17121A] mb-1.5"
                        >
                          Optional brand or audience context
                        </label>
                        <input
                          id="architect-context"
                          type="text"
                          value={businessContext}
                          onChange={(e) => setBusinessContext(e.target.value)}
                          placeholder="e.g., Boutique architecture studio serving commercial clients"
                          className="w-full rounded-xl border border-[#17121A]/20 px-3.5 py-2.5 text-sm text-[#17121A] focus:border-[#E23D55] focus:outline-none"
                        />
                      </div>

                      {briefError && (
                        <div
                          role="alert"
                          className="rounded-xl bg-[#FFF1F2] border border-[#E23D55]/30 p-3.5 flex items-start gap-2.5 text-xs text-[#17121A]"
                        >
                          <AlertCircle className="w-4 h-4 text-[#E23D55] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{briefError}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={briefLoading}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#17121A] hover:bg-[#E23D55] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold transition-colors"
                      >
                        {briefLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                            <span>Analyzing Scope...</span>
                          </>
                        ) : (
                          <span>Generate Structured Brief</span>
                        )}
                      </button>
                    </form>

                    {generatedBrief && (
                      <div className="mt-5 pt-5 border-t border-[#17121A]/10 space-y-4">
                        <div>
                          <h3 className="font-display font-semibold text-sm text-[#17121A] mb-1">
                            Executive Summary
                          </h3>
                          <p className="text-sm text-[#17121A]/80 leading-relaxed">
                            {generatedBrief.executiveSummary}
                          </p>
                        </div>

                        {generatedBrief.keyDeliverables?.length > 0 && (
                          <div>
                            <h4 className="font-display font-semibold text-xs text-[#E23D55] mb-1.5">
                              Recommended Deliverables
                            </h4>
                            <ul className="list-disc pl-5 space-y-1 text-xs text-[#17121A]/80">
                              {generatedBrief.keyDeliverables.map((d) => (
                                <li key={d}>{d}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={applyBriefToForm}
                          className="px-4 py-2 rounded-lg bg-[#E23D55] hover:bg-[#c92f46] text-white text-xs font-semibold transition-colors"
                        >
                          Apply Brief to Contact Description
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Contact Inquiry Form or Verified Server Receipt */}
              {receipt ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-2xl border border-[#17121A]/15 bg-[#FFF1F2]/40 p-8 sm:p-10"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#17121A] text-white">
                      <CheckCircle2 className="w-6 h-6 text-[#FF8290]" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#E23D55]">Inquiry Recorded</p>
                      <h2 className="font-display font-bold text-2xl text-[#17121A]">
                        Thank you, {receipt.summary.name}.
                      </h2>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#17121A]/80 leading-relaxed mb-6">
                    Your project inquiry has been securely validated and logged on the studio
                    server. Keep your reference number below for follow-up communication.
                  </p>

                  <dl className="rounded-xl bg-white border border-[#17121A]/10 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mb-7">
                    <div>
                      <dt className="text-xs text-[#17121A]/55">Reference ID</dt>
                      <dd className="font-mono-tabular font-semibold text-[#E23D55] mt-0.5">
                        {receipt.referenceId}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#17121A]/55">Primary Service</dt>
                      <dd className="font-medium text-[#17121A] mt-0.5">
                        {receipt.summary.service}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#17121A]/55">Budget Range</dt>
                      <dd className="font-medium text-[#17121A] mt-0.5">
                        {receipt.summary.budget}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#17121A]/55">Timeline</dt>
                      <dd className="font-medium text-[#17121A] mt-0.5">
                        {receipt.summary.timeline}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="px-5 py-2.5 rounded-xl bg-[#17121A] hover:bg-[#E23D55] text-white text-sm font-medium transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-[#17121A]/12 bg-white p-7 sm:p-9 space-y-6 shadow-[0_8px_30px_rgba(23,18,26,0.04)]"
                >
                  <div>
                    <h2 className="font-display font-bold text-2xl text-[#17121A] mb-1">
                      Project Inquiry Form
                    </h2>
                    <p className="text-sm text-[#17121A]/65">
                      Fields marked with * are required.
                    </p>
                  </div>

                  {serverError && (
                    <div
                      role="alert"
                      className="rounded-xl bg-[#FFF1F2] border border-[#E23D55]/35 p-4 flex items-start gap-3 text-sm text-[#17121A]"
                    >
                      <AlertCircle className="w-5 h-5 text-[#E23D55] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{serverError}</span>
                    </div>
                  )}

                  {/* Honeypot field hidden from screen readers and keyboard focus */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#17121A] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        placeholder="Your full name"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-[#17121A] focus:outline-none transition-colors ${
                          errors.name
                            ? 'border-[#E23D55] bg-[#FFF1F2]/40'
                            : 'border-[#17121A]/20 focus:border-[#E23D55]'
                        }`}
                      />
                      {errors.name && (
                        <p id="error-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E23D55]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#17121A] mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        placeholder="you@brand.com"
                        className={`w-full rounded-xl border px-4 py-3 text-sm text-[#17121A] focus:outline-none transition-colors ${
                          errors.email
                            ? 'border-[#E23D55] bg-[#FFF1F2]/40'
                            : 'border-[#17121A]/20 focus:border-[#E23D55]'
                        }`}
                      />
                      {errors.email && (
                        <p id="error-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E23D55]">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-medium text-[#17121A] mb-1.5"
                    >
                      Service Needed *
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={service}
                      onChange={(e) => {
                        setService(e.target.value);
                        if (errors.service) setErrors((p) => ({ ...p, service: undefined }));
                      }}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'error-service' : undefined}
                      className={`w-full rounded-xl border px-4 py-3 text-sm text-[#17121A] bg-white focus:outline-none transition-colors ${
                        errors.service
                          ? 'border-[#E23D55] bg-[#FFF1F2]/40'
                          : 'border-[#17121A]/20 focus:border-[#E23D55]'
                      }`}
                    >
                      <option value="">Select a studio service...</option>
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <p id="error-service" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E23D55]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.service}</span>
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="block text-sm font-medium text-[#17121A] mb-1.5"
                      >
                        Estimated Budget (Optional)
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full rounded-xl border border-[#17121A]/20 bg-white px-4 py-3 text-sm text-[#17121A] focus:border-[#E23D55] focus:outline-none"
                      >
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-timeline"
                        className="block text-sm font-medium text-[#17121A] mb-1.5"
                      >
                        Target Timeline (Optional)
                      </label>
                      <select
                        id="contact-timeline"
                        name="timeline"
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full rounded-xl border border-[#17121A]/20 bg-white px-4 py-3 text-sm text-[#17121A] focus:border-[#E23D55] focus:outline-none"
                      >
                        {TIMELINE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-description"
                      className="block text-sm font-medium text-[#17121A] mb-1.5"
                    >
                      Project Description *
                    </label>
                    <textarea
                      id="contact-description"
                      name="description"
                      rows={5}
                      required
                      value={description}
                      onChange={(e) => {
                        setDescription(e.target.value);
                        if (errors.description) setErrors((p) => ({ ...p, description: undefined }));
                      }}
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={errors.description ? 'error-description' : undefined}
                      placeholder="Tell us about your brand, what you want to build or improve, and any key deliverables or links."
                      className={`w-full rounded-xl border px-4 py-3 text-sm text-[#17121A] focus:outline-none transition-colors ${
                        errors.description
                          ? 'border-[#E23D55] bg-[#FFF1F2]/40'
                          : 'border-[#17121A]/20 focus:border-[#E23D55]'
                      }`}
                    />
                    {errors.description && (
                      <p
                        id="error-description"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E23D55]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.description}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        id="contact-consent"
                        type="checkbox"
                        checked={consent}
                        onChange={(e) => {
                          setConsent(e.target.checked);
                          if (errors.consent) setErrors((p) => ({ ...p, consent: undefined }));
                        }}
                        aria-invalid={Boolean(errors.consent)}
                        aria-describedby={errors.consent ? 'error-consent' : undefined}
                        className="mt-1 h-4 w-4 rounded border-[#17121A]/30 text-[#E23D55] focus:ring-[#E23D55]"
                      />
                      <span className="text-xs sm:text-sm text-[#17121A]/80 leading-relaxed">
                        I consent to RED DIGITALS storing and using these details solely to review
                        and respond to my project inquiry in accordance with the{' '}
                        <a
                          href="/privacy"
                          onClick={(e) => handleLink(e, '/privacy')}
                          className="font-medium text-[#E23D55] underline hover:text-[#17121A]"
                        >
                          Privacy Policy
                        </a>
                        . *
                      </span>
                    </label>
                    {errors.consent && (
                      <p id="error-consent" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#E23D55]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.consent}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#E23D55] hover:bg-[#c92f46] active:scale-[0.97] disabled:opacity-60 text-white font-semibold text-sm sm:text-base transition-all"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Sending Inquiry...</span>
                      </>
                    ) : (
                      <span>Send Project Inquiry</span>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Right: Studio Visual + Direct Contact & Editable Placeholders */}
            <motion.aside
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 space-y-6"
            >
              <TiltCard3D maxDeg={3}>
                <div className="rounded-2xl bg-[#17121A] p-3 border border-[#17121A]/15 shadow-lg">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#221B27]">
                    <img
                      src="/src/assets/images/studio_about_collab_1796726447495.webp"
                      alt="RED DIGITALS sunlit studio desk prepared for design, web engineering, and automation consultation"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-2.5 px-1.5 text-xs text-white/75">
                    Direct collaboration with {STUDIO_CONFIG.brandName} from initial brief to launch.
                  </p>
                </div>
              </TiltCard3D>

              <div className="rounded-2xl bg-[#17121A] text-white p-7 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-medium text-[#FF8290] mb-1">Direct Studio Channels</p>
                  <h2 className="font-display font-bold text-2xl text-white">
                    Prefer Direct Reach?
                  </h2>
                  <p className="text-sm text-white/70 mt-2 leading-relaxed">
                    Typical response window: {STUDIO_CONFIG.contact.responseWindow}. Update these
                    editable contact placeholders in{' '}
                    <code className="font-mono-tabular text-xs text-[#FF8290]">
                      src/config/studioConfig.ts
                    </code>
                    .
                  </p>
                </div>

                <div className="space-y-4 pt-2 border-t border-white/10">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#221B27] text-[#FF8290] shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs text-white/55">Business Email (Placeholder)</p>
                      <a
                        href={`mailto:${STUDIO_CONFIG.contact.businessEmail}`}
                        className="text-sm font-medium text-white hover:text-[#FF8290] transition-colors break-all"
                      >
                        {STUDIO_CONFIG.contact.businessEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#221B27] text-[#FF8290] shrink-0">
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs text-white/55">WhatsApp (Placeholder)</p>
                      <a
                        href={STUDIO_CONFIG.contact.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-medium text-white hover:text-[#FF8290] transition-colors"
                      >
                        <span>{STUDIO_CONFIG.contact.whatsappDisplay}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs text-white/55 mb-3">Social Profiles (Placeholders)</p>
                  <div className="grid grid-cols-2 gap-3">
                    {STUDIO_CONFIG.socials.map((social) => (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-2.5 flex items-center justify-between text-xs transition-colors"
                      >
                        <div>
                          <span className="block font-medium text-white">{social.label}</span>
                          <span className="block text-white/55 mt-0.5">{social.handle}</span>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#FF8290]" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <TiltCard3D maxDeg={2.5}>
                <div className="rounded-2xl border border-[#17121A]/10 hover:border-[#E23D55]/35 bg-[#FFF1F2]/60 p-6 transition-colors">
                  <h3 className="font-display font-semibold text-base text-[#17121A] mb-2">
                    Connecting an External Inbox?
                  </h3>
                  <p className="text-xs sm:text-sm text-[#17121A]/75 leading-relaxed">
                    Every submission is already stored securely on the backend. To forward inquiries
                    to Slack, Make, Zapier, or Formspree automatically, set{' '}
                    <code className="font-mono-tabular text-xs text-[#E23D55]">
                      CONTACT_WEBHOOK_URL
                    </code>{' '}
                    in your environment secrets.
                  </p>
                </div>
              </TiltCard3D>
            </motion.aside>
          </div>
        </div>
      </section>
    </div>
  );
};
