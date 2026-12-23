import React from 'react';
import { ArrowRight, CalendarPlus, MapPin } from 'lucide-react';
import type { WeddingEvent } from '../types/wedding';
import { downloadEventIcs } from '../utils/calendar';
import { FireworksCanvas } from './FireworksCanvas';
import { SunburstMandala } from './RoyalOrnaments';

interface EventsShowcaseProps {
  events: WeddingEvent[];
  coupleTitle: string;
}

export function EventsShowcase({ events, coupleTitle }: EventsShowcaseProps) {
  return (
    <section
      id="celebrations"
      className="relative parchment-texture py-20 sm:py-28 px-4 sm:px-6 overflow-x-clip"
    >
      <div className="max-w-3xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-14 sm:mb-16">
          <SunburstMandala className="w-7 h-7 text-[#c9923d] mx-auto mb-3" />
          <p className="font-serif italic text-lg text-[#9c5a2c]">
            the auspicious events
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-[#571e1a] mt-1 text-balance">
            Wedding Celebrations
          </h2>
          <p className="text-sm text-[#6f4a40] mt-2.5">
            Save the dates and join us for every ceremony
          </p>
        </div>

        {/* Sequential Royal Event Cards */}
        <div className="space-y-16 sm:space-y-20">
          {events.map((event) => {
            const isFireworks = event.imageVariant === 'fireworks-night';

            return (
              <article
                key={event.id}
                className="relative mx-auto max-w-xl rounded-2xl overflow-hidden shadow-[0_24px_65px_rgba(61,19,16,0.22)] border border-[#c9923d]/45 bg-[#541b17]"
              >
                {/* Illustrated Header Artwork */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#3d1310]">
                  <img
                    src={event.imageUrl}
                    alt={`${event.title} celebration illustration`}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03] ${
                      isFireworks
                        ? 'brightness-[0.52] contrast-[1.18] saturate-[1.15] hue-rotate-[-8deg]'
                        : ''
                    }`}
                  />

                  {/* Evening twilight tint & animated palace fireworks for Reception */}
                  {isFireworks && (
                    <>
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(16, 20, 56, 0.72) 0%, rgba(28, 18, 48, 0.36) 52%, rgba(84, 27, 23, 0.85) 100%)',
                        }}
                        aria-hidden="true"
                      />
                      <FireworksCanvas />
                    </>
                  )}

                  {/* Subtle bottom fade into the maroon velvet card */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-20 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, #541b17 0%, rgba(84, 27, 23, 0.65) 45%, transparent 100%)',
                    }}
                    aria-hidden="true"
                  />
                </div>

                {/* Decorative antique gold curved crown crest divider */}
                <div className="relative -mt-6 z-10 flex flex-col items-center pointer-events-none">
                  <svg viewBox="0 0 240 28" className="w-44 h-6 text-[#d6a14c]" fill="none" aria-hidden="true">
                    <path
                      d="M0 24 Q60 24 92 10 Q112 2 120 2 Q128 2 148 10 Q180 24 240 24"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      fill="#541b17"
                    />
                    <circle cx="120" cy="11" r="3" fill="currentColor" />
                  </svg>
                </div>

                {/* Maroon Velvet Details Body */}
                <div className="px-7 sm:px-10 pt-2 pb-9 text-center text-[#f5e3cc]">
                  <p className="font-serif italic text-base sm:text-lg text-[#e8c682] mb-1">
                    {event.dayLabel}
                  </p>
                  <h3 className="font-serif text-4xl sm:text-5xl font-medium text-[#f8e6c6] leading-none mb-7">
                    {event.title}
                  </h3>

                  {/* Structured Info Rows */}
                  <div className="space-y-4 text-left max-w-sm mx-auto border-t border-[#d6a14c]/25 pt-5">
                    <div className="grid grid-cols-[76px_1fr] gap-3 items-baseline border-b border-[#d6a14c]/15 pb-3">
                      <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#d9b275]">
                        Time
                      </span>
                      <span className="font-serif text-lg sm:text-xl text-[#f7e7d0] leading-snug tabular-nums">
                        {event.timeRange}
                      </span>
                    </div>

                    <div className="grid grid-cols-[76px_1fr] gap-3 items-baseline border-b border-[#d6a14c]/15 pb-3">
                      <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#d9b275]">
                        Venue
                      </span>
                      <div>
                        <p className="font-serif text-lg sm:text-xl text-[#f7e7d0] leading-snug">
                          {event.venue}
                        </p>
                        <p className="text-xs text-[#dbc0a0]/80 mt-0.5">{event.address}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-[76px_1fr] gap-3 items-baseline border-b border-[#d6a14c]/15 pb-3">
                      <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#d9b275]">
                        Attire
                      </span>
                      <span className="font-serif text-lg sm:text-xl text-[#f7e7d0] leading-snug">
                        {event.attire}
                      </span>
                    </div>

                    {event.subSchedule && event.subSchedule.length > 0 && (
                      <div className="grid grid-cols-[76px_1fr] gap-3 items-start border-b border-[#d6a14c]/15 pb-3">
                        <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-[#d9b275] pt-1">
                          Timings
                        </span>
                        <dl className="space-y-1.5">
                          {event.subSchedule.map((item) => (
                            <div
                              key={item.label}
                              className="flex items-baseline justify-between gap-4 text-sm"
                            >
                              <dt className="text-[#dfc29e] tabular-nums text-xs">
                                {item.time}
                              </dt>
                              <dd className="font-serif text-lg text-[#f7e7d0]">
                                {item.label}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}
                  </div>

                  <p className="font-serif italic text-base sm:text-lg text-[#ebd0ad]/90 mt-6 max-w-xs mx-auto leading-relaxed">
                    {event.description}
                  </p>

                  {/* Action Links */}
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                    <a
                      href={event.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#ebc87e] hover:text-white transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Find venue on Google Maps</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                    {!event.isPending && event.calendarStart && (
                      <>
                        <span className="text-[#d6a14c]/35" aria-hidden="true">
                          ·
                        </span>
                        <button
                          type="button"
                          onClick={() => downloadEventIcs(event, coupleTitle)}
                          className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#e7d0b2]/85 hover:text-[#ebc87e] transition-colors cursor-pointer"
                        >
                          <CalendarPlus className="w-3.5 h-3.5" />
                          <span>Save Date</span>
                        </button>
                      </>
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
}
