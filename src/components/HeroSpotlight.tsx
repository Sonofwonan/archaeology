import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { ContactInfo, SpotlightItem } from '../data/instituteData';
import { ResilientImage } from './ResilientImage';
import { sanitizeExternalUrl, sanitizeImageUrl } from '../lib/supabaseClient';

interface HeroSpotlightProps {
  spotlights: SpotlightItem[];
  contact: ContactInfo;
  activeId: string;
  onSelectSpotlight: (id: string) => void;
  onOpenArticle: (articleId: string) => void;
  onOpenArchive: (publicationFilter?: string, initialQuery?: string) => void;
  onOpenContact: (topic?: string) => void;
}

export const HeroSpotlight: React.FC<HeroSpotlightProps> = ({
  spotlights,
  contact,
  activeId,
  onSelectSpotlight,
  onOpenArticle,
  onOpenArchive,
  onOpenContact,
}) => {
  const [quickQuery, setQuickQuery] = useState('');

  const active: SpotlightItem =
    spotlights.find((item) => item.id === activeId) || spotlights[0];
  const activeExternalUrl = sanitizeExternalUrl(active.externalUrl);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenArchive(undefined, quickQuery);
  };

  return (
    <section id="top" aria-label="Featured Institutional Announcements" className="w-full">
      <div className="bg-[#00447C] text-white w-full">
        <div className="w-full max-w-[1680px] mx-auto px-3 sm:px-6 lg:px-10 xl:px-14 py-2 flex flex-wrap items-center justify-between gap-2 sm:gap-4 text-xs sm:text-[13px]">
          <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-1 text-neutral-100 min-w-0">
            <a
              href={contact.phoneHref}
              className="hover:underline underline-offset-4 whitespace-nowrap"
            >
              {contact.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-white/40">/</span>
            <a
              href={`mailto:${contact.email}`}
              className="hover:underline underline-offset-4 truncate max-w-[200px] sm:max-w-none"
            >
              {contact.email}
            </a>
          </div>

          <div className="flex items-center gap-3 ml-auto w-full sm:w-auto justify-between sm:justify-end">
            <button
              type="button"
              onClick={() => onOpenContact('General Inquiry')}
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0 font-bold"
            >
              Contact Us
            </button>

            <form onSubmit={handleQuickSearch} className="flex items-stretch flex-1 sm:flex-initial max-w-[220px] sm:max-w-none">
              <input
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="SEARCH ARCHIVE"
                aria-label="Search site and publication archive"
                className="w-full sm:w-48 lg:w-56 px-2.5 py-1 text-xs bg-white text-[#1F1F1F] placeholder:text-neutral-500 focus:outline-none min-w-0"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="px-2.5 bg-[#C4451D] hover:bg-[#A63815] text-white flex items-center justify-center transition-colors shrink-0"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="relative bg-[#261D17] overflow-hidden w-full">
        <div className="absolute inset-0">
          <ResilientImage
            src={sanitizeImageUrl(active.imageSrc)}
            alt={active.imageAlt}
            fallbackTitle={active.headline}
            className="w-full h-full object-cover object-[50%_20%] transition-opacity duration-300"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1D120B]/92 via-[#1D120B]/60 to-[#1D120B]/15"
          />
        </div>

        <div className="relative w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-10 sm:py-16 lg:py-24 min-h-[340px] sm:min-h-[440px] lg:min-h-[530px] flex flex-col justify-center">
          <div className="max-w-2xl">
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.75rem] font-normal text-white leading-[1.1] headline-balance mb-3 sm:mb-4">
              {active.headline}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-neutral-100 leading-relaxed mb-6 sm:mb-7 max-w-xl">
              {active.summary}
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              {activeExternalUrl ? (
                <a
                  href={activeExternalUrl}
                  target="_top"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 sm:px-7 py-2.5 sm:py-3 text-xs font-bold tracking-wider uppercase text-white bg-[#C4451D] hover:bg-[#A63815] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {active.ctaLabel}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => onOpenArticle(active.articleId)}
                  className="inline-flex items-center justify-center px-5 sm:px-7 py-2.5 sm:py-3 text-xs font-bold tracking-wider uppercase text-white bg-[#C4451D] hover:bg-[#A63815] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {active.ctaLabel}
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenContact(active.headline)}
                className="inline-flex items-center justify-center px-5 py-2.5 sm:py-3 text-xs font-bold tracking-wider uppercase text-white border border-white/60 hover:bg-white/15 transition-colors whitespace-nowrap shrink-0"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/15 w-full">
          <div
            role="tablist"
            aria-label="Featured Highlights"
            className="w-full max-w-[1680px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
          >
            {spotlights.map((item, idx) => {
              const isSelected = item.id === active.id;
              const tileColor =
                isSelected && idx === 0
                  ? 'bg-[#3C1E10]'
                  : item.variant === 'terracotta'
                  ? 'bg-[#C4451D] hover:bg-[#AF3B17]'
                  : 'bg-[#00447C] hover:bg-[#003663]';
              const spanMobile = idx === spotlights.length - 1 ? 'col-span-2 sm:col-span-1' : '';

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectSpotlight(item.id)}
                  className={`${tileColor} ${spanMobile} ${
                    isSelected ? 'ring-2 ring-inset ring-white/80' : ''
                  } px-3 sm:px-4 py-3 sm:py-5 text-center text-white transition-colors border-r border-b lg:border-b-0 border-white/15 last:border-r-0 flex items-center justify-center min-h-[58px] sm:min-h-[82px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white`}
                >
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-[0.05em] leading-snug">
                    {item.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
