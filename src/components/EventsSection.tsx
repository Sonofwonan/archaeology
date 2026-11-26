import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { UPCOMING_EVENTS, UpcomingEvent, IMAGES } from '../data/instituteData';
import { ResilientImage } from './ResilientImage';

interface EventsSectionProps {
  onSelectEvent: (event: UpcomingEvent) => void;
  onOpenAllEvents: () => void;
}

type EventFilter = 'All' | 'Lecture' | 'Zoom Lecture' | 'Screening';

export const EventsSection: React.FC<EventsSectionProps> = ({
  onSelectEvent,
  onOpenAllEvents,
}) => {
  const [filter, setFilter] = useState<EventFilter>('All');

  const filteredEvents =
    filter === 'All'
      ? UPCOMING_EVENTS
      : UPCOMING_EVENTS.filter((ev) => {
          if (filter === 'Screening') return ev.type === null || ev.type === 'Screening';
          return ev.type === filter;
        });

  const filterTabs: { value: EventFilter; label: string }[] = [
    { value: 'All', label: 'All' },
    { value: 'Lecture', label: 'Lectures' },
    { value: 'Zoom Lecture', label: 'Zoom' },
    { value: 'Screening', label: 'Screenings' },
  ];

  return (
    <section
      id="events"
      aria-label="Upcoming Events"
      className="py-12 sm:py-14 bg-white"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Clean Underline */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-3 mb-7 border-b-2 border-[#00447C]">
          <h2 className="font-serif text-[2.3rem] sm:text-[2.65rem] text-[#00447C] font-normal leading-none">
            <em className="italic">upcoming</em>{' '}
            <span className="uppercase tracking-[0.04em] text-[1.95rem] sm:text-[2.25rem]">
              Events
            </span>
          </h2>

          <div
            role="group"
            aria-label="Filter upcoming events"
            className="flex items-center gap-5 text-sm"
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

        {/* 5-Column Event Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {filteredEvents.map((event) => (
            <article
              key={event.id}
              className="flex flex-col bg-white border border-[#C4451D]"
            >
              <div className="bg-[#C4451D] text-white px-4 py-3 text-center">
                <time className="text-sm font-normal tracking-wide">
                  {event.date}
                </time>
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  {event.type && (
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#00447C] mb-2">
                      {event.type}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectEvent(event)}
                    className="text-left group focus-visible:outline-2 focus-visible:outline-[#00447C]"
                  >
                    <h3 className="text-[14px] font-bold text-[#1A1A1A] leading-snug group-hover:text-[#00447C] transition-colors">
                      {event.title}
                    </h3>
                  </button>
                </div>

                <div className="pt-4 mt-4">
                  <button
                    type="button"
                    onClick={() => onSelectEvent(event)}
                    className="text-xs font-normal text-[#C4451D] hover:underline underline-offset-4 text-left"
                  >
                    {event.cityLabel}
                  </button>
                </div>
              </div>
            </article>
          ))}

          {/* Explore More Events Card */}
          <button
            type="button"
            onClick={onOpenAllEvents}
            className="relative overflow-hidden min-h-[240px] flex flex-col items-center justify-center p-6 text-center bg-[#00447C] text-white group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00447C]"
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
                className="absolute inset-0 bg-[#00447C]/78 group-hover:bg-[#003663]/84 transition-colors"
              />
            </div>

            <div className="relative flex flex-col items-center">
              <span className="text-xl uppercase tracking-[0.06em] font-normal leading-snug mb-4">
                Explore<br />More<br />Events
              </span>
              <ChevronRight className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
};
