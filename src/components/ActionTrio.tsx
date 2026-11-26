import React from 'react';
import { IMAGES } from '../data/instituteData';
import { ResilientImage } from './ResilientImage';

interface ActionTrioProps {
  onOpenNewsletter: () => void;
  onOpenMembership: () => void;
  onOpenDonate: () => void;
}

export const ActionTrio: React.FC<ActionTrioProps> = ({
  onOpenNewsletter,
  onOpenMembership,
  onOpenDonate,
}) => {
  const cards = [
    {
      id: 'newsletter',
      title: (
        <>
          <span className="uppercase tracking-wide">Field</span>{' '}
          <em className="italic font-normal">e-update</em>
        </>
      ),
      description:
        'The latest news and important announcements from headquarters are highlighted in our monthly email newsletter. Subscribe to stay connected with excavations and events.',
      buttonLabel: 'Connect',
      buttonColor: 'bg-[#00447C] hover:bg-[#00335E]',
      imageSrc: IMAGES.fieldSurvey,
      imageAlt: 'Archaeologists using a surveying tripod above a Mediterranean bay',
      onClick: onOpenNewsletter,
    },
    {
      id: 'membership',
      title: (
        <>
          <em className="italic font-normal">become a</em>{' '}
          <span className="uppercase tracking-wide">Member</span>
        </>
      ),
      description:
        'When you join the Archaeological Institute of North America, you join a community passionate about fieldwork, protecting cultural heritage, and sharing primary research.',
      buttonLabel: 'Join',
      buttonColor: 'bg-[#C4451D] hover:bg-[#A63815]',
      imageSrc: IMAGES.excavationTeam,
      imageAlt: 'Archaeological excavation team gathered beneath olive trees',
      onClick: onOpenMembership,
    },
    {
      id: 'support',
      title: (
        <>
          <em className="italic font-normal">support</em>{' '}
          <span className="uppercase tracking-wide">Us</span>
        </>
      ),
      description:
        'Our nonprofit advances awareness, education, fieldwork, preservation, and research of archaeological sites worldwide. Your contribution directly funds grants and site protection.',
      buttonLabel: 'Donate',
      buttonColor: 'bg-[#00447C] hover:bg-[#00335E]',
      imageSrc: IMAGES.artifactConservation,
      imageAlt: 'Archaeologist brushing soil from a decorated terracotta sherd',
      onClick: onOpenDonate,
    },
  ];

  return (
    <section
      id="fieldwork"
      aria-label="Get Involved"
      className="py-12 sm:py-14 bg-white"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {cards.map((card) => (
            <article
              key={card.id}
              className="relative overflow-hidden min-h-[340px] flex flex-col justify-between bg-[#26221E]"
            >
              <div className="absolute inset-0">
                <ResilientImage
                  src={card.imageSrc}
                  alt={card.imageAlt}
                  fallbackTitle={card.buttonLabel}
                  className="w-full h-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#1B1917]/58"
                />
              </div>

              <div className="relative p-7 flex flex-col justify-between h-full">
                <h2 className="font-serif text-[2rem] text-white leading-tight mb-4">
                  {card.title}
                </h2>

                <div className="mt-auto">
                  <p className="text-[14px] text-neutral-100 leading-relaxed mb-5">
                    {card.description}
                  </p>
                  <button
                    type="button"
                    onClick={card.onClick}
                    className={`inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${card.buttonColor}`}
                  >
                    {card.buttonLabel}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
