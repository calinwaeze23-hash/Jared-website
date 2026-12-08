import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { buildPrivacySections } from '../data/privacy';
import { StudioScene3D } from '../components/StudioScene3D';

interface PrivacyPageProps {
  onNavigate: (path: string) => void;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({ onNavigate }) => {
  const [collectsContactForm, setCollectsContactForm] = useState(true);
  const [usesAiBriefAssistant, setUsesAiBriefAssistant] = useState(true);
  const [usesAnalytics, setUsesAnalytics] = useState(false);
  const [usesEmailNewsletter, setUsesEmailNewsletter] = useState(false);
  const [businessEmail, setBusinessEmail] = useState<string>(STUDIO_CONFIG.contact.businessEmail);
  const [copied, setCopied] = useState(false);

  const sections = buildPrivacySections({
    collectsContactForm,
    usesAiBriefAssistant,
    usesAnalytics,
    usesEmailNewsletter,
    businessEmail: businessEmail.trim() || STUDIO_CONFIG.contact.businessEmail,
    brandName: STUDIO_CONFIG.brandName,
  });

  const handleCopyPolicy = async () => {
    const plainText = [
      `${STUDIO_CONFIG.brandName} — Privacy Policy`,
      `Last updated: December 2026`,
      '',
      ...sections.flatMap((sec) => [`${sec.number}. ${sec.title}`, ...sec.body, '']),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="pt-28 sm:pt-32">
      {/* Header + 3D Shield Vault */}
      <section data-tap-effect="sparks" className="relative overflow-hidden bg-[#17121A] text-white py-14 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(circle at 82% 50%, rgba(226, 61, 85, 0.22), transparent 55%)',
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium text-[#FF8290] mb-3">Legal &amp; Transparency</p>
              <h1 className="font-display font-bold text-4xl sm:text-5xl text-white tracking-[-0.025em] mb-4">
                Privacy Policy
              </h1>
              <p className="text-base text-white/78 max-w-2xl leading-relaxed">
                This policy explains how {STUDIO_CONFIG.brandName} handles visitor data and updates
                automatically according to the services connected to your site.
              </p>
            </div>
            <div className="lg:col-span-4 flex items-center justify-center">
              <div className="w-full h-48 sm:h-56 relative">
                <StudioScene3D page="privacy" className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-14 sm:py-20 overflow-hidden">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Editable Policy Customizer */}
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4 rounded-2xl border border-[#17121A]/10 bg-[#FFF1F2]/60 p-6 space-y-5"
            >
              <div>
                <h2 className="font-display font-semibold text-base text-[#17121A] mb-1">
                  Customize Connected Services
                </h2>
                <p className="text-xs text-[#17121A]/70 leading-relaxed">
                  Toggle the services active on your site to tailor this policy text before copying
                  or editing <code className="font-mono-tabular">src/config/studioConfig.ts</code>.
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={collectsContactForm}
                    onChange={(e) => setCollectsContactForm(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-[#17121A]/30 text-[#E23D55]"
                  />
                  <span className="text-xs text-[#17121A]">Contact Inquiry Form (/api/contact)</span>
                </label>

                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={usesAiBriefAssistant}
                    onChange={(e) => setUsesAiBriefAssistant(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-[#17121A]/30 text-[#E23D55]"
                  />
                  <span className="text-xs text-[#17121A]">AI Project Brief Assistant</span>
                </label>

                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={usesAnalytics}
                    onChange={(e) => setUsesAnalytics(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-[#17121A]/30 text-[#E23D55]"
                  />
                  <span className="text-xs text-[#17121A]">Website Analytics Tool</span>
                </label>

                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={usesEmailNewsletter}
                    onChange={(e) => setUsesEmailNewsletter(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-[#17121A]/30 text-[#E23D55]"
                  />
                  <span className="text-xs text-[#17121A]">Email Marketing / Newsletter</span>
                </label>
              </div>

              <div>
                <label
                  htmlFor="privacy-email-override"
                  className="block text-xs font-medium text-[#17121A] mb-1.5"
                >
                  Privacy Contact Email
                </label>
                <input
                  id="privacy-email-override"
                  type="email"
                  value={businessEmail}
                  onChange={(e) => setBusinessEmail(e.target.value)}
                  className="w-full rounded-xl border border-[#17121A]/20 bg-white px-3 py-2 text-xs text-[#17121A] focus:border-[#E23D55] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={handleCopyPolicy}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#17121A] hover:bg-[#E23D55] active:scale-[0.97] text-white text-xs font-semibold transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Policy Text Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Customized Policy</span>
                  </>
                )}
              </button>
            </motion.aside>

            {/* Policy Document Body */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.42, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 space-y-8"
            >
              {sections.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="pb-8 border-b border-[#17121A]/10 last:border-b-0"
                >
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="font-mono-tabular text-xs font-semibold text-[#E23D55]">
                      {section.number}
                    </span>
                    <h2 className="font-display font-bold text-xl sm:text-2xl text-[#17121A]">
                      {section.title}
                    </h2>
                  </div>
                  <div className="space-y-3">
                    {section.body.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="text-sm sm:text-base text-[#17121A]/78 leading-relaxed"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </article>
              ))}

              <div className="pt-2">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/contact');
                  }}
                  className="inline-block text-sm font-semibold text-[#E23D55] hover:text-[#17121A] active:scale-[0.97] transition-all"
                >
                  Return to Contact Page
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};
