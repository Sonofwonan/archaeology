import React, { useState, useMemo, useEffect } from 'react';
import { Check, Copy, Search, Calendar, MapPin, BookOpen } from 'lucide-react';
import {
  ARCHIVE_RECORDS,
  CONTACT_INFO,
  DISPATCH_ARTICLES,
  UpcomingEvent,
} from '../data/instituteData';
import { Modal } from './Modal';
import { ResilientImage } from './ResilientImage';

export type ActiveModalState =
  | { type: 'none' }
  | { type: 'article'; articleId: string }
  | { type: 'archive'; publicationFilter?: string; initialQuery?: string }
  | { type: 'event'; event: UpcomingEvent }
  | { type: 'allEvents' }
  | { type: 'newsletter' }
  | { type: 'membership' }
  | { type: 'donate' }
  | { type: 'fieldSchool' }
  | { type: 'memberPortal' }
  | { type: 'financials' }
  | { type: 'ethics' };

interface InteractiveModalsProps {
  modalState: ActiveModalState;
  onClose: () => void;
  onSelectEvent: (ev: UpcomingEvent) => void;
  events: UpcomingEvent[];
}

export const InteractiveModals: React.FC<InteractiveModalsProps> = ({
  modalState,
  onClose,
  onSelectEvent,
  events,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<string>('All');
  const [pubFilter, setPubFilter] = useState<string>('All');

  const [rsvpName, setRsvpName] = useState('');
  const [rsvpEmail, setRsvpEmail] = useState('');
  const [rsvpConfirmed, setRsvpConfirmed] = useState<string | null>(null);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConfirmed, setNewsletterConfirmed] = useState(false);

  const [selectedTier, setSelectedTier] = useState<'student' | 'associate' | 'patron'>('associate');
  const [membershipConfirmed, setMembershipConfirmed] = useState(false);

  const [donationAmount, setDonationAmount] = useState<number>(100);
  const [donationFund, setDonationFund] = useState('Site Preservation Grants');
  const [donationConfirmed, setDonationConfirmed] = useState(false);

  const [memberEmail, setMemberEmail] = useState('');
  const [memberSignInNote, setMemberSignInNote] = useState(false);

  useEffect(() => {
    if (modalState.type === 'archive') {
      setSearchQuery(modalState.initialQuery ?? '');
      setPubFilter(modalState.publicationFilter ?? 'All');
      setRegionFilter('All');
    }
  }, [modalState]);

  const copyCitation = (id: string, citation: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(citation).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  const filteredArchive = useMemo(() => {
    return ARCHIVE_RECORDS.filter((rec) => {
      const matchesQuery =
        !searchQuery.trim() ||
        rec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.abstract.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRegion = regionFilter === 'All' || rec.region === regionFilter;
      const matchesPub = pubFilter === 'All' || rec.publication === pubFilter;
      return matchesQuery && matchesRegion && matchesPub;
    });
  }, [searchQuery, regionFilter, pubFilter]);

  if (modalState.type === 'none') return null;

  if (modalState.type === 'article') {
    const article =
      DISPATCH_ARTICLES.find((a) => a.id === modalState.articleId) || DISPATCH_ARTICLES[0];
    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle={`${article.sectionLabel} — ${article.date}`}
        title={article.title}
        maxWidth="max-w-3xl"
      >
        <div className="space-y-6">
          <div className="pb-4 border-b border-neutral-200 text-xs text-neutral-600">
            By <strong className="text-[#1F1F1F]">{article.author}</strong>, {article.affiliation}
          </div>

          <figure>
            <div className="aspect-[16/9] overflow-hidden border border-neutral-200 bg-neutral-100">
              <ResilientImage
                src={article.imageSrc}
                alt={article.imageAlt}
                fallbackTitle={article.title}
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="text-xs font-serif italic text-neutral-600 mt-2">
              {article.figureCaption}
            </figcaption>
          </figure>

          <div className="max-w-prose space-y-4 text-[15px] sm:text-base leading-[1.8] text-[#262626]">
            {article.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="pt-5 border-t border-neutral-200 bg-[#F7F7F7] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">
                Citation
              </p>
              <p className="text-xs text-neutral-700 leading-relaxed">{article.citation}</p>
            </div>
            <button
              type="button"
              onClick={() => copyCitation(article.id, article.citation)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E] transition-colors whitespace-nowrap shrink-0"
            >
              {copiedId === article.id ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Citation</span>
                </>
              )}
            </button>
          </div>
        </div>
      </Modal>
    );
  }

  if (modalState.type === 'archive') {
    const regions = ['All', 'Mediterranean', 'Andes', 'Anatolia', 'Iberia', 'North America'];
    const publications = ['All', 'American Journal of Archaeology', 'Archaeology Magazine'];

    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle="Publication & Field Report Index"
        title="Search the Archive"
        maxWidth="max-w-4xl"
      >
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search
                className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title, author, or region..."
                aria-label="Search archive records"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-neutral-300 text-[#1F1F1F] placeholder:text-neutral-400 focus:outline-none focus:border-[#00447C]"
              />
            </div>
            <div className="md:col-span-3">
              <select
                value={pubFilter}
                onChange={(e) => setPubFilter(e.target.value)}
                aria-label="Filter by publication"
                className="w-full px-3 py-2.5 text-sm bg-white border border-neutral-300 text-[#1F1F1F] focus:outline-none focus:border-[#00447C]"
              >
                {publications.map((pub) => (
                  <option key={pub} value={pub}>
                    {pub === 'All' ? 'All Publications' : pub}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-3">
              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                aria-label="Filter by region"
                className="w-full px-3 py-2.5 text-sm bg-white border border-neutral-300 text-[#1F1F1F] focus:outline-none focus:border-[#00447C]"
              >
                {regions.map((reg) => (
                  <option key={reg} value={reg}>
                    {reg === 'All' ? 'All Regions' : reg}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="text-xs text-neutral-600">
            {filteredArchive.length} {filteredArchive.length === 1 ? 'entry' : 'entries'} found
          </p>

          <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
            {filteredArchive.length === 0 ? (
              <div className="py-10 text-center text-sm text-neutral-500">
                No matching archive entries found. Try clearing your search terms.
              </div>
            ) : (
              filteredArchive.map((rec) => (
                <article key={rec.id} className="py-5 space-y-1.5">
                  <p className="text-xs text-neutral-600">
                    <strong className="text-[#00447C]">{rec.publication}</strong> — {rec.volume} ({rec.region})
                    {rec.openAccess ? ' · Open Access' : ''}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#1F1F1F]">
                    {rec.title}
                  </h3>
                  <p className="text-xs font-bold text-neutral-700">{rec.authors}</p>
                  <p className="text-sm text-neutral-600 leading-relaxed">{rec.abstract}</p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => copyCitation(rec.id, rec.citation)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00447C] hover:underline underline-offset-4"
                    >
                      {copiedId === rec.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Citation Copied</span>
                        </>
                      ) : (
                        <>
                          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy Citation</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </Modal>
    );
  }

  if (modalState.type === 'event') {
    const ev = modalState.event;
    const isConfirmed = rsvpConfirmed === ev.id;
    return (
      <Modal
        isOpen
        onClose={() => {
          setRsvpConfirmed(null);
          onClose();
        }}
        subtitle={`${ev.type ? `${ev.type} — ` : ''}${ev.date}`}
        title={ev.title}
        maxWidth="max-w-2xl"
      >
        <div className="space-y-6">
          <div className="bg-[#F7F7F7] border border-neutral-200 p-4 space-y-2 text-sm">
            <div className="flex items-center gap-2 text-[#1F1F1F]">
              <Calendar className="w-4 h-4 text-[#C4451D]" aria-hidden="true" />
              <span>
                {ev.date}, {ev.time}
              </span>
            </div>
            <div className="flex items-center gap-2 text-[#1F1F1F]">
              <MapPin className="w-4 h-4 text-[#00447C]" aria-hidden="true" />
              <span>{ev.location}</span>
            </div>
            <p className="text-xs text-neutral-600 pt-1">
              Speaker: <strong className="text-[#1F1F1F]">{ev.speaker}</strong> ({ev.speakerAffiliation})
            </p>
          </div>

          <p className="text-[15px] text-neutral-700 leading-relaxed">{ev.abstract}</p>

          {isConfirmed ? (
            <div className="border border-[#00447C]/30 bg-[#00447C]/5 p-5 space-y-2 text-sm">
              <p className="font-bold text-[#00447C]">
                Registration Confirmed for {rsvpName || 'Guest'}
              </p>
              <p className="text-neutral-700">
                Confirmation details have been sent to {rsvpEmail}. Questions? Call {CONTACT_INFO.phoneDisplay} or email {CONTACT_INFO.email}.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setRsvpConfirmed(ev.id);
              }}
              className="space-y-4 pt-3 border-t border-neutral-200"
            >
              <p className="text-xs text-neutral-600">
                Free and open to the public. Register below to reserve a seat or receive the Zoom link.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  placeholder="Full Name"
                  aria-label="Full Name"
                  className="px-3.5 py-2.5 text-sm bg-white border border-neutral-300 focus:outline-none focus:border-[#00447C]"
                />
                <input
                  type="email"
                  required
                  value={rsvpEmail}
                  onChange={(e) => setRsvpEmail(e.target.value)}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  className="px-3.5 py-2.5 text-sm bg-white border border-neutral-300 focus:outline-none focus:border-[#00447C]"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
              >
                Register to Attend
              </button>
            </form>
          )}
        </div>
      </Modal>
    );
  }

  if (modalState.type === 'allEvents') {
    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle="2026–2027 Society Lecture Calendar"
        title="Upcoming Lectures & Screenings"
        maxWidth="max-w-3xl"
      >
        <div className="divide-y divide-neutral-200">
          {events.map((ev) => (
            <div key={ev.id} className="py-5 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#C4451D] mb-1">
                  {ev.date} · {ev.time}{ev.type ? ` · ${ev.type}` : ''}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#1F1F1F]">{ev.title}</h3>
                <p className="text-xs text-neutral-600 mt-1">
                  {ev.speaker} — {ev.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectEvent(ev)}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E] transition-colors whitespace-nowrap shrink-0"
              >
                Details &amp; RSVP
              </button>
            </div>
          ))}
        </div>
      </Modal>
    );
  }

  if (modalState.type === 'newsletter') {
    return (
      <Modal
        isOpen
        onClose={() => {
          setNewsletterConfirmed(false);
          onClose();
        }}
        subtitle="Monthly Email Newsletter"
        title="Subscribe to the e-Update"
        maxWidth="max-w-xl"
      >
        {newsletterConfirmed ? (
          <div className="p-5 bg-[#00447C]/5 border border-[#00447C]/30 text-sm space-y-2">
            <p className="font-bold text-[#00447C]">You Are Subscribed</p>
            <p className="text-neutral-700">
              Our monthly newsletter and lecture notices will be sent to {newsletterEmail}.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setNewsletterConfirmed(true);
            }}
            className="space-y-4"
          >
            <p className="text-sm text-neutral-600 leading-relaxed">
              Stay connected with fieldwork grants, new journal issues, and upcoming local lectures.
            </p>
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="name@example.com"
              aria-label="Email address"
              className="w-full px-4 py-2.5 text-sm bg-white border border-neutral-300 focus:outline-none focus:border-[#00447C]"
            />
            <button
              type="submit"
              className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E] transition-colors"
            >
              Subscribe
            </button>
          </form>
        )}
      </Modal>
    );
  }

  if (modalState.type === 'membership') {
    const tiers = [
      {
        id: 'student' as const,
        name: 'Student Member',
        dues: '$45 / year',
        perks: 'Digital magazine access and eligibility for field school travel grants.',
      },
      {
        id: 'associate' as const,
        name: 'Society Member',
        dues: '$95 / year',
        perks: 'Print & digital magazine subscription, local society affiliation, and publication discounts.',
      },
      {
        id: 'patron' as const,
        name: 'Sustaining Patron',
        dues: '$250 / year',
        perks: 'Full journal and monograph archive access plus annual symposium invitation.',
      },
    ];

    return (
      <Modal
        isOpen
        onClose={() => {
          setMembershipConfirmed(false);
          onClose();
        }}
        subtitle="Join the Institute"
        title="Annual Membership"
        maxWidth="max-w-2xl"
      >
        {membershipConfirmed ? (
          <div className="p-5 bg-[#00447C]/5 border border-[#00447C]/30 text-sm space-y-2">
            <p className="font-bold text-[#00447C]">Membership Selection Saved</p>
            <p className="text-neutral-700">
              Selected level: <strong>{tiers.find((t) => t.id === selectedTier)?.name}</strong>. For assistance with institutional memberships, contact {CONTACT_INFO.email} or call {CONTACT_INFO.phoneDisplay}.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="space-y-3">
              {tiers.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTier(tier.id)}
                  className={`w-full text-left p-4 border transition-colors ${
                    selectedTier === tier.id
                      ? 'border-[#00447C] bg-[#00447C]/5'
                      : 'border-neutral-300 bg-white hover:border-neutral-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 mb-1">
                    <span className="font-serif text-xl font-semibold text-[#1F1F1F]">
                      {tier.name}
                    </span>
                    <span className="text-sm font-bold text-[#C4451D]">
                      {tier.dues}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-600">{tier.perks}</p>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMembershipConfirmed(true)}
              className="px-6 py-3 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
            >
              Continue Membership Application
            </button>
          </div>
        )}
      </Modal>
    );
  }

  if (modalState.type === 'donate') {
    const amounts = [50, 100, 250, 500];
    const funds = [
      'Site Preservation Grants',
      'Carpenter-Lancaster Field Fellowships',
      'American Journal of Archaeology Endowment',
    ];

    return (
      <Modal
        isOpen
        onClose={() => {
          setDonationConfirmed(false);
          onClose();
        }}
        subtitle="Support Fieldwork & Heritage Preservation"
        title="Make a Gift"
        maxWidth="max-w-xl"
      >
        {donationConfirmed ? (
          <div className="p-5 bg-[#00447C]/5 border border-[#00447C]/30 text-sm space-y-2">
            <p className="font-bold text-[#00447C]">
              Thank You for Your ${donationAmount} Gift
            </p>
            <p className="text-neutral-700">
              Designated for: <strong>{donationFund}</strong>. For planned giving or wire transfers, please contact {CONTACT_INFO.email} or call {CONTACT_INFO.phoneDisplay}.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2">
                Select Gift Amount
              </p>
              <div className="grid grid-cols-4 gap-2">
                {amounts.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setDonationAmount(amt)}
                    className={`py-2.5 text-sm font-bold border transition-colors ${
                      donationAmount === amt
                        ? 'bg-[#00447C] text-white border-[#00447C]'
                        : 'bg-white text-[#1F1F1F] border-neutral-300 hover:border-[#00447C]'
                    }`}
                  >
                    ${amt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="donation-fund-select"
                className="block text-xs font-bold uppercase tracking-wider text-neutral-600 mb-2"
              >
                Designation
              </label>
              <select
                id="donation-fund-select"
                value={donationFund}
                onChange={(e) => setDonationFund(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 focus:outline-none focus:border-[#00447C]"
              >
                {funds.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setDonationConfirmed(true)}
              className="w-full py-3 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
            >
              Give ${donationAmount}
            </button>
          </div>
        )}
      </Modal>
    );
  }

  if (modalState.type === 'fieldSchool') {
    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle="Summer 2027 Field Season"
        title="Balkan Heritage Field School"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
          <p>
            Co-organized with regional museums and university partners, the Summer 2027 season offers intensive field training in stratigraphic excavation, Roman floor mosaic conservation, and archaeological survey.
          </p>
          <div className="border-t border-b border-neutral-200 divide-y divide-neutral-200">
            <div className="py-3 flex justify-between gap-4">
              <span className="font-bold text-[#1F1F1F]">Apollonia Pontica Excavation</span>
              <span className="text-neutral-600">May 24 – June 21, 2027</span>
            </div>
            <div className="py-3 flex justify-between gap-4">
              <span className="font-bold text-[#1F1F1F]">Stobi Mosaic Conservation Workshop</span>
              <span className="text-neutral-600">July 5 – August 2, 2027</span>
            </div>
          </div>
          <p className="text-xs text-neutral-600">
            Need-based student stipends are available. Request syllabus and credit transfer forms at {CONTACT_INFO.email}.
          </p>
        </div>
      </Modal>
    );
  }

  if (modalState.type === 'memberPortal') {
    return (
      <Modal
        isOpen
        onClose={() => {
          setMemberSignInNote(false);
          onClose();
        }}
        subtitle="Member Account Access"
        title="Login or Register"
        maxWidth="max-w-md"
      >
        {memberSignInNote ? (
          <div className="p-4 bg-[#00447C]/5 border border-[#00447C]/30 text-sm text-neutral-700">
            A sign-in link has been sent to {memberEmail}. Need help accessing your account? Call {CONTACT_INFO.phoneDisplay}.
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setMemberSignInNote(true);
            }}
            className="space-y-4"
          >
            <p className="text-sm text-neutral-600">
              Enter the email address associated with your membership or library subscription.
            </p>
            <input
              type="email"
              required
              value={memberEmail}
              onChange={(e) => setMemberEmail(e.target.value)}
              placeholder="name@example.com"
              aria-label="Member email"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 focus:outline-none focus:border-[#00447C]"
            />
            <button
              type="submit"
              className="w-full py-2.5 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E] transition-colors"
            >
              Continue
            </button>
          </form>
        )}
      </Modal>
    );
  }

  if (modalState.type === 'financials') {
    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle="Annual Reporting"
        title="Audited Financial Statements"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
          <p>
            Our financial records are audited each fiscal year by an independent public accounting firm. Complete Form 990 filings and annual reports are available upon request from {CONTACT_INFO.email} or by calling {CONTACT_INFO.phoneDisplay}.
          </p>
          <div className="border-t border-b border-neutral-200 divide-y divide-neutral-200 text-sm">
            <div className="py-3 flex justify-between">
              <span>Excavation Grants, Fellowships &amp; Site Preservation</span>
              <span className="font-bold text-[#00447C]">64%</span>
            </div>
            <div className="py-3 flex justify-between">
              <span>Publications &amp; Public Lecture Programs</span>
              <span className="font-bold text-[#00447C]">27%</span>
            </div>
            <div className="py-3 flex justify-between">
              <span>Administration &amp; Fundraising</span>
              <span className="text-neutral-600">9%</span>
            </div>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      isOpen
      onClose={onClose}
      subtitle="Institutional Standards"
      title="Code of Ethics & Provenance Policy"
      maxWidth="max-w-2xl"
    >
      <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
        <p>
          All Institute publications and sponsored field projects uphold the 1970 UNESCO Convention standards prohibiting the initial scholarly publication of unprovenanced antiquities.
        </p>
        <p>
          North American fieldwork complies with applicable heritage protection laws, tribal consultation protocols, and open-access site conservation reporting. Questions regarding ethics compliance may be directed to {CONTACT_INFO.email}.
        </p>
      </div>
    </Modal>
  );
};
