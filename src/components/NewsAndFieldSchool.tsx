import React from 'react';
import {
  ContactInfo,
  DispatchArticle,
  FieldSchoolInfo,
  IMAGES,
  SiteCMSData,
} from '../data/instituteData';
import { ResilientImage } from './ResilientImage';
import { sanitizeExternalUrl, sanitizeImageUrl } from '../lib/supabaseClient';

interface NewsAndFieldSchoolProps {
  dispatches: DispatchArticle[];
  fieldSchool: FieldSchoolInfo;
  pages: SiteCMSData['pages'];
  contact: ContactInfo;
  instituteSummary: string;
  onOpenArticle: (articleId: string) => void;
  onOpenAllDispatches: () => void;
  onOpenFieldSchool: () => void;
  onOpenPage: (pageId: 'about' | 'grants' | 'preservation' | 'ethics' | 'financials') => void;
  onOpenContact: (topic?: string) => void;
}

export const NewsAndFieldSchool: React.FC<NewsAndFieldSchoolProps> = ({
  dispatches,
  fieldSchool,
  pages,
  contact,
  instituteSummary,
  onOpenArticle,
  onOpenAllDispatches,
  onOpenFieldSchool,
  onOpenPage,
  onOpenContact,
}) => {
  const featuredNews = dispatches.slice(0, 5);
  const fieldSchoolHref = sanitizeExternalUrl(fieldSchool.externalUrl);

  const policyLinks: {
    id: 'about' | 'grants' | 'ethics' | 'financials';
    label: string;
  }[] = [
    { id: 'about', label: 'Who We Are & 1884 Charter History →' },
    { id: 'grants', label: '2026–2027 Fellowship & Grant Directory →' },
    { id: 'ethics', label: '1970 UNESCO & Governance Policies →' },
    { id: 'financials', label: 'Audited Annual Financial Report →' },
  ];

  return (
    <section
      id="dispatches"
      aria-label="Latest News, Overview, and Field Schools"
      className="py-8 sm:py-12 bg-white w-full"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative overflow-hidden flex-1 bg-[#22201E] flex flex-col justify-between min-h-[360px]">
              <div className="absolute inset-0">
                <ResilientImage
                  src={sanitizeImageUrl(featuredNews[0]?.imageSrc || IMAGES.artifactConservation)}
                  alt={featuredNews[0]?.imageAlt || 'Archaeologist examining decorated pottery sherd'}
                  fallbackTitle="Latest News"
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#1B1815]/84"
                />
              </div>

              <div className="relative p-5 sm:p-8 flex flex-col justify-between h-full">
                <div>
                  <h2 className="font-serif text-2xl sm:text-[2.1rem] text-white leading-tight mb-4 sm:mb-5">
                    <em className="italic font-normal">latest</em>{' '}
                    <span className="uppercase tracking-wide">News &amp; Field Reports</span>
                  </h2>

                  <ul className="space-y-3.5 divide-y divide-white/15">
                    {featuredNews.map((item, idx) => {
                      const externalHref = sanitizeExternalUrl(item.externalUrl);
                      const innerContent = (
                        <>
                          <span className="block text-[11px] uppercase tracking-wider text-[#F4C4AE] mb-0.5">
                            {item.sectionLabel} · {item.date} · {item.region}
                          </span>
                          <span className="block text-sm sm:text-[15px] font-bold text-white group-hover:text-[#F4C4AE] group-hover:underline underline-offset-4 leading-snug transition-colors">
                            {item.title}
                          </span>
                          <span className="block text-xs text-neutral-300 mt-1 line-clamp-2">
                            {item.excerpt}
                          </span>
                        </>
                      );

                      return (
                        <li key={item.id} className={idx > 0 ? 'pt-3.5' : ''}>
                          {externalHref ? (
                            <a
                              href={externalHref}
                              target="_top"
                              rel="noopener noreferrer"
                              className="block text-left group focus-visible:outline-2 focus-visible:outline-white w-full"
                            >
                              {innerContent}
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => onOpenArticle(item.id)}
                              className="text-left group focus-visible:outline-2 focus-visible:outline-white w-full"
                            >
                              {innerContent}
                            </button>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div className="pt-6 flex flex-wrap gap-2.5">
                  {featuredNews[0] && (
                    <button
                      type="button"
                      onClick={() => onOpenArticle(featuredNews[0].id)}
                      className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#C4451D] hover:bg-[#A63815] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Read Corinne Feature
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onOpenAllDispatches}
                    className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#00447C] hover:bg-[#00335E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    All Reports
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div id="about" className="lg:col-span-4 bg-[#F7F7F7] border border-neutral-200 p-5 sm:p-7 flex flex-col justify-between space-y-5">
            <div className="space-y-3.5">
              <h2 className="font-serif text-2xl sm:text-[1.75rem] text-[#C4451D] font-normal leading-snug">
                Archaeological Institute of North America
              </h2>
              <p className="text-sm sm:text-[15px] text-[#333333] leading-relaxed">
                {instituteSummary}
              </p>

              <div className="pt-2 space-y-2 border-t border-neutral-200">
                <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                  Institutional Briefings &amp; Policies
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1.5 text-sm">
                  {policyLinks.map((link) => {
                    const externalHref = sanitizeExternalUrl(pages[link.id]?.externalUrl);
                    if (externalHref) {
                      return (
                        <a
                          key={link.id}
                          href={externalHref}
                          target="_top"
                          rel="noopener noreferrer"
                          className="text-left text-[#00447C] hover:underline underline-offset-4 font-bold"
                        >
                          {link.label}
                        </a>
                      );
                    }
                    return (
                      <button
                        key={link.id}
                        type="button"
                        onClick={() => onOpenPage(link.id)}
                        className="text-left text-[#00447C] hover:underline underline-offset-4 font-bold"
                      >
                        {link.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-300 space-y-2 text-sm text-[#333333]">
              <p className="text-xs font-bold uppercase tracking-wider text-neutral-600">
                Direct Administrative Desk
              </p>
              <p>
                <span className="font-bold text-[#1F1F1F]">Telephone:</span>{' '}
                <a
                  href={contact.phoneHref}
                  className="text-[#00447C] hover:underline underline-offset-4"
                >
                  {contact.phoneDisplay}
                </a>
              </p>
              <p className="break-all sm:break-normal">
                <span className="font-bold text-[#1F1F1F]">Email:</span>{' '}
                <a
                  href={`mailto:${contact.email}`}
                  className="text-[#00447C] hover:underline underline-offset-4"
                >
                  {contact.email}
                </a>
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenContact('Editorial & Grants Desk')}
                  className="px-5 py-2 text-xs font-bold uppercase tracking-wider bg-[#C4451D] hover:bg-[#A63815] text-white transition-colors"
                >
                  Contact Us Directly
                </button>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-3 flex flex-col">
            <div className="bg-[#121212] text-white overflow-hidden border border-neutral-200 flex-1 flex flex-col justify-between">
              <div>
                <div className="px-4 py-3.5 bg-[#121212] text-center border-b border-neutral-800">
                  <p className="text-xs text-neutral-300 mb-0.5">{fieldSchool.seasonLabel}</p>
                  <h3 className="text-base font-bold uppercase tracking-wide text-[#F3C614] leading-tight">
                    {fieldSchool.title}
                  </h3>
                </div>

                <div className="relative aspect-[16/10] sm:aspect-[4/3] overflow-hidden">
                  <ResilientImage
                    src={sanitizeImageUrl(fieldSchool.imageSrc)}
                    alt={fieldSchool.imageAlt}
                    fallbackTitle={fieldSchool.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="bg-[#121212] px-4 py-3.5 space-y-2 text-center">
                  <p className="text-xs font-bold text-white leading-snug">
                    {fieldSchool.subtitle}
                  </p>
                  <p className="text-xs text-neutral-300 leading-relaxed">
                    {fieldSchool.description}
                  </p>
                </div>
              </div>

              <div className="bg-[#F3C614] text-[#111111] px-4 py-3.5 text-center">
                <p className="text-[11px] font-bold leading-snug mb-2.5">
                  {fieldSchool.footerNote}
                </p>
                {fieldSchoolHref ? (
                  <a
                    href={fieldSchoolHref}
                    target="_top"
                    rel="noopener noreferrer"
                    className="inline-block px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#111111] text-white hover:bg-[#00447C] transition-colors"
                  >
                    Explore Official Field Schools
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenFieldSchool}
                    className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-[#111111] text-white hover:bg-[#00447C] transition-colors"
                  >
                    Explore Field Schools
                  </button>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
