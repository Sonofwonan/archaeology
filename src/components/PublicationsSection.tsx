import React from 'react';
import { IMAGES } from '../data/instituteData';
import { ResilientImage } from './ResilientImage';

interface PublicationsSectionProps {
  onOpenArticle: (articleId: string) => void;
  onOpenArchive: (defaultPublication?: 'Archaeology Magazine' | 'American Journal of Archaeology') => void;
  onOpenDonate: () => void;
}

export const PublicationsSection: React.FC<PublicationsSectionProps> = ({
  onOpenArticle,
  onOpenArchive,
  onOpenDonate,
}) => {
  return (
    <section
      id="publications"
      aria-label="Publications"
      className="py-10 sm:py-12 bg-white"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {/* Left Card: Archaeology Magazine */}
          <article className="relative overflow-hidden min-h-[360px] flex flex-col justify-between bg-[#24201C]">
            <div className="absolute inset-0">
              <ResilientImage
                src={IMAGES.andeanMasonry}
                alt="Ancient dry-stone terraces in misty Andean mountains"
                fallbackTitle="Archaeology Magazine"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#1B1917]/64"
              />
            </div>

            <div className="relative p-7 sm:p-9 flex flex-col justify-between h-full">
              <div>
                <h2 className="font-serif text-[2rem] sm:text-[2.15rem] text-white font-normal leading-tight mb-4">
                  <em className="italic">archaeology</em>{' '}
                  <span className="uppercase tracking-wide">Magazine</span>
                </h2>
                <p className="text-[14px] text-neutral-100 leading-relaxed">
                  ARCHAEOLOGY has been published continuously for more than 75 years by the Archaeological Institute of North America, which is dedicated to supporting archaeological inquiry and to fostering the pursuit of knowledge about human heritage. The November/December 2026 issue features a behind-the-scenes look at the artisans who created Egyptian royal tombs. Other stories include medieval burial archaeology, a twist on Homeric humor, and a cache of Arabian jewels.
                </p>
              </div>

              <div className="pt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenArticle('theban-artisans-issue')}
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#00447C] hover:bg-[#00335E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore the Magazine
                </button>
                <button
                  type="button"
                  onClick={() => onOpenArchive('Archaeology Magazine')}
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#C4451D] hover:bg-[#A63815] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Search the Archive
                </button>
              </div>
            </div>
          </article>

          {/* Right Card: American Journal of Archaeology */}
          <article className="relative overflow-hidden min-h-[360px] flex flex-col justify-between bg-[#24201C]">
            <div className="absolute inset-0">
              <ResilientImage
                src={IMAGES.romanRelief}
                alt="Classical carved Roman marble architectural relief and columns"
                fallbackTitle="American Journal of Archaeology"
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#1B1917]/64"
              />
            </div>

            <div className="relative p-7 sm:p-9 flex flex-col justify-between h-full">
              <div>
                <h2 className="font-serif text-[2rem] sm:text-[2.15rem] text-white font-normal leading-tight mb-4">
                  <span>American Journal</span>{' '}
                  <em className="italic">of</em>{' '}
                  <span>archaeology</span>
                </h2>
                <p className="text-[14px] text-neutral-100 leading-relaxed">
                  The AJA has set the standard for respected scholarship of Mediterranean archaeology since 1885. The October 2026 issue contains articles on architectural fragments from Cyprus, trade patterns of Northern Italian Terra Sigillata, the identification of Roman imperial portraits, and the Hadrianic tondi on the Arch of Constantine. Open-access content includes a field report on excavations at Castellaraccio di Monteverdi in Tuscany and a review of an exhibition of material from Pylos.
                </p>
              </div>

              <div className="pt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenArchive('American Journal of Archaeology')}
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#00447C] hover:bg-[#00335E] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore the Journal
                </button>
                <button
                  type="button"
                  onClick={onOpenDonate}
                  className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-[#C4451D] hover:bg-[#A63815] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Support the AJA
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
