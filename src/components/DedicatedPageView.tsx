import React, { useState, useMemo, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  Copy,
  MapPin,
  Search,
} from 'lucide-react';
import {
  EditorialSection,
  IMAGES,
  InstitutionalPage,
  QAItem,
  SiteCMSData,
} from '../data/instituteData';
import { ResilientImage } from './ResilientImage';
import { sanitizeExternalUrl, sanitizeImageUrl } from '../lib/supabaseClient';

export type DedicatedViewState =
  | { type: 'home' }
  | { type: 'article'; articleId: string }
  | { type: 'dispatches' }
  | { type: 'magazine'; featureId?: string }
  | { type: 'archaeologist'; profileId: string }
  | { type: 'history' }
  | { type: 'event'; eventId: string }
  | { type: 'page'; pageId: InstitutionalPage['id'] }
  | { type: 'archive'; publicationFilter?: string; initialQuery?: string };

interface DedicatedPageViewProps {
  siteData: SiteCMSData;
  viewState: Exclude<DedicatedViewState, { type: 'home' }>;
  onNavigateHome: () => void;
  onNavigateView: (next: DedicatedViewState) => void;
  onOpenContact: (topic?: string) => void;
}

const EditorialSectionsBlock: React.FC<{
  sections?: EditorialSection[];
  qaItems?: QAItem[];
}> = ({ sections, qaItems }) => {
  return (
    <>
      {sections && sections.length > 0 && (
        <div className="space-y-8 pt-2">
          {sections.map((section, idx) => (
            <section
              key={idx}
              className="pt-6 border-t border-neutral-200 space-y-3.5"
            >
              <h2 className="font-serif text-2xl sm:text-[1.7rem] text-[#00447C] font-normal leading-snug">
                {section.heading}
              </h2>
              <div className="space-y-3.5 text-[15px] sm:text-base leading-[1.85] text-[#262626] max-w-3xl">
                {section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-2 text-[15px] leading-relaxed text-[#262626] max-w-3xl pt-1">
                  {section.bullets.map((item, bIdx) => (
                    <li key={bIdx}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      )}

      {qaItems && qaItems.length > 0 && (
        <section className="pt-6 border-t border-neutral-200 space-y-4">
          <h2 className="font-serif text-2xl sm:text-[1.7rem] text-[#00447C] font-normal leading-snug">
            Q&amp;A Highlights
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {qaItems.map((qa, idx) => (
              <div
                key={idx}
                className="bg-[#F7F7F7] border border-neutral-200 p-5 space-y-2"
              >
                <p className="font-bold text-[#1F1F1F] text-sm sm:text-base">
                  Q: {qa.question}
                </p>
                <p className="text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
                  {qa.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
};

export const DedicatedPageView: React.FC<DedicatedPageViewProps> = ({
  siteData,
  viewState,
  onNavigateHome,
  onNavigateView,
  onOpenContact,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedFeatureId, setSelectedFeatureId] = useState<string>(
    viewState.type === 'magazine' && viewState.featureId
      ? viewState.featureId
      : siteData.magazineIssue.features[0]?.id || ''
  );

  const [searchQuery, setSearchQuery] = useState(
    viewState.type === 'archive' ? viewState.initialQuery ?? '' : ''
  );
  const [pubFilter, setPubFilter] = useState(
    viewState.type === 'archive' ? viewState.publicationFilter ?? 'All' : 'All'
  );
  const [regionFilter, setRegionFilter] = useState('All');

  const [eventContactName, setEventContactName] = useState('');
  const [eventContactEmail, setEventContactEmail] = useState('');
  const [eventSentId, setEventSentId] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [viewState]);

  useEffect(() => {
    if (viewState.type === 'archive') {
      setSearchQuery(viewState.initialQuery ?? '');
      setPubFilter(viewState.publicationFilter ?? 'All');
      setRegionFilter('All');
    }
    if (viewState.type === 'magazine') {
      if (viewState.featureId) {
        setSelectedFeatureId(viewState.featureId);
      } else if (siteData.magazineIssue.features.length > 0) {
        const exists = siteData.magazineIssue.features.some(
          (f) => f.id === selectedFeatureId
        );
        if (!exists) {
          setSelectedFeatureId(siteData.magazineIssue.features[0].id);
        }
      }
    }
  }, [viewState, siteData.magazineIssue.features, selectedFeatureId]);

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

  const topBreadCrumb = (() => {
    switch (viewState.type) {
      case 'article':
        return 'News & Feature Dispatch';
      case 'dispatches':
        return 'All Dispatches & Field Reports';
      case 'magazine':
        return 'Archaeology Magazine';
      case 'archaeologist':
        return 'Prominent Archaeologists & Projects';
      case 'history':
        return 'History & Projects (1884–2026)';
      case 'event':
        return 'Featured Lecture & Event';
      case 'page':
        return siteData.pages[viewState.pageId]?.subtitle || 'Institutional Dossier';
      case 'archive':
        return 'Publications Archive';
    }
  })();

  return (
    <div className="bg-white w-full pb-14">
      {/* Sub-Header Navigation Bar */}
      <div className="bg-[#F7F7F7] border-b border-neutral-200 w-full">
        <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Website</span>
            </button>
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              {topBreadCrumb}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigateView({ type: 'magazine' })}
              className="px-3 py-1.5 text-xs font-bold text-[#00447C] hover:underline underline-offset-4"
            >
              Magazine Issue
            </button>
            <button
              type="button"
              onClick={() => onNavigateView({ type: 'history' })}
              className="px-3 py-1.5 text-xs font-bold text-[#00447C] hover:underline underline-offset-4"
            >
              History &amp; Timeline
            </button>
            <button
              type="button"
              onClick={() => onOpenContact(topBreadCrumb)}
              className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Main Dedicated Page Container */}
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 sm:pt-12">
        {/* 1. DEDICATED ARTICLE / FEATURE PAGE */}
        {viewState.type === 'article' &&
          (() => {
            const article =
              siteData.dispatches.find((a) => a.id === viewState.articleId) ||
              siteData.dispatches[0];
            if (!article) return null;
            const externalHref = sanitizeExternalUrl(article.externalUrl);

            return (
              <article className="space-y-7">
                <header className="space-y-3 border-b border-neutral-200 pb-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C4451D]">
                    {article.sectionLabel} · {article.date} · {article.region}
                  </p>
                  <h1 className="font-serif text-3xl sm:text-5xl text-[#1F1F1F] font-normal leading-tight">
                    {article.title}
                  </h1>
                  <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-3xl">
                    {article.excerpt}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs text-neutral-700">
                    <div>
                      <span className="font-bold block text-neutral-500 uppercase">
                        Author / Office
                      </span>
                      <span>{article.author}</span>
                    </div>
                    <div>
                      <span className="font-bold block text-neutral-500 uppercase">
                        Site / Program
                      </span>
                      <span>{article.siteName}</span>
                    </div>
                    <div>
                      <span className="font-bold block text-neutral-500 uppercase">
                        Director / Affiliation
                      </span>
                      <span>{article.director} — {article.affiliation}</span>
                    </div>
                  </div>
                </header>

                <figure className="max-w-4xl">
                  <div className="aspect-[16/10] overflow-hidden border border-neutral-200 bg-neutral-100">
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

                {article.keyFindings.length > 0 && (
                  <div className="bg-[#F7F7F7] border border-neutral-200 p-5 sm:p-6 max-w-4xl">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#00447C] mb-2.5">
                      Key Findings &amp; Highlights
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-[#262626]">
                      {article.keyFindings.map((finding, idx) => (
                        <li key={idx}>{finding}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-4 text-[15px] sm:text-base leading-[1.85] text-[#262626] max-w-3xl">
                  {article.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <EditorialSectionsBlock
                  sections={article.longSections}
                  qaItems={article.qaItems}
                />

                {externalHref && (
                  <div className="pt-2">
                    <a
                      href={externalHref}
                      target="_top"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E] transition-colors"
                    >
                      <span>Open Official External Dispatch</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <div className="pt-6 border-t border-neutral-200 bg-[#F7F7F7] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1">
                      Citation
                    </p>
                    <p className="text-xs text-neutral-700 leading-relaxed">
                      {article.citation}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => copyCitation(article.id, article.citation)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E] transition-colors"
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
                      className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
                    >
                      Contact Us
                    </button>
                  </div>
                </div>
              </article>
            );
          })()}

        {/* 2. DEDICATED ALL DISPATCHES PAGE */}
        {viewState.type === 'dispatches' && (
          <div className="space-y-8">
            <header className="border-b border-neutral-200 pb-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C4451D]">
                All Field Reports, Features &amp; Press Releases
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl text-[#00447C] font-normal mt-1">
                News &amp; Excavation Dispatches
              </h1>
            </header>

            <div className="divide-y divide-neutral-200 border-b border-neutral-200">
              {siteData.dispatches.map((art) => {
                const externalHref = sanitizeExternalUrl(art.externalUrl);
                return (
                  <article
                    key={art.id}
                    className="py-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
                  >
                    <div className="md:col-span-3 aspect-[16/10] overflow-hidden border border-neutral-200 bg-neutral-100">
                      <ResilientImage
                        src={sanitizeImageUrl(art.imageSrc, IMAGES.heroForum)}
                        alt={art.imageAlt}
                        fallbackTitle={art.title}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="md:col-span-9 space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#C4451D]">
                        {art.sectionLabel} · {art.date} · {art.region}
                      </p>
                      <h2 className="font-serif text-2xl font-semibold text-[#1F1F1F]">
                        {art.title}
                      </h2>
                      <p className="text-sm text-neutral-700 leading-relaxed">
                        {art.excerpt}
                      </p>
                      <div className="pt-2 flex flex-wrap items-center gap-4">
                        {externalHref ? (
                          <a
                            href={externalHref}
                            target="_top"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00447C] hover:underline underline-offset-4"
                          >
                            <span>Read on Archaeological.org</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              onNavigateView({ type: 'article', articleId: art.id })
                            }
                            className="text-xs font-bold uppercase tracking-wider text-[#00447C] hover:underline underline-offset-4"
                          >
                            Read Full Dedicated Report →
                          </button>
                        )}
                        <span className="text-xs text-neutral-500">
                          Lead: {art.director}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* 3. DEDICATED ARCHAEOLOGY MAGAZINE FULL ISSUE PAGE */}
        {viewState.type === 'magazine' &&
          (() => {
            const localFeatures = siteData.magazineIssue.features.filter(
              (f) => !sanitizeExternalUrl(f.externalUrl)
            );
            const activeFeature =
              siteData.magazineIssue.features.find(
                (f) =>
                  f.id === selectedFeatureId && !sanitizeExternalUrl(f.externalUrl)
              ) ||
              localFeatures[0] ||
              siteData.magazineIssue.features[0];
            const issueExternalHref = sanitizeExternalUrl(
              siteData.magazineIssue.externalUrl
            );

            return (
              <div className="space-y-8">
                <header className="border-b border-neutral-200 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#C4451D]">
                      {siteData.magazineIssue.issueTitle}
                    </p>
                    <h1 className="font-serif text-3xl sm:text-5xl text-[#00447C] font-normal mt-1">
                      Archaeology Magazine — Issue &amp; Feature Stories
                    </h1>
                    <p className="text-sm sm:text-[15px] text-neutral-700 leading-relaxed mt-3 max-w-3xl">
                      {siteData.magazineIssue.editorNote}
                    </p>
                  </div>
                  {issueExternalHref && (
                    <a
                      href={issueExternalHref}
                      target="_top"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>View Full Issue on Archaeology.org</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </header>

                {activeFeature && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Sidebar Table of Contents: local stories open in full reader, external stories redirect straight to Archaeology.org */}
                    <aside className="lg:col-span-4 space-y-2.5 lg:sticky lg:top-24">
                      <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
                        In This Issue
                      </p>
                      {siteData.magazineIssue.features.map((feat) => {
                        const featExternalUrl = sanitizeExternalUrl(feat.externalUrl);
                        if (featExternalUrl) {
                          return (
                            <a
                              key={feat.id}
                              href={featExternalUrl}
                              target="_top"
                              rel="noopener noreferrer"
                              className="block w-full text-left p-4 border border-neutral-200 bg-white hover:border-[#00447C] hover:bg-[#00447C]/5 transition-colors group"
                            >
                              <span className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#C4451D]">
                                <span>
                                  {feat.department} · {feat.pageRange}
                                </span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-[#00447C]" aria-hidden="true" />
                              </span>
                              <span className="block font-serif text-lg font-semibold text-[#1F1F1F] group-hover:text-[#00447C] leading-snug mt-1">
                                {feat.title}
                              </span>
                            </a>
                          );
                        }

                        const isSelected = feat.id === activeFeature.id;
                        return (
                          <button
                            key={feat.id}
                            type="button"
                            onClick={() => setSelectedFeatureId(feat.id)}
                            className={`w-full text-left p-4 border transition-colors ${
                              isSelected
                                ? 'border-[#00447C] bg-[#00447C]/5'
                                : 'border-neutral-200 bg-white hover:border-neutral-400'
                            }`}
                          >
                            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#C4451D]">
                              {feat.department} · {feat.pageRange}
                            </span>
                            <span className="block font-serif text-lg font-semibold text-[#1F1F1F] leading-snug mt-1">
                              {feat.title}
                            </span>
                          </button>
                        );
                      })}
                    </aside>

                    {/* Full Uncondensed Feature Reader */}
                    <article className="lg:col-span-8 space-y-6 lg:border-l border-neutral-200 lg:pl-8">
                      <header className="space-y-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#00447C]">
                          {activeFeature.department} · {activeFeature.pageRange}
                        </p>
                        <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1F1F1F] leading-tight">
                          {activeFeature.title}
                        </h2>
                        <p className="text-xs text-neutral-600">{activeFeature.byline}</p>
                      </header>

                      <p className="text-base font-bold text-neutral-800 leading-relaxed">
                        {activeFeature.summary}
                      </p>

                      {activeFeature.imageSrc && (
                        <figure className="max-w-xl">
                          <div className="aspect-[4/3] overflow-hidden border border-neutral-200 bg-neutral-100">
                            <ResilientImage
                              src={sanitizeImageUrl(
                                activeFeature.imageSrc,
                                IMAGES.andeanMasonry
                              )}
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

                      <div className="space-y-4 text-[15px] sm:text-base leading-[1.85] text-[#262626] max-w-3xl">
                        {activeFeature.body.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>

                      <EditorialSectionsBlock
                        sections={activeFeature.longSections}
                        qaItems={activeFeature.qaItems}
                      />

                      <div className="pt-6 border-t border-neutral-200 bg-[#F7F7F7] p-5 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs text-neutral-600">
                          Editorial &amp; Print Subscriptions: {siteData.contact.phoneDisplay} ·{' '}
                          {siteData.contact.email}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenContact(`Archaeology Magazine — ${activeFeature.title}`)
                          }
                          className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
                        >
                          Contact Editorial Desk
                        </button>
                      </div>
                    </article>
                  </div>
                )}
              </div>
            );
          })()}

        {/* 4. DEDICATED PROMINENT ARCHAEOLOGIST BIOGRAPHY & PROJECT DOSSIER PAGE */}
        {viewState.type === 'archaeologist' &&
          (() => {
            const person =
              siteData.archaeologists.find((a) => a.id === viewState.profileId) ||
              siteData.archaeologists[0];
            if (!person) return null;
            const otherProfiles = siteData.archaeologists.filter(
              (a) => a.id !== person.id
            );

            return (
              <div className="space-y-10">
                <article className="space-y-7">
                  <header className="space-y-3 border-b border-neutral-200 pb-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#C4451D]">
                      {person.eraCategory} · {person.region}
                    </p>
                    <h1 className="font-serif text-3xl sm:text-5xl text-[#1F1F1F] font-normal">
                      {person.name}
                    </h1>
                    <p className="text-base text-[#00447C] font-bold">
                      {person.datesOrRole}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 text-xs text-neutral-700">
                      <div>
                        <span className="font-bold block text-neutral-500 uppercase">
                          Affiliation / Institution
                        </span>
                        <span>{person.affiliation}</span>
                      </div>
                      <div>
                        <span className="font-bold block text-neutral-500 uppercase">
                          Geographic Focus
                        </span>
                        <span>{person.region}</span>
                      </div>
                      <div>
                        <span className="font-bold block text-neutral-500 uppercase">
                          Landmark Project
                        </span>
                        <span>{person.landmarkProject}</span>
                      </div>
                    </div>
                  </header>

                  <figure className="max-w-3xl">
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

                  <p className="text-lg font-bold text-[#1F1F1F] leading-relaxed max-w-3xl">
                    {person.summary}
                  </p>

                  <section className="space-y-2.5 max-w-3xl">
                    <h2 className="font-serif text-2xl text-[#00447C] font-normal">
                      Historical &amp; Methodological Significance
                    </h2>
                    <p className="text-[15px] sm:text-base text-neutral-700 leading-[1.85]">
                      {person.historicalSignificance}
                    </p>
                  </section>

                  <EditorialSectionsBlock
                    sections={person.longSections}
                    qaItems={person.qaItems}
                  />

                  {person.projectHistory.length > 0 && (
                    <section className="bg-[#F7F7F7] border border-neutral-200 p-5 sm:p-6 max-w-4xl">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-[#00447C] mb-3">
                        Landmark Excavations &amp; Project History
                      </h2>
                      <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] text-[#262626]">
                        {person.projectHistory.map((item, idx) => (
                          <li key={idx}>{item}</li>
                        ))}
                      </ul>
                    </section>
                  )}

                  {person.keyPublications.length > 0 && (
                    <section className="space-y-2 max-w-3xl">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                        Selected Publications &amp; Archival Records
                      </h2>
                      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-neutral-700">
                        {person.keyPublications.map((pub, idx) => (
                          <li key={idx}>{pub}</li>
                        ))}
                      </ul>
                    </section>
                  )}

                  <div className="pt-5 border-t border-neutral-200 bg-[#F7F7F7] p-5 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-neutral-600">
                      Archival &amp; lecture inquiries: {siteData.contact.phoneDisplay} ·{' '}
                      {siteData.contact.email}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenContact(`Archaeologist Archive — ${person.name}`)}
                      className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
                    >
                      Contact Archival Desk
                    </button>
                  </div>
                </article>

                {/* Switch to Other Prominent Archaeologists */}
                {otherProfiles.length > 0 && (
                  <section className="pt-8 border-t border-neutral-300 space-y-4">
                    <h2 className="font-serif text-2xl text-[#00447C]">
                      More Prominent Archaeologists &amp; Specialists
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {otherProfiles.map((other) => (
                        <button
                          key={other.id}
                          type="button"
                          onClick={() =>
                            onNavigateView({
                              type: 'archaeologist',
                              profileId: other.id,
                            })
                          }
                          className="text-left p-4 border border-neutral-200 bg-[#FAFAFA] hover:border-[#00447C] transition-colors space-y-1"
                        >
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#C4451D]">
                            {other.eraCategory}
                          </p>
                          <p className="font-serif text-xl text-[#1F1F1F]">
                            {other.name}
                          </p>
                          <p className="text-xs text-neutral-600 line-clamp-2">
                            {other.landmarkProject}
                          </p>
                        </button>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            );
          })()}

        {/* 5. DEDICATED INSTITUTE HISTORY & LANDMARK PROJECTS PAGE */}
        {viewState.type === 'history' && (
          <div className="space-y-8">
            <header className="border-b border-neutral-200 pb-6">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C4451D]">
                1884 – 2026 Chronology &amp; Methodological Milestones
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl text-[#00447C] font-normal mt-1">
                History of Excavation, Ethics &amp; Heritage Preservation
              </h1>
              <p className="text-sm sm:text-base text-neutral-700 leading-relaxed mt-3 max-w-3xl">
                {siteData.instituteSummary}
              </p>
            </header>

            <div className="space-y-6">
              {siteData.historyTimeline.map((item) => (
                <article
                  key={item.id}
                  className="border border-neutral-200 bg-[#FAFAFA] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-5 items-start"
                >
                  <div className="md:col-span-2">
                    <p className="font-serif text-4xl sm:text-5xl text-[#C4451D] font-semibold">
                      {item.year}
                    </p>
                  </div>
                  <div className="md:col-span-10 space-y-2.5">
                    <h2 className="font-serif text-2xl text-[#00447C]">
                      {item.title}
                    </h2>
                    <p className="text-sm sm:text-base text-neutral-800 leading-relaxed">
                      {item.description}
                    </p>
                    {item.extendedDetail && (
                      <p className="text-sm text-neutral-600 leading-relaxed pt-2 border-t border-neutral-200">
                        {item.extendedDetail}
                      </p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* 6. DEDICATED EVENT / FEATURED TALK PAGE */}
        {viewState.type === 'event' &&
          (() => {
            const ev =
              siteData.events.find((e) => e.id === viewState.eventId) ||
              siteData.events[0];
            if (!ev) return null;
            const isSent = eventSentId === ev.id;
            const externalHref = sanitizeExternalUrl(ev.externalUrl);

            return (
              <article className="space-y-7">
                <header className="space-y-3 border-b border-neutral-200 pb-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C4451D]">
                    {ev.type} · {ev.date}
                  </p>
                  <h1 className="font-serif text-3xl sm:text-5xl text-[#1F1F1F] font-normal leading-tight">
                    {ev.title}
                  </h1>
                  <div className="bg-[#F7F7F7] border border-neutral-200 p-5 space-y-2.5 text-sm max-w-3xl">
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
                      <strong>Speaker:</strong> {ev.speaker} ({ev.speakerAffiliation}) —{' '}
                      {ev.speakerBio}
                    </p>
                  </div>
                </header>

                <p className="text-base sm:text-lg text-neutral-800 leading-relaxed max-w-3xl">
                  {ev.abstract}
                </p>

                <EditorialSectionsBlock
                  sections={ev.longSections}
                  qaItems={ev.qaItems}
                />

                <p className="text-xs sm:text-sm text-neutral-700 bg-[#F7F7F7] px-4 py-3 border border-neutral-200 max-w-3xl">
                  <strong>Recommended Reading:</strong> {ev.recommendedReading}
                </p>

                {externalHref && (
                  <div>
                    <a
                      href={externalHref}
                      target="_top"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E] transition-colors"
                    >
                      <span>View Event Listing on Archaeological.org</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <div className="pt-4 border-t border-neutral-200 max-w-2xl">
                  {isSent ? (
                    <div className="border border-[#00447C]/30 bg-[#00447C]/5 p-5 space-y-2 text-sm">
                      <p className="font-bold text-[#00447C]">
                        Inquiry Sent to Event Coordinator
                      </p>
                      <p className="text-neutral-700">
                        Thank you, {eventContactName}. Seating or livestream access details
                        for this lecture will be sent to {eventContactEmail}. You may also
                        call {siteData.contact.phoneDisplay} or email{' '}
                        {siteData.contact.email}.
                      </p>
                    </div>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setEventSentId(ev.id);
                      }}
                      className="space-y-3 bg-[#F7F7F7] border border-neutral-200 p-5"
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-neutral-700">
                        Reserve Seating or Request Event Coordinator Information
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          value={eventContactName}
                          onChange={(e) => setEventContactName(e.target.value)}
                          placeholder="Your Name"
                          aria-label="Your Name"
                          className="px-3.5 py-2 text-sm bg-white border border-neutral-300 focus:outline-none focus:border-[#00447C]"
                        />
                        <input
                          type="email"
                          required
                          value={eventContactEmail}
                          onChange={(e) => setEventContactEmail(e.target.value)}
                          placeholder="Email Address"
                          aria-label="Email Address"
                          className="px-3.5 py-2 text-sm bg-white border border-neutral-300 focus:outline-none focus:border-[#00447C]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-6 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
                      >
                        Contact Event Coordinator
                      </button>
                    </form>
                  )}
                </div>
              </article>
            );
          })()}

        {/* 7. DEDICATED INSTITUTIONAL PAGE (Financials, etc.) */}
        {viewState.type === 'page' &&
          (() => {
            const page = siteData.pages[viewState.pageId];
            if (!page) return null;
            const externalHref = sanitizeExternalUrl(page.externalUrl);

            return (
              <article className="space-y-7 max-w-4xl">
                <header className="border-b border-neutral-200 pb-6 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#C4451D]">
                    {page.subtitle}
                  </p>
                  <h1 className="font-serif text-3xl sm:text-5xl text-[#00447C] font-normal">
                    {page.title}
                  </h1>
                  <p className="text-base text-[#1F1F1F] font-bold leading-relaxed pt-2">
                    {page.intro}
                  </p>
                </header>

                <div className="space-y-6 text-sm sm:text-base text-neutral-700 leading-relaxed">
                  {page.sections.map((sec, idx) => (
                    <section
                      key={idx}
                      className="pt-4 border-t border-neutral-200 space-y-3 first:border-t-0 first:pt-0"
                    >
                      <h2 className="font-serif text-2xl font-normal text-[#00447C]">
                        {sec.heading}
                      </h2>
                      <p>{sec.body}</p>
                      {sec.items && (
                        <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px] text-[#262626]">
                          {sec.items.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}
                </div>

                {externalHref && (
                  <div>
                    <a
                      href={externalHref}
                      target="_top"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E] transition-colors"
                    >
                      <span>Visit Official AIA Page</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                )}

                <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3 bg-[#F7F7F7] p-5">
                  <span className="text-xs text-neutral-600">
                    Questions? Call {siteData.contact.phoneDisplay} or email{' '}
                    {siteData.contact.email}.
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenContact(page.title)}
                    className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#C4451D] text-white hover:bg-[#A63815] transition-colors"
                  >
                    Contact Us
                  </button>
                </div>
              </article>
            );
          })()}

        {/* 8. DEDICATED ARCHIVE SEARCH & CATALOG PAGE */}
        {viewState.type === 'archive' && (
          <div className="space-y-6">
            <header className="border-b border-neutral-200 pb-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C4451D]">
                Peer-Reviewed Journal &amp; Magazine Index
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl text-[#00447C] font-normal mt-1">
                Publications &amp; Field Report Archive
              </h1>
            </header>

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
                  <option value="All">All Publications</option>
                  <option value="American Journal of Archaeology">
                    American Journal of Archaeology
                  </option>
                  <option value="Archaeology Magazine">Archaeology Magazine</option>
                </select>
              </div>
              <div className="md:col-span-3">
                <select
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value)}
                  aria-label="Filter by region"
                  className="w-full px-3 py-2.5 text-sm bg-white border border-neutral-300 text-[#1F1F1F] focus:outline-none focus:border-[#00447C]"
                >
                  {[
                    'All',
                    'Mediterranean',
                    'Egypt & Near East',
                    'Andes',
                    'Anatolia',
                    'Iberia',
                    'North America',
                  ].map((reg) => (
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
              <a
                href="https://www.archaeological.org/archaeology-archive/"
                target="_top"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#00447C] font-bold hover:underline"
              >
                <span>Open Full Archive on Archaeological.org</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
              {filteredArchive.length === 0 ? (
                <div className="py-10 text-center text-sm text-neutral-500">
                  No matching archive entries found. Try clearing your search terms.
                </div>
              ) : (
                filteredArchive.map((rec) => {
                  const externalHref = sanitizeExternalUrl(rec.externalUrl);
                  return (
                    <article key={rec.id} className="py-5 space-y-2">
                      <p className="text-xs text-neutral-600">
                        <strong className="text-[#00447C]">{rec.publication}</strong> —{' '}
                        {rec.volume} ({rec.region})
                        {rec.openAccess ? ' · Open Access' : ''}
                      </p>
                      <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1F1F]">
                        {rec.title}
                      </h2>
                      <p className="text-xs font-bold text-neutral-700">
                        {rec.authors}
                      </p>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {rec.abstract}
                      </p>
                      <div className="pt-2 flex flex-wrap items-center gap-5">
                        {externalHref && (
                          <a
                            href={externalHref}
                            target="_top"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#C4451D] hover:underline underline-offset-4"
                          >
                            <span>Open Official Archive Record</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}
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
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
