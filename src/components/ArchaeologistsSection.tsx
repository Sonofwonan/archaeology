import React, { useState } from 'react';
import { ArchaeologistProfile, HistoryMilestone } from '../data/instituteData';
import { ResilientImage } from './ResilientImage';
import { sanitizeExternalUrl, sanitizeImageUrl } from '../lib/supabaseClient';

interface ArchaeologistsSectionProps {
  archaeologists: ArchaeologistProfile[];
  historyTimeline: HistoryMilestone[];
  onSelectArchaeologist: (profile: ArchaeologistProfile) => void;
  onOpenHistoryPage: () => void;
}

type FilterMode = 'All' | 'Historical Pioneer' | 'Contemporary Director' | 'Timeline';

export const ArchaeologistsSection: React.FC<ArchaeologistsSectionProps> = ({
  archaeologists,
  historyTimeline,
  onSelectArchaeologist,
  onOpenHistoryPage,
}) => {
  const [mode, setMode] = useState<FilterMode>('All');

  const filtered =
    mode === 'All'
      ? archaeologists
      : mode === 'Timeline'
      ? []
      : archaeologists.filter((a) => a.eraCategory === mode);

  const tabs: { value: FilterMode; label: string }[] = [
    { value: 'All', label: 'All Archaeologists' },
    { value: 'Historical Pioneer', label: 'Historical Pioneers' },
    { value: 'Contemporary Director', label: 'Field Directors' },
    { value: 'Timeline', label: 'History & Timeline' },
  ];

  return (
    <section
      id="archaeologists"
      aria-label="Prominent Archaeologists, History, and Landmark Projects"
      className="py-10 sm:py-14 bg-[#F7F7F7] border-t border-b border-neutral-200 w-full"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-3 mb-7 border-b-2 border-[#00447C]">
          <div>
            <h2 className="font-serif text-[2rem] sm:text-[2.65rem] text-[#00447C] font-normal leading-none">
              <em className="italic">prominent</em>{' '}
              <span className="uppercase tracking-[0.04em] text-[1.7rem] sm:text-[2.25rem]">
                Archaeologists &amp; History
              </span>
            </h2>
            <p className="text-sm text-neutral-700 mt-2 max-w-3xl">
              Explore the pioneers who established scientific excavation and conservation alongside contemporary field directors leading active maritime, stonework, and biomolecular projects.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter archaeologists and history"
            className="flex flex-wrap items-center gap-4 text-xs sm:text-sm"
          >
            {tabs.map((tab) => {
              const active = mode === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setMode(tab.value)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#00447C] ${
                    active
                      ? 'text-[#00447C] font-bold underline underline-offset-4'
                      : 'text-neutral-600 hover:text-[#00447C]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {mode === 'Timeline' ? (
          <div className="bg-white border border-neutral-200 p-5 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="font-serif text-2xl sm:text-3xl text-[#1F1F1F]">
                Archaeological Method &amp; Institute History (1884–2026)
              </h3>
              <button
                type="button"
                onClick={onOpenHistoryPage}
                className="px-5 py-2 text-xs font-bold uppercase tracking-wider bg-[#00447C] text-white hover:bg-[#00335E] transition-colors"
              >
                Open Dedicated History Page →
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {historyTimeline.map((item) => (
                <article
                  key={item.id}
                  className="border border-neutral-200 p-5 bg-[#FAFAFA] space-y-2"
                >
                  <p className="font-serif text-3xl text-[#C4451D] font-semibold">
                    {item.year}
                  </p>
                  <h4 className="text-base font-bold text-[#00447C]">
                    {item.title}
                  </h4>
                  <p className="text-sm text-neutral-700 leading-relaxed">
                    {item.description}
                  </p>
                  {item.extendedDetail && (
                    <p className="text-xs text-neutral-600 leading-relaxed pt-2 border-t border-neutral-200">
                      {item.extendedDetail}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-7">
            {filtered.map((person) => {
              const externalHref = sanitizeExternalUrl(person.externalUrl);
              return (
                <article
                  key={person.id}
                  className="bg-white border border-neutral-200 flex flex-col overflow-hidden"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                    <ResilientImage
                      src={sanitizeImageUrl(person.imageSrc)}
                      alt={person.imageAlt}
                      fallbackTitle={person.name}
                      className="w-full h-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                    />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#F4C4AE]">
                        {person.eraCategory} · {person.region}
                      </p>
                      <h3 className="font-serif text-2xl font-normal leading-tight">
                        {person.name}
                      </h3>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-[#00447C]">
                        {person.datesOrRole}
                      </p>
                      <p className="text-xs text-neutral-600">
                        <strong>Landmark Project:</strong> {person.landmarkProject}
                      </p>
                      <p className="text-sm text-neutral-700 leading-relaxed">
                        {person.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-3">
                      <span className="text-xs text-neutral-500 truncate">
                        {person.affiliation}
                      </span>
                      {externalHref ? (
                        <a
                          href={externalHref}
                          target="_top"
                          rel="noopener noreferrer"
                          className="text-xs font-bold uppercase tracking-wider text-[#C4451D] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                        >
                          Biography &amp; Project →
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectArchaeologist(person)}
                          className="text-xs font-bold uppercase tracking-wider text-[#C4451D] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
                        >
                          Biography &amp; Project →
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
