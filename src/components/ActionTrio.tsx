import React from 'react';
import { ActionCardItem } from '../data/instituteData';
import { ResilientImage } from './ResilientImage';
import { sanitizeExternalUrl, sanitizeImageUrl } from '../lib/supabaseClient';

interface ActionTrioProps {
  cards: ActionCardItem[];
  onOpenDispatchesBrief: () => void;
  onOpenGrantsPage: () => void;
  onOpenPreservationPage: () => void;
}

export const ActionTrio: React.FC<ActionTrioProps> = ({
  cards,
  onOpenDispatchesBrief,
  onOpenGrantsPage,
  onOpenPreservationPage,
}) => {
  const handleCardAction = (targetType: ActionCardItem['targetType']) => {
    if (targetType === 'dispatches') onOpenDispatchesBrief();
    else if (targetType === 'grants') onOpenGrantsPage();
    else onOpenPreservationPage();
  };

  return (
    <section
      id="fieldwork"
      aria-label="Core Institute Programs"
      className="py-8 sm:py-12 bg-white w-full"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-7">
          {cards.map((card) => {
            const externalHref = sanitizeExternalUrl(card.externalUrl);
            const buttonClasses = `inline-flex items-center justify-center px-5 sm:px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              card.variant === 'terracotta'
                ? 'bg-[#C4451D] hover:bg-[#A63815]'
                : 'bg-[#00447C] hover:bg-[#00335E]'
            }`;

            return (
              <article
                key={card.id}
                className="relative overflow-hidden min-h-[240px] sm:min-h-[340px] flex flex-col justify-between bg-[#26221E]"
              >
                <div className="absolute inset-0">
                  <ResilientImage
                    src={sanitizeImageUrl(card.imageSrc)}
                    alt={card.imageAlt}
                    fallbackTitle={card.buttonLabel}
                    className="w-full h-full object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#1B1917]/60"
                  />
                </div>

                <div className="relative p-5 sm:p-8 flex flex-col justify-between h-full">
                  <h2 className="font-serif text-2xl sm:text-[2.1rem] text-white leading-tight mb-3 sm:mb-4">
                    <em className="italic font-normal">{card.italicLead}</em>{' '}
                    <span className="uppercase tracking-wide">{card.uprightTitle}</span>
                  </h2>

                  <div className="mt-auto">
                    <p className="text-[13px] sm:text-[14px] text-neutral-100 leading-relaxed mb-4 sm:mb-5">
                      {card.description}
                    </p>
                    {externalHref ? (
                      <a
                        href={externalHref}
                        target="_top"
                        rel="noopener noreferrer"
                        className={buttonClasses}
                      >
                        {card.buttonLabel}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleCardAction(card.targetType)}
                        className={buttonClasses}
                      >
                        {card.buttonLabel}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
