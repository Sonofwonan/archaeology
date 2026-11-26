import React, { useState } from 'react';
import { CONTACT_INFO } from '../data/instituteData';
import { InstituteSeal } from './InstituteSeal';

interface TrustAndFooterProps {
  onOpenFinancials: () => void;
  onOpenEthics: () => void;
  onOpenArchive: () => void;
  onOpenMembership: () => void;
  onOpenDonate: () => void;
}

export const TrustAndFooter: React.FC<TrustAndFooterProps> = ({
  onOpenFinancials,
  onOpenEthics,
  onOpenArchive,
  onOpenMembership,
  onOpenDonate,
}) => {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      {/* Direct Contact & Institutional Inquiries Section (replaces generic AI stat cards) */}
      <section
        id="contact"
        aria-label="Contact the Institute"
        className="py-12 sm:py-16 bg-[#F7F7F7] border-t border-neutral-200 mt-4"
      >
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="font-serif text-3xl text-[#00447C] font-normal">
                <em className="italic">contact</em>{' '}
                <span className="uppercase tracking-wide">the Institute</span>
              </h2>
              <p className="text-[15px] text-[#333333] leading-relaxed">
                For fellowship inquiries, local society speaker scheduling, media requests, or publication permissions, please reach our administrative office directly by telephone or email.
              </p>

              <dl className="pt-2 space-y-2.5 text-sm text-[#1F1F1F]">
                <div>
                  <dt className="font-bold inline">Telephone: </dt>
                  <dd className="inline">
                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="text-[#00447C] hover:underline underline-offset-4"
                    >
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-bold inline">Email: </dt>
                  <dd className="inline">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="text-[#00447C] hover:underline underline-offset-4"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-bold inline">Office Hours: </dt>
                  <dd className="inline text-neutral-700">{CONTACT_INFO.hours}</dd>
                </div>
              </dl>

              <div className="pt-3 flex flex-wrap gap-4 text-xs font-bold uppercase tracking-wider">
                <button
                  type="button"
                  onClick={onOpenEthics}
                  className="text-[#00447C] hover:underline underline-offset-4"
                >
                  Code of Ethics &amp; Provenance Policy
                </button>
                <button
                  type="button"
                  onClick={onOpenFinancials}
                  className="text-[#C4451D] hover:underline underline-offset-4"
                >
                  Annual Financial Statements
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-neutral-200 p-6 sm:p-8">
              {sent ? (
                <div className="space-y-2 py-4">
                  <p className="font-serif text-2xl text-[#00447C]">
                    Message Received
                  </p>
                  <p className="text-sm text-[#333333]">
                    Thank you, {contactName || 'Colleague'}. Your inquiry has been logged for review by our staff at{' '}
                    <span className="font-bold">{CONTACT_INFO.email}</span>. For urgent matters, call{' '}
                    <a href={CONTACT_INFO.phoneHref} className="text-[#00447C] underline">
                      {CONTACT_INFO.phoneDisplay}
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setContactName('');
                      setContactEmail('');
                      setContactMessage('');
                    }}
                    className="mt-3 text-xs font-bold uppercase tracking-wider text-[#00447C] hover:underline"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <h3 className="font-serif text-2xl text-[#1F1F1F]">
                    Send an Inquiry
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-neutral-700 mb-1">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-[#00447C]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-neutral-700 mb-1">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-[#00447C]"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-neutral-700 mb-1">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-[#00447C]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#00447C] hover:bg-[#00335E] text-white transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Traditional Institutional Footer */}
      <footer className="bg-[#00315B] text-neutral-200">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/15">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3 text-white mb-4">
                <InstituteSeal className="w-10 h-10 text-white shrink-0" />
                <span className="font-serif text-xl font-normal">
                  <span className="uppercase tracking-wide text-base">
                    Archaeological Institute
                  </span>{' '}
                  <em className="italic">of</em>{' '}
                  <span className="uppercase tracking-wide text-base">
                    North America
                  </span>
                </span>
              </div>
              <p className="text-sm text-neutral-300 leading-relaxed max-w-md mb-3">
                Supporting archaeological fieldwork, site conservation, public lectures, and peer-reviewed publication across North America and abroad.
              </p>
              <p className="text-sm text-neutral-100">
                <a href={CONTACT_INFO.phoneHref} className="hover:underline">
                  {CONTACT_INFO.phoneDisplay}
                </a>{' '}
                ·{' '}
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:underline">
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>

            <div className="md:col-span-3 space-y-2 text-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                Programs
              </p>
              <a href="#dispatches" className="block hover:text-white hover:underline">
                News &amp; Grants
              </a>
              <a href="#events" className="block hover:text-white hover:underline">
                Lecture Calendar
              </a>
              <button
                type="button"
                onClick={onOpenArchive}
                className="block text-left hover:text-white hover:underline"
              >
                Publication Archive
              </button>
              <button
                type="button"
                onClick={onOpenMembership}
                className="block text-left hover:text-white hover:underline"
              >
                Become a Member
              </button>
            </div>

            <div className="md:col-span-4 space-y-2 text-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                Governance &amp; Support
              </p>
              <button
                type="button"
                onClick={onOpenEthics}
                className="block text-left hover:text-white hover:underline"
              >
                Ethics &amp; Provenance Standards
              </button>
              <button
                type="button"
                onClick={onOpenFinancials}
                className="block text-left hover:text-white hover:underline"
              >
                Audited Financial Reports
              </button>
              <button
                type="button"
                onClick={onOpenDonate}
                className="block text-left font-bold text-[#F7B79E] hover:text-white hover:underline"
              >
                Donate to Preservation
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-neutral-300">
            <p>© 2026 Archaeological Institute of North America</p>
            <p>
              Telephone: {CONTACT_INFO.phoneDisplay} · Email: {CONTACT_INFO.email}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
