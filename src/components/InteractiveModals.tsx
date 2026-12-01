import React, { useState, useMemo, useEffect } from 'react';
import { Check, Copy, Search, Calendar, MapPin, BookOpen, Phone, Mail } from 'lucide-react';
import {
  ArchaeologistProfile,
  IMAGES,
  InstitutionalPage,
  SiteCMSData,
  UpcomingEvent,
} from '../data/instituteData';
import { Modal } from './Modal';
import { ResilientImage } from './ResilientImage';
import { sanitizeImageUrl } from '../lib/supabaseClient';

export type ActiveModalState =
  | { type: 'none' }
  | { type: 'article'; articleId: string }
  | { type: 'dispatches' }
  | { type: 'magazine' }
  | { type: 'archive'; publicationFilter?: string; initialQuery?: string }
  | { type: 'event'; event: UpcomingEvent }
  | { type: 'allEvents' }
  | { type: 'fieldSchool' }
  | { type: 'archaeologist'; profile: ArchaeologistProfile }
  | { type: 'page'; pageId: InstitutionalPage['id'] }
  | { type: 'contact'; topic?: string };

interface InteractiveModalsProps {
  siteData: SiteCMSData;
  modalState: ActiveModalState;
  onClose: () => void;
  onSelectEvent: (ev: UpcomingEvent) => void;
  onSelectArticle: (articleId: string) => void;
  onOpenContact: (topic?: string) => void;
}

export const InteractiveModals: React.FC<InteractiveModalsProps> = ({
  siteData,
  modalState,
  onClose,
  onSelectEvent,
  onSelectArticle,
  onOpenContact,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState<string>('All');
  const [pubFilter, setPubFilter] = useState<string>('All');
  const [selectedFeatureId, setSelectedFeatureId] = useState(
    siteData.magazineIssue.features[0]?.id || ''
  );

  // Contact form state (used in Contact Us & Event inquiry)
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactConfirmed, setContactConfirmed] = useState<string | null>(null);

  const safePhoneHref = siteData.contact.phoneHref.startsWith('tel:')
    ? siteData.contact.phoneHref
    : `tel:${siteData.contact.phoneDisplay.replace(/[^0-9+]/g, '')}`;

  useEffect(() => {
    if (modalState.type === 'archive') {
      setSearchQuery(modalState.initialQuery ?? '');
      setPubFilter(modalState.publicationFilter ?? 'All');
      setRegionFilter('All');
    }
    if (modalState.type === 'magazine' && siteData.magazineIssue.features.length > 0) {
      const exists = siteData.magazineIssue.features.some((f) => f.id === selectedFeatureId);
      if (!exists) {
        setSelectedFeatureId(siteData.magazineIssue.features[0].id);
      }
    }
    setContactConfirmed(null);
  }, [modalState, siteData.magazineIssue.features, selectedFeatureId]);

  const copyCitation = (id: string, citation: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(citation).catch(() => {});
    }
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2200);
  };

  const filteredArchive = useMemo(() => {
    return siteData.archiveRecords.filter((rec) => {
      const matchesQuery =
        !searchQuery.trim() ||
        rec.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.authors.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.abstract.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rec.keyData.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRegion = regionFilter === 'All' || rec.region === regionFilter;
      const matchesPub = pubFilter === 'All' || rec.publication === pubFilter;
      return matchesQuery && matchesRegion && matchesPub;
    });
  }, [siteData.archiveRecords, searchQuery, regionFilter, pubFilter]);

  if (modalState.type === 'none') return null;

  // 1. Full News / Field Report Article Reader
  if (modalState.type === 'article') {
    const article =
      siteData.dispatches.find((a) => a.id === modalState.articleId) ||
      siteData.dispatches[0];
    if (!article) return null;

    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle={`${article.sectionLabel} — ${article.date} — ${article.region}`}
        title={article.title}
        maxWidth="max-w-4xl"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-4 border-b border-neutral-200 text-xs text-neutral-700">
            <div>
              <span className="font-bold block text-neutral-500 uppercase">Author / Office</span>
              <span>{article.author}</span>
            </div>
            <div>
              <span className="font-bold block text-neutral-500 uppercase">Site / Program</span>
              <span>{article.siteName}</span>
            </div>
            <div>
              <span className="font-bold block text-neutral-500 uppercase">Lead / Affiliation</span>
              <span>{article.affiliation}</span>
            </div>
          </div>

          <figure>
            <div className="aspect-[16/9] overflow-hidden border border-neutral-200 bg-neutral-100">
              <ResilientImage
                src={sanitizeImageUrl(article.imageSrc, IMAGES.heroForum)}
                alt={article.imageAlt}
                fallbackTitle={article.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="text-xs font-serif italic text-neutral-600 mt-2">
              {article.figureCaption}
            </figcaption>
          </figure>

          <div className="bg-[#F7F7F7] border border-neutral-200 p-4 sm:p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#00447C] mb-2">
              Key Excavation &amp; Program Summary
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#262626]">
              {article.keyFindings.map((finding, idx) => (
                <li key={idx}>{finding}</li>
              ))}
            </ul>
          </div>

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
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => copyCitation(article.id, article.citation)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E] transition-colors whitespace-nowrap"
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
              <button
                type="button"
                onClick={() => onOpenContact(article.title)}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors whitespace-nowrap"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </Modal>
    );
  }

  // 2. Complete Dispatches & News Index
  if (modalState.type === 'dispatches') {
    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle="All Field Reports, Grants & Press Releases"
        title="News & Excavation Dispatches"
        maxWidth="max-w-4xl"
      >
        <div className="divide-y divide-neutral-200">
          {siteData.dispatches.map((art) => (
            <article key={art.id} className="py-5 first:pt-0 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C4451D]">
                {art.sectionLabel} · {art.date} · {art.region}
              </p>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1F1F]">
                {art.title}
              </h3>
              <p className="text-sm text-neutral-700 leading-relaxed">{art.excerpt}</p>
              <div className="pt-1 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectArticle(art.id)}
                  className="text-xs font-bold uppercase tracking-wider text-[#00447C] hover:underline underline-offset-4"
                >
                  Read Full Report →
                </button>
                <span className="text-xs text-neutral-500">Director: {art.director}</span>
              </div>
            </article>
          ))}
        </div>
      </Modal>
    );
  }

  // 3. Full Interactive Archaeology Magazine Issue Reader
  if (modalState.type === 'magazine') {
    const activeFeature =
      siteData.magazineIssue.features.find((f) => f.id === selectedFeatureId) ||
      siteData.magazineIssue.features[0];

    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle={siteData.magazineIssue.issueTitle}
        title="Archaeology Magazine — Issue Explorer"
        maxWidth="max-w-5xl"
      >
        <div className="space-y-6">
          <p className="text-sm text-neutral-700 leading-relaxed bg-[#F7F7F7] border border-neutral-200 p-4">
            {siteData.magazineIssue.editorNote}
          </p>

          {activeFeature ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Table of Contents Navigation */}
              <div className="lg:col-span-4 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                  In This Issue
                </p>
                {siteData.magazineIssue.features.map((feat) => {
                  const isSelected = feat.id === activeFeature.id;
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => setSelectedFeatureId(feat.id)}
                      className={`w-full text-left p-3.5 border transition-colors ${
                        isSelected
                          ? 'border-[#00447C] bg-[#00447C]/5'
                          : 'border-neutral-200 bg-white hover:border-neutral-400'
                      }`}
                    >
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C4451D]">
                        {feat.department} · {feat.pageRange}
                      </span>
                      <span className="block font-serif text-lg font-semibold text-[#1F1F1F] leading-snug mt-0.5">
                        {feat.title}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Active Feature Article Reader */}
              <div className="lg:col-span-8 space-y-4 border-t lg:border-t-0 lg:border-l border-neutral-200 pt-5 lg:pt-0 lg:pl-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#00447C]">
                    {activeFeature.department} · {activeFeature.pageRange}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1F1F1F] mt-1">
                    {activeFeature.title}
                  </h3>
                  <p className="text-xs text-neutral-600 mt-1">{activeFeature.byline}</p>
                </div>

                <p className="text-sm font-bold text-neutral-800 leading-relaxed">
                  {activeFeature.summary}
                </p>

                {activeFeature.imageSrc && (
                  <figure>
                    <div className="aspect-[4/3] max-w-lg overflow-hidden border border-neutral-200 bg-neutral-100">
                      <ResilientImage
                        src={sanitizeImageUrl(activeFeature.imageSrc, IMAGES.andeanMasonry)}
                        alt={activeFeature.imageAlt || activeFeature.title}
                        fallbackTitle={activeFeature.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    {activeFeature.imageCaption && (
                      <figcaption className="text-xs font-serif italic text-neutral-600 mt-2">
                        {activeFeature.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                <div className="space-y-3.5 text-[15px] leading-[1.75] text-[#262626]">
                  {activeFeature.body.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-neutral-600">
                    Institutional print &amp; library subscriptions: {siteData.contact.phoneDisplay}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenContact(`Archaeology Magazine — ${activeFeature.title}`)}
                    className="px-5 py-2 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
                  >
                    Contact Editorial Desk
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-sm text-neutral-600">No features are listed for this issue yet.</p>
          )}
        </div>
      </Modal>
    );
  }

  // 4. Archive Search & Journal Catalog
  if (modalState.type === 'archive') {
    const regions = [
      'All',
      'Mediterranean',
      'Egypt & Near East',
      'Andes',
      'Anatolia',
      'Iberia',
      'North America',
    ];
    const publications = ['All', 'American Journal of Archaeology', 'Archaeology Magazine'];

    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle="Peer-Reviewed Journal & Magazine Index"
        title="Publications & Field Report Archive"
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
                placeholder="Search title, author, site, or methodology..."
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

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-600">
            <span>
              Showing {filteredArchive.length}{' '}
              {filteredArchive.length === 1 ? 'record' : 'records'}
            </span>
            <button
              type="button"
              onClick={() => onOpenContact('Archive & Offprint Request')}
              className="text-[#00447C] font-bold hover:underline"
            >
              Request an Offprint via Contact Us →
            </button>
          </div>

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
                  <p className="text-xs text-neutral-500">Key Data: {rec.keyData}</p>
                  <div className="pt-1 flex flex-wrap items-center gap-4">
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

  // 5. Event Details & Direct Contact Inquiry
  if (modalState.type === 'event') {
    const ev = modalState.event;
    const isSent = contactConfirmed === ev.id;
    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle={`${ev.type} — ${ev.date}`}
        title={ev.title}
        maxWidth="max-w-2xl"
      >
        <div className="space-y-5">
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
            <p className="text-xs text-neutral-700 pt-1">
              <strong>Speaker:</strong> {ev.speaker} ({ev.speakerAffiliation}) — {ev.speakerBio}
            </p>
          </div>

          <p className="text-[15px] text-neutral-700 leading-relaxed">{ev.abstract}</p>

          <p className="text-xs text-neutral-600 bg-[#F7F7F7] px-3.5 py-2.5 border border-neutral-200">
            <strong>Recommended Reading:</strong> {ev.recommendedReading}
          </p>

          {isSent ? (
            <div className="border border-[#00447C]/30 bg-[#00447C]/5 p-5 space-y-2 text-sm">
              <p className="font-bold text-[#00447C]">Inquiry Sent to Event Coordinator</p>
              <p className="text-neutral-700">
                Thank you, {contactName}. Seating or Zoom access details for this lecture will be sent to {contactEmail}. You may also call {siteData.contact.phoneDisplay} or email {siteData.contact.email}.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContactConfirmed(ev.id);
              }}
              className="space-y-3 pt-3 border-t border-neutral-200"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                Contact Us to Reserve a Seat or Request Accessibility Details
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your Name"
                  aria-label="Your Name"
                  className="px-3.5 py-2 text-sm bg-white border border-neutral-300 focus:outline-none focus:border-[#00447C]"
                />
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  className="px-3.5 py-2 text-sm bg-white border border-neutral-300 focus:outline-none focus:border-[#00447C]"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
              >
                Contact Coordinator
              </button>
            </form>
          )}
        </div>
      </Modal>
    );
  }

  // 6. Full Lecture Calendar
  if (modalState.type === 'allEvents') {
    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle="2026–2027 Society Lecture Calendar"
        title="All Upcoming Lectures, Screenings & Symposia"
        maxWidth="max-w-3xl"
      >
        <div className="divide-y divide-neutral-200">
          {siteData.events.map((ev) => (
            <div key={ev.id} className="py-5 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#C4451D] mb-1">
                  {ev.date} · {ev.time} · {ev.type}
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
                View Details
              </button>
            </div>
          ))}
        </div>
      </Modal>
    );
  }

  // 7. Field School Detailed Syllabus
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

  // 8. Prominent Archaeologist Full Biography & Landmark Project Modal
  if (modalState.type === 'archaeologist') {
    const person = modalState.profile;
    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle={`${person.eraCategory} · ${person.region}`}
        title={person.name}
        maxWidth="max-w-4xl"
      >
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-4 border-b border-neutral-200 text-xs text-neutral-700">
            <div>
              <span className="font-bold block text-neutral-500 uppercase">Dates / Role</span>
              <span>{person.datesOrRole}</span>
            </div>
            <div>
              <span className="font-bold block text-neutral-500 uppercase">Institution / School</span>
              <span>{person.affiliation}</span>
            </div>
            <div>
              <span className="font-bold block text-neutral-500 uppercase">Landmark Project</span>
              <span>{person.landmarkProject}</span>
            </div>
          </div>

          <figure>
            <div className="aspect-[16/10] overflow-hidden border border-neutral-200 bg-neutral-100">
              <ResilientImage
                src={sanitizeImageUrl(person.imageSrc, IMAGES.heroForum)}
                alt={person.imageAlt}
                fallbackTitle={person.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="text-xs font-serif italic text-neutral-600 mt-2">
              {person.landmarkProject} — {person.region}
            </figcaption>
          </figure>

          <p className="text-base font-bold text-[#1F1F1F] leading-relaxed">
            {person.summary}
          </p>

          <div className="space-y-2 text-[15px] text-neutral-700 leading-relaxed">
            <h3 className="font-serif text-xl font-semibold text-[#00447C]">
              Historical &amp; Methodological Significance
            </h3>
            <p>{person.historicalSignificance}</p>
          </div>

          {person.projectHistory.length > 0 && (
            <div className="bg-[#F7F7F7] border border-neutral-200 p-4 sm:p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#00447C] mb-2">
                Landmark Excavations &amp; Project History
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#262626]">
                {person.projectHistory.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {person.keyPublications.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                Selected Publications &amp; Archives
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-700">
                {person.keyPublications.map((pub, idx) => (
                  <li key={idx}>{pub}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3 bg-[#F7F7F7] p-4">
            <span className="text-xs text-neutral-600">
              Archive &amp; archival citation questions: {siteData.contact.phoneDisplay} · {siteData.contact.email}
            </span>
            <button
              type="button"
              onClick={() => onOpenContact(`Archaeologist Archive — ${person.name}`)}
              className="px-5 py-2 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
            >
              Contact Archival Desk
            </button>
          </div>
        </div>
      </Modal>
    );
  }

  // 9. Institutional Pages (About, Grants, Preservation, Financials, Ethics)
  if (modalState.type === 'page') {
    const page = siteData.pages[modalState.pageId];
    return (
      <Modal
        isOpen
        onClose={onClose}
        subtitle={page.subtitle}
        title={page.title}
        maxWidth="max-w-3xl"
      >
        <div className="space-y-6 text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
          <p className="font-bold text-[#1F1F1F]">{page.intro}</p>
          {page.sections.map((sec, idx) => (
            <div key={idx} className="pt-4 border-t border-neutral-200 space-y-2.5">
              <h3 className="font-serif text-xl font-semibold text-[#00447C]">
                {sec.heading}
              </h3>
              <p>{sec.body}</p>
              {sec.items && (
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#262626]">
                  {sec.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3 bg-[#F7F7F7] p-4">
            <span className="text-xs text-neutral-600">
              Questions? Call {siteData.contact.phoneDisplay} or email {siteData.contact.email}.
            </span>
            <button
              type="button"
              onClick={() => onOpenContact(page.title)}
              className="px-5 py-2 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
            >
              Contact Us
            </button>
          </div>
        </div>
      </Modal>
    );
  }

  // 10. Contact Us Modal (replaces all Login / Sign Up dialogs)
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
