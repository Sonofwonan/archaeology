import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { CONTACT_INFO, HERO_SPOTLIGHTS, SpotlightItem } from '../data/instituteData';
import { ResilientImage } from './ResilientImage';

interface HeroSpotlightProps {
  activeId: string;
  onSelectSpotlight: (id: string) => void;
  onOpenArticle: (articleId: string) => void;
  onOpenArchive: (publicationFilter?: string, initialQuery?: string) => void;
  onOpenMemberPortal: () => void;
}

export const HeroSpotlight: React.FC<HeroSpotlightProps> = ({
  activeId,
  onSelectSpotlight,
  onOpenArticle,
  onOpenArchive,
  onOpenMemberPortal,
}) => {
  const [quickQuery, setQuickQuery] = useState('');

  const active: SpotlightItem =
    HERO_SPOTLIGHTS.find((item) => item.id === activeId) || HERO_SPOTLIGHTS[0];

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenArchive(undefined, quickQuery);
  };

  return (
    <section id="top" aria-label="Featured Institutional Announcements">
      {/* Classic Navy Utility Bar with Contact Details & Search */}
      <div className="bg-[#00447C] text-white">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-4 text-[13px]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-neutral-100">
            <a
              href={CONTACT_INFO.phoneHref}
              className="hover:underline underline-offset-4 whitespace-nowrap"
            >
              {CONTACT_INFO.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-white/40">/</span>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="hover:underline underline-offset-4 whitespace-nowrap"
            >
              {CONTACT_INFO.email}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 ml-auto">
            <button
              type="button"
              onClick={onOpenMemberPortal}
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Login or Register
            </button>
            <span aria-hidden="true" className="text-white/40">/</span>
            <a
              href="#contact"
              className="hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Contact
            </a>

            <form onSubmit={handleQuickSearch} className="flex items-stretch ml-1">
              <input
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="SEARCH"
                aria-label="Search site and publication archive"
                className="w-36 sm:w-44 px-2.5 py-1 text-xs bg-white text-[#1F1F1F] placeholder:text-neutral-500 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Submit search"
                className="px-2.5 bg-[#C4451D] hover:bg-[#A63815] text-white flex items-center justify-center transition-colors"
              >
                <Search className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Sanctuary Hero Photograph */}
      <div className="relative bg-[#261D17] overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={active.imageSrc}
            alt={active.imageAlt}
            fallbackTitle={active.headline}
            className="w-full h-full object-cover object-center transition-opacity duration-300"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#28160B]/92 via-[#28160B]/58 to-transparent"
          />
        </div>

        <div className="relative max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 min-h-[430px] lg:min-h-[490px] flex flex-col justify-center">
          <div className="max-w-xl">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-normal text-white leading-[1.12] headline-balance mb-4">
              {active.headline}
            </h1>
            <p className="text-[15px] sm:text-base text-neutral-100 leading-relaxed mb-7">
              {active.summary}
            </p>
            <button
              type="button"
              onClick={() => onOpenArticle(active.articleId)}
              className="inline-flex items-center justify-center px-7 py-3 text-xs font-bold tracking-wider uppercase text-white bg-[#C4451D] hover:bg-[#A63815] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {active.ctaLabel}
            </button>
          </div>
        </div>

        {/* 5-Tab Alternating Navy & Terracotta Feature Bar */}
        <div className="relative border-t border-white/15">
          <div
            role="tablist"
            aria-label="Featured Highlights"
            className="max-w-[1220px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
          >
            {HERO_SPOTLIGHTS.map((item, idx) => {
              const isSelected = item.id === active.id;
              const tileColor = isSelected && idx === 0
                ? 'bg-[#3C1E10]'
                : item.variant === 'terracotta'
                ? 'bg-[#C4451D] hover:bg-[#AF3B17]'
                : 'bg-[#00447C] hover:bg-[#003663]';

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectSpotlight(item.id)}
                  className={`${tileColor} ${
                    isSelected ? 'ring-2 ring-inset ring-white/80' : ''
                  } px-4 py-5 text-center text-white transition-colors border-r border-white/15 last:border-r-0 flex items-center justify-center min-h-[82px] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-white`}
                >
                  <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.06em] leading-snug">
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
