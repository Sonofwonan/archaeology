import React, { useState } from 'react';
import { SiteCMSData } from '../data/instituteData';
import { sanitizeExternalUrl } from '../lib/supabaseClient';
import { InstituteSeal } from './InstituteSeal';

interface TrustAndFooterProps {
  siteData: SiteCMSData;
  onOpenPage: (pageId: 'about' | 'grants' | 'preservation' | 'financials' | 'ethics') => void;
  onOpenArticle: (articleId: string) => void;
  onOpenMagazine: () => void;
  onOpenDispatches: () => void;
  onOpenHistoryPage: () => void;
  onOpenContact: (topic?: string) => void;
}

export const TrustAndFooter: React.FC<TrustAndFooterProps> = ({
  siteData,
  onOpenPage,
  onOpenArticle,
  onOpenMagazine,
  onOpenDispatches,
  onOpenHistoryPage,
  onOpenContact,
}) => {
  const { contact, pages, fieldSchool, journalCard } = siteData;
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('General & Press Inquiries');
  const [contactMessage, setContactMessage] = useState('');
  const [sent, setSent] = useState(false);

  const safePhoneHref = contact.phoneHref.startsWith('tel:')
    ? contact.phoneHref
    : `tel:${contact.phoneDisplay.replace(/[^0-9+]/g, '')}`;

  const aboutHref = sanitizeExternalUrl(pages.about?.externalUrl);
  const grantsHref = sanitizeExternalUrl(pages.grants?.externalUrl);
  const preservationHref = sanitizeExternalUrl(pages.preservation?.externalUrl);
  const ethicsHref = sanitizeExternalUrl(pages.ethics?.externalUrl);
  const ajaHref = sanitizeExternalUrl(journalCard.externalUrl) || 'https://www.ajaonline.org/';
  const afobHref = sanitizeExternalUrl(fieldSchool.externalUrl) || 'https://www.archaeological.org/programs/professionals/fieldwork/afob/';

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      {/* Direct Contact & Institutional Inquiries Section */}
      <section
        id="contact"
        aria-label="Contact the Institute"
        className="py-10 sm:py-14 bg-[#F7F7F7] border-t border-neutral-200 mt-2 w-full"
      >
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start">
            <div className="lg:col-span-5 space-y-3 sm:space-y-4">
              <h2 className="font-serif text-2xl sm:text-3xl text-[#00447C] font-normal">
                <em className="italic">contact</em>{' '}
                <span className="uppercase tracking-wide">the Institute</span>
              </h2>
              <p className="text-sm sm:text-[15px] text-[#333333] leading-relaxed">
                Whether you are requesting fellowship guidelines, scheduling a regional Norton Lecture, inquiring about publication permissions, or reporting an endangered archaeological site, reach our office directly—no account or login required.
              </p>

              <dl className="pt-1 space-y-2 text-sm text-[#1F1F1F]">
                <div>
                  <dt className="font-bold inline">Telephone: </dt>
                  <dd className="inline">
                    <a
                      href={safePhoneHref}
                      className="text-[#00447C] hover:underline underline-offset-4 font-bold"
                    >
                      {contact.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div className="break-all sm:break-normal">
                  <dt className="font-bold inline">Email: </dt>
                  <dd className="inline">
                    <a
                      href={`mailto:${contact.email}`}
                      className="text-[#00447C] hover:underline underline-offset-4 font-bold"
                    >
                      {contact.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-bold inline">Office Hours: </dt>
                  <dd className="inline text-neutral-700">{contact.hours}</dd>
                </div>
              </dl>

              <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs font-bold uppercase tracking-wider">
                {ethicsHref ? (
                  <a
                    href={ethicsHref}
                    target="_top"
                    rel="noopener noreferrer"
                    className="text-[#00447C] hover:underline underline-offset-4"
                  >
                    Code of Ethics &amp; Provenance
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenPage('ethics')}
                    className="text-[#00447C] hover:underline underline-offset-4"
                  >
                    Code of Ethics &amp; Provenance
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenPage('financials')}
                  className="text-[#C4451D] hover:underline underline-offset-4"
                >
                  Audited Financial Statements
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-neutral-200 p-5 sm:p-8">
              {sent ? (
                <div className="space-y-3 py-2">
                  <p className="font-serif text-2xl text-[#00447C]">
                    Inquiry Submitted
                  </p>
                  <p className="text-sm text-[#333333]">
                    Thank you, {contactName || 'Colleague'}. Your inquiry regarding{' '}
                    <strong>{contactTopic}</strong> has been prepared for our administrative team at{' '}
                    <span className="font-bold">{contact.email}</span>. For immediate assistance, please call{' '}
                    <a href={safePhoneHref} className="text-[#00447C] underline">
                      {contact.phoneDisplay}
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
                    className="text-xs font-bold uppercase tracking-wider text-[#00447C] hover:underline"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3.5 sm:space-y-4">
                  <h3 className="font-serif text-xl sm:text-2xl text-[#1F1F1F]">
                    Contact Us Directly
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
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
                    <div>
                      <label htmlFor="contact-topic" className="block text-xs font-bold text-neutral-700 mb-1">
                        Department
                      </label>
                      <select
                        id="contact-topic"
                        value={contactTopic}
                        onChange={(e) => setContactTopic(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-neutral-300 bg-white focus:outline-none focus:border-[#00447C]"
                      >
                        <option>General &amp; Press Inquiries</option>
                        <option>Fellowships &amp; Grants</option>
                        <option>Publications &amp; Archive</option>
                        <option>Events &amp; Norton Lectures</option>
                        <option>Site Preservation</option>
                      </select>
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

      {/* Compact Institutional Footer with Direct Verified Redirects & Dedicated Full Pages */}
      <footer className="bg-[#00315B] text-neutral-200 w-full">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 pb-6 sm:pb-8 border-b border-white/15">
            {/* Brand & Direct Contact */}
            <div className="lg:col-span-4 space-y-2.5">
              <div className="flex items-center gap-2.5 text-white">
                <InstituteSeal className="w-8 h-8 sm:w-10 sm:h-10 text-white shrink-0" />
                <span className="font-serif text-base sm:text-xl font-normal leading-tight">
                  <span className="uppercase tracking-wide">Archaeological Institute</span>{' '}
                  <em className="italic">of</em>{' '}
                  <span className="uppercase tracking-wide">North America</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed max-w-md">
                Advancing archaeological fieldwork, site conservation, public lectures, and peer-reviewed scholarship since 1884.
              </p>
              <p className="text-xs sm:text-sm text-neutral-100 break-words">
                <a href={safePhoneHref} className="hover:underline font-bold">
                  {contact.phoneDisplay}
                </a>{' '}
                <span aria-hidden="true" className="mx-1 text-white/40">·</span>
                <a href={`mailto:${contact.email}`} className="hover:underline font-bold">
                  {contact.email}
                </a>
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-6 text-xs sm:text-sm">
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Institute &amp; Fieldwork
                </p>
                {aboutHref ? (
                  <a
                    href={aboutHref}
                    target="_top"
                    rel="noopener noreferrer"
                    className="block text-left hover:text-white hover:underline underline-offset-4"
                  >
                    Who We Are
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenPage('about')}
                    className="block text-left hover:text-white hover:underline underline-offset-4"
                  >
                    Who We Are
                  </button>
                )}
                <button
                  type="button"
                  onClick={onOpenDispatches}
                  className="block text-left hover:text-white hover:underline underline-offset-4"
                >
                  News &amp; Field Reports
                </button>
                {grantsHref && (
                  <a
                    href={grantsHref}
                    target="_top"
                    rel="noopener noreferrer"
                    className="block text-left hover:text-white hover:underline underline-offset-4"
                  >
                    Fellowships &amp; Grants
                  </a>
                )}
                {preservationHref && (
                  <a
                    href={preservationHref}
                    target="_top"
                    rel="noopener noreferrer"
                    className="block text-left hover:text-white hover:underline underline-offset-4"
                  >
                    Site Preservation
                  </a>
                )}
                <button
                  type="button"
                  onClick={onOpenHistoryPage}
                  className="block text-left hover:text-white hover:underline underline-offset-4"
                >
                  History &amp; Timeline (1884–2026)
                </button>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Publications &amp; Features
                </p>
                <button
                  type="button"
                  onClick={() => onOpenArticle('stone-and-permanence-corinne')}
                  className="block text-left font-bold text-[#F7B79E] hover:text-white hover:underline underline-offset-4"
                >
                  Corinne: Stone &amp; Permanence
                </button>
                <button
                  type="button"
                  onClick={onOpenMagazine}
                  className="block text-left hover:text-white hover:underline underline-offset-4"
                >
                  Archaeology Magazine
                </button>
                <a
                  href={ajaHref}
                  target="_top"
                  rel="noopener noreferrer"
                  className="block text-left hover:text-white hover:underline underline-offset-4"
                >
                  American Journal (AJA)
                </a>
                <a
                  href="https://www.archaeological.org/archaeology-archive/"
                  target="_top"
                  rel="noopener noreferrer"
                  className="block text-left hover:text-white hover:underline underline-offset-4"
                >
                  Search Full Archive
                </a>
                <a
                  href={afobHref}
                  target="_top"
                  rel="noopener noreferrer"
                  className="block text-left hover:text-white hover:underline underline-offset-4"
                >
                  Fieldwork Bulletin (AFOB)
                </a>
              </div>

              <div className="col-span-2 sm:col-span-1 space-y-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-white/10">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Events &amp; Governance
                </p>
                <a
                  href="https://www.archaeological.org/events/"
                  target="_top"
                  rel="noopener noreferrer"
                  className="block text-left hover:text-white hover:underline underline-offset-4"
                >
                  Lecture Calendar
                </a>
                {ethicsHref ? (
                  <a
                    href={ethicsHref}
                    target="_top"
                    rel="noopener noreferrer"
                    className="block text-left hover:text-white hover:underline underline-offset-4"
                  >
                    Ethics &amp; Governance Policies
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenPage('ethics')}
                    className="block text-left hover:text-white hover:underline underline-offset-4"
                  >
                    Ethics &amp; Governance Policies
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onOpenPage('financials')}
                  className="block text-left hover:text-white hover:underline underline-offset-4"
                >
                  Audited Financial Reports
                </button>
                <button
                  type="button"
                  onClick={() => onOpenContact('General Inquiry')}
                  className="block text-left font-bold text-[#F7B79E] hover:text-white hover:underline underline-offset-4"
                >
                  Contact Us Now
                </button>
              </div>
            </div>
          </div>

          <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] sm:text-xs text-neutral-300">
            <p>© 2026 Archaeological Institute of North America</p>
            <p className="break-words">
              {contact.phoneDisplay} · {contact.email}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
