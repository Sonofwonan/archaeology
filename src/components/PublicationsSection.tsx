import React from 'react';
import { IMAGES, SiteCMSData } from '../data/instituteData';
import { ResilientImage } from './ResilientImage';
import { sanitizeExternalUrl, sanitizeImageUrl } from '../lib/supabaseClient';

interface PublicationsSectionProps {
  magazineIssue: SiteCMSData['magazineIssue'];
  journalCard: SiteCMSData['journalCard'];
  preservationUrl?: string;
  onOpenMagazine: () => void;
  onOpenPreservation: () => void;
}

export const PublicationsSection: React.FC<PublicationsSectionProps> = ({
  magazineIssue,
  journalCard,
  preservationUrl,
  onOpenMagazine,
  onOpenPreservation,
}) => {
  const journalHref = sanitizeExternalUrl(journalCard.externalUrl) || 'https://www.ajaonline.org/';
  const preservationHref =
    sanitizeExternalUrl(preservationUrl) ||
    'https://www.archaeological.org/programs/public/site-preservation/';

  return (
    <section
      id="publications"
      aria-label="Publications"
      className="py-8 sm:py-12 bg-white w-full"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-7">
          {/* Left Card: Archaeology Magazine */}
          <article className="relative overflow-hidden min-h-[300px] sm:min-h-[370px] flex flex-col justify-between bg-[#24201C]">
            <div className="absolute inset-0">
              <ResilientImage
                src={sanitizeImageUrl(magazineIssue.coverImageSrc, IMAGES.andeanMasonry)}
                alt="Archaeology Magazine featured excavation landscape"
                fallbackTitle="Archaeology Magazine"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#1B1917]/68"
              />
            </div>

            <div className="relative p-5 sm:p-9 flex flex-col justify-between h-full">
              <div>
                <h2 className="font-serif text-2xl sm:text-[2.25rem] text-white font-normal leading-tight mb-3 sm:mb-4">
                  <em className="italic">archaeology</em>{' '}
                  <span className="uppercase tracking-wide">Magazine</span>
                </h2>
                <p className="text-[13px] sm:text-[14px] text-neutral-100 leading-relaxed mb-3">
                  {magazineIssue.editorNote}
                </p>
                <p className="text-xs sm:text-[13px] text-neutral-200 leading-relaxed">
                  <strong>{magazineIssue.issueTitle}:</strong> {magazineIssue.coverSummary}
                </p>
              </div>

              <div className="pt-5 sm:pt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={onOpenMagazine}
                  className="px-4 sm:px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#00447C] hover:bg-[#00335E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore the Magazine
                </button>
                <a
                  href="https://www.archaeological.org/archaeology-archive/"
                  target="_top"
                  rel="noopener noreferrer"
                  className="px-4 sm:px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#C4451D] hover:bg-[#A63815] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Search the Archive
                </a>
              </div>
            </div>
          </article>

          {/* Right Card: American Journal of Archaeology */}
          <article className="relative overflow-hidden min-h-[300px] sm:min-h-[370px] flex flex-col justify-between bg-[#24201C]">
            <div className="absolute inset-0">
              <ResilientImage
                src={sanitizeImageUrl(journalCard.imageSrc, IMAGES.romanRelief)}
                alt="American Journal of Archaeology sculptural architectural study"
                fallbackTitle="American Journal of Archaeology"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#1B1917]/68"
              />
            </div>

            <div className="relative p-5 sm:p-9 flex flex-col justify-between h-full">
              <div>
                <h2 className="font-serif text-2xl sm:text-[2.25rem] text-white font-normal leading-tight mb-3 sm:mb-4">
                  <span>American Journal</span>{' '}
                  <em className="italic">of</em>{' '}
                  <span>archaeology</span>
                </h2>
                <p className="text-[13px] sm:text-[14px] text-neutral-100 leading-relaxed mb-3">
                  {journalCard.summary}
                </p>
                <p className="text-xs sm:text-[13px] text-neutral-200 leading-relaxed">
                  {journalCard.issueNote}
                </p>
              </div>

              <div className="pt-5 sm:pt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href={journalHref}
                  target="_top"
                  rel="noopener noreferrer"
                  className="px-4 sm:px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#00447C] hover:bg-[#00335E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore the Journal
                </a>
                {preservationHref ? (
                  <a
                    href={preservationHref}
                    target="_top"
                    rel="noopener noreferrer"
                    className="px-4 sm:px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#C4451D] hover:bg-[#A63815] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Preservation &amp; Support
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenPreservation}
                    className="px-4 sm:px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#C4451D] hover:bg-[#A63815] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Preservation &amp; Support
                  </button>
                )}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
