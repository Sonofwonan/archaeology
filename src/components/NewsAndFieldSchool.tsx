import React from 'react';
import { CONTACT_INFO, DISPATCH_ARTICLES, IMAGES } from '../data/instituteData';
import { ResilientImage } from './ResilientImage';

interface NewsAndFieldSchoolProps {
  onOpenArticle: (articleId: string) => void;
  onOpenFieldSchool: () => void;
}

export const NewsAndFieldSchool: React.FC<NewsAndFieldSchoolProps> = ({
  onOpenArticle,
  onOpenFieldSchool,
}) => {
  const featuredNews = DISPATCH_ARTICLES.filter((article) =>
    ['outreach-grant-winners', 'hidden-milk-iberia', 'coastal-heritage-preservation'].includes(
      article.id
    )
  );

  return (
    <section
      id="dispatches"
      aria-label="Latest News and Field Schools"
      className="py-10 sm:py-12 bg-white"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Latest News Box (matches screenshot layout) */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden min-h-[370px] bg-[#22201E] flex flex-col justify-between">
              <div className="absolute inset-0">
                <ResilientImage
                  src={IMAGES.artifactConservation}
                  alt="Archaeologist examining decorated pottery sherd"
                  fallbackTitle="Latest News"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#1B1815]/74"
                />
              </div>

              <div className="relative p-7 sm:p-8 flex flex-col justify-between h-full">
                <div>
                  <h2 className="font-serif text-[2rem] text-white leading-tight mb-6">
                    <em className="italic font-normal">latest</em>{' '}
                    <span className="uppercase tracking-wide">News</span>
                  </h2>

                  <ul className="space-y-4">
                    {featuredNews.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => onOpenArticle(item.id)}
                          className="text-left text-[15px] font-bold text-white hover:text-[#F4C4AE] hover:underline underline-offset-4 leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-white"
                        >
                          {item.title}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <button
                    type="button"
                    onClick={() => onOpenArticle(featuredNews[0].id)}
                    className="inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#00447C] hover:bg-[#00335E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Read More
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Center Column: Clean White Institutional Intro & Direct Contact */}
          <div id="about" className="lg:col-span-4 py-1 space-y-4">
            <h2 className="text-[16px] font-normal text-[#C4451D]">
              Archaeological Institute of North America
            </h2>
            <p className="text-[15px] text-[#333333] leading-relaxed">
              Dedicated to supporting field archaeologists, local historical societies, and students worldwide. Our committees award annual excavation stipends, publish peer-reviewed site reports, and organize free public lectures across North America.
            </p>
            <div className="pt-2 border-t border-neutral-200 space-y-1.5 text-sm text-[#333333]">
              <p>
                <span className="font-bold text-[#1F1F1F]">General Inquiries:</span>{' '}
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="text-[#00447C] hover:underline underline-offset-4"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="font-bold text-[#1F1F1F]">Editorial &amp; Grants Desk:</span>{' '}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="text-[#00447C] hover:underline underline-offset-4"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>
          </div>

          {/* Right Column: Field School Spotlight Poster */}
          <aside className="lg:col-span-3">
            <div className="bg-[#121212] text-white overflow-hidden border border-neutral-200">
              <div className="px-4 py-4 bg-[#121212] text-center border-b border-neutral-800">
                <p className="text-xs text-neutral-300 mb-0.5">Join</p>
                <h3 className="text-base font-bold uppercase tracking-wide text-[#F3C614] leading-tight">
                  Balkan Heritage Field School
                </h3>
              </div>

              <div className="relative aspect-[4/3] overflow-hidden">
                <ResilientImage
                  src={IMAGES.excavationTeam}
                  alt="Field school students and directors seated together at an excavation site"
                  fallbackTitle="Balkan Heritage Field School"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="bg-[#121212] px-4 py-3 text-center">
                <p className="text-xs font-bold text-white leading-snug">
                  Multiple countries and field schools in Archaeology &amp; Conservation
                </p>
              </div>

              <div className="bg-[#F3C614] text-[#111111] px-4 py-3 text-center">
                <p className="text-[11px] font-bold leading-snug mb-2">
                  Diverse sites, artifacts and topics from Prehistory, Graeco-Roman Antiquity, Middle Ages and Modern period.
                </p>
                <button
                  type="button"
                  onClick={onOpenFieldSchool}
                  className="text-xs font-bold uppercase tracking-wider underline underline-offset-4 text-[#111111] hover:text-[#00447C]"
                >
                  View 2027 Syllabus
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
