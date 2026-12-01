import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { UpcomingEvent, IMAGES } from '../data/instituteData';
import { ResilientImage } from './ResilientImage';
import { sanitizeExternalUrl } from '../lib/supabaseClient';

interface EventsSectionProps {
  events: UpcomingEvent[];
  onSelectEvent: (event: UpcomingEvent) => void;
}

type EventFilter = 'All' | 'Lecture' | 'Zoom Lecture' | 'Screening' | 'Symposium';

export const EventsSection: React.FC<EventsSectionProps> = ({
  events,
  onSelectEvent,
}) => {
  const [filter, setFilter] = useState<EventFilter>('All');

  const filteredEvents =
    filter === 'All'
      ? events.slice(0, 5)
      : events.filter((ev) => ev.type === filter);

  const filterTabs: { value: EventFilter; label: string }[] = [
    { value: 'All', label: 'All' },
    { value: 'Lecture', label: 'Lectures' },
    { value: 'Zoom Lecture', label: 'Zoom' },
    { value: 'Screening', label: 'Screenings' },
    { value: 'Symposium', label: 'Symposia' },
  ];

  return (
    <section
      id="events"
      aria-label="Upcoming Events"
      className="py-8 sm:py-12 bg-white w-full"
    >
      <div className="w-full max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-3 mb-6 border-b-2 border-[#00447C]">
          <h2 className="font-serif text-[2rem] sm:text-[2.65rem] text-[#00447C] font-normal leading-none">
            <em className="italic">upcoming</em>{' '}
            <span className="uppercase tracking-[0.04em] text-[1.7rem] sm:text-[2.25rem]">
              Events
            </span>
          </h2>

          <div
            role="group"
            aria-label="Filter upcoming events"
            className="flex flex-wrap items-center gap-4 text-xs sm:text-sm"
          >
            {filterTabs.map((tab) => {
              const active = filter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  onClick={() => setFilter(tab.value)}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-5">
          {filteredEvents.map((event) => {
            const externalHref = sanitizeExternalUrl(event.externalUrl);

            return (
              <article
                key={event.id}
                className="flex flex-col bg-white border border-[#C4451D]"
              >
                <div className="bg-[#C4451D] text-white px-3 py-2.5 text-center">
                  <time className="text-xs sm:text-sm font-normal tracking-wide">
                    {event.date}
                  </time>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#00447C] mb-1.5">
                      {event.type} · {event.time}
                    </p>
                    {externalHref ? (
                      <a
                        href={externalHref}
                        target="_top"
                        rel="noopener noreferrer"
                        className="block text-left group focus-visible:outline-2 focus-visible:outline-[#00447C]"
                      >
                        <h3 className="text-[14px] font-bold text-[#1A1A1A] leading-snug group-hover:text-[#00447C] transition-colors">
                          {event.title}
                        </h3>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onSelectEvent(event)}
                        className="text-left group focus-visible:outline-2 focus-visible:outline-[#00447C]"
                      >
                        <h3 className="text-[14px] font-bold text-[#1A1A1A] leading-snug group-hover:text-[#00447C] transition-colors">
                          {event.title}
                        </h3>
                      </button>
                    )}
                    <p className="text-xs text-neutral-600 mt-2">
                      {event.speaker}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
                    {externalHref ? (
                      <>
                        <a
                          href={externalHref}
                          target="_top"
                          rel="noopener noreferrer"
                          className="text-xs font-normal text-[#C4451D] hover:underline underline-offset-4 text-left truncate"
                        >
                          {event.cityLabel}
                        </a>
                        <a
                          href={externalHref}
                          target="_top"
                          rel="noopener noreferrer"
                          className="text-xs font-bold text-[#00447C] hover:underline whitespace-nowrap shrink-0"
                        >
                          Details →
                        </a>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => onSelectEvent(event)}
                          className="text-xs font-normal text-[#C4451D] hover:underline underline-offset-4 text-left truncate"
                        >
                          {event.cityLabel}
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectEvent(event)}
                          className="text-xs font-bold text-[#00447C] hover:underline whitespace-nowrap shrink-0"
                        >
                          Details →
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          <a
            href="https://www.archaeological.org/events/"
            target="_top"
            rel="noopener noreferrer"
            className="relative overflow-hidden min-h-[180px] sm:min-h-[240px] flex flex-col items-center justify-center p-5 text-center bg-[#00447C] text-white group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00447C]"
          >
            <div className="absolute inset-0">
              <ResilientImage
                src={IMAGES.romanRelief}
                alt="Roman architectural stone masonry"
                fallbackTitle="Explore More Events"
                className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#00447C]/80 group-hover:bg-[#003663]/86 transition-colors"
              />
            </div>

            <div className="relative flex flex-col items-center">
              <span className="text-lg sm:text-xl uppercase tracking-[0.06em] font-normal leading-snug mb-3">
                Explore<br />All<br />Events
              </span>
              <ChevronRight className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};
