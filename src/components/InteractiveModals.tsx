import React, { useState, useEffect } from 'react';
import { Phone, Mail } from 'lucide-react';
import { SiteCMSData } from '../data/instituteData';
import { Modal } from './Modal';

export type ActiveModalState =
  | { type: 'none' }
  | { type: 'fieldSchool' }
  | { type: 'contact'; topic?: string };

interface InteractiveModalsProps {
  siteData: SiteCMSData;
  modalState: ActiveModalState;
  onClose: () => void;
  onOpenContact: (topic?: string) => void;
}

export const InteractiveModals: React.FC<InteractiveModalsProps> = ({
  siteData,
  modalState,
  onClose,
  onOpenContact,
}) => {
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactConfirmed, setContactConfirmed] = useState<string | null>(null);

  const safePhoneHref = siteData.contact.phoneHref.startsWith('tel:')
    ? siteData.contact.phoneHref
    : `tel:${siteData.contact.phoneDisplay.replace(/[^0-9+]/g, '')}`;

  useEffect(() => {
    setContactConfirmed(null);
  }, [modalState]);

  if (modalState.type === 'none') return null;

  if (modalState.type === 'fieldSchool') {
    const fs = siteData.fieldSchool;
    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle={`${fs.seasonLabel} · ${fs.subtitle}`}
        title={fs.title}
        maxWidth="max-w-3xl"
      >
        <div className="space-y-5 text-sm text-neutral-700 leading-relaxed">
          <p>{fs.description}</p>
          <p className="text-xs text-neutral-600">{fs.footerNote}</p>
          <div className="border-t border-b border-neutral-200 divide-y divide-neutral-200">
            {fs.sessions.map((session, idx) => (
              <div key={idx} className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <div>
                  <span className="font-bold text-[#1F1F1F] block">
                    {session.name}
                  </span>
                  <span className="text-xs text-neutral-600">
                    {session.details}
                  </span>
                </div>
                <span className="font-bold text-[#00447C] text-xs whitespace-nowrap">
                  {session.dates}
                </span>
              </div>
            ))}
          </div>
          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-neutral-600">
              Need-based Waldbaum travel stipends available. Request application instructions directly.
            </p>
            <button
              type="button"
              onClick={() => onOpenContact(fs.title)}
              className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
            >
              Contact Field School Office
            </button>
          </div>
        </div>
      </Modal>
    );
  }

  const topicLabel = modalState.topic || 'General Inquiry';
  return (
    <Modal
      isOpen
      onClose={onClose}
      subtitle={`Direct Office Contact · ${siteData.contact.hours}`}
      title="Contact Us"
      maxWidth="max-w-xl"
    >
      <div className="space-y-5">
        <div className="bg-[#F7F7F7] border border-neutral-200 p-4 space-y-2 text-sm">
          <p className="flex items-center gap-2 text-[#1F1F1F]">
            <Phone className="w-4 h-4 text-[#00447C]" aria-hidden="true" />
            <a href={safePhoneHref} className="font-bold text-[#00447C] hover:underline">
              {siteData.contact.phoneDisplay}
            </a>
          </p>
          <p className="flex items-center gap-2 text-[#1F1F1F] break-all">
            <Mail className="w-4 h-4 text-[#C4451D]" aria-hidden="true" />
            <a href={`mailto:${siteData.contact.email}`} className="font-bold text-[#00447C] hover:underline">
              {siteData.contact.email}
            </a>
          </p>
          <p className="text-xs text-neutral-600">{siteData.contact.officeNote}</p>
        </div>

        {contactConfirmed === 'contact-modal' ? (
          <div className="p-4 border border-[#00447C]/30 bg-[#00447C]/5 text-sm space-y-1.5">
            <p className="font-bold text-[#00447C]">Message Received</p>
            <p className="text-neutral-700">
              Thank you, {contactName}. Your inquiry about <strong>{topicLabel}</strong> has been prepared for {siteData.contact.email}.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setContactConfirmed('contact-modal');
            }}
            className="space-y-3"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
              Subject: {topicLabel}
            </p>
            <input
              type="text"
              required
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Your Name"
              aria-label="Your Name"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 focus:outline-none focus:border-[#00447C]"
            />
            <input
              type="email"
              required
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="Your Email Address"
              aria-label="Your Email Address"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 focus:outline-none focus:border-[#00447C]"
            />
            <textarea
              rows={3}
              required
              value={contactMessage}
              onChange={(e) => setContactMessage(e.target.value)}
              placeholder="How can our office assist you?"
              aria-label="Your Message"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 focus:outline-none focus:border-[#00447C]"
            />
            <button
              type="submit"
              className="w-full py-2.5 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </Modal>
  );
};
