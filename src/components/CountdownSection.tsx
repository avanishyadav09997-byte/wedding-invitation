import React, { useEffect, useState } from 'react';
import { MapPin } from 'lucide-react';
import { SunburstMandala } from './RoyalOrnaments';

interface CountdownSectionProps {
  targetDateIso: string;
  displayDate: string;
  displayTime: string;
  venue: string;
  city: string;
  mapUrl: string;
  dressCodeSummary: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function calculateRemaining(targetIso: string): TimeRemaining {
  const target = new Date(targetIso).getTime();
  const now = Date.now();
  if (Number.isNaN(target) || target <= now) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const diff = target - now;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function CountdownSection({
  targetDateIso,
  displayDate,
  displayTime,
  venue,
  city,
  mapUrl,
  dressCodeSummary,
}: CountdownSectionProps) {
  const [time, setTime] = useState<TimeRemaining>(() => calculateRemaining(targetDateIso));

  useEffect(() => {
    setTime(calculateRemaining(targetDateIso));
    const timer = window.setInterval(() => {
      setTime(calculateRemaining(targetDateIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetDateIso]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="countdown"
      className="relative text-[#f5e3c9]"
      style={{
        background:
          'linear-gradient(180deg, #521a16 0%, #4b1713 55%, #3e120e 100%)',
      }}
    >
      <div className="max-w-4xl mx-auto px-10 sm:px-14 pt-14 pb-16 sm:pt-20 sm:pb-20 text-center">
        <SunburstMandala className="w-7 h-7 text-[#e3b35c] mx-auto mb-3 opacity-85" />

        <p className="font-serif italic text-lg sm:text-xl text-[#e2c299]/90 mb-1">
          until we meet
        </p>

        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-gold-foil leading-tight text-balance">
          Counting the days
        </h2>

        <p className="font-sans text-[11px] uppercase tracking-[0.26em] text-[#e4cfa9]/75 mt-2 mb-10">
          {time.isPast ? 'The wedding day has arrived' : 'To the Wedding'}
        </p>

        {/* Live 4-Unit Countdown Grid */}
        <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-xl mx-auto">
          {[
            { value: String(time.days), label: 'Days' },
            { value: pad(time.hours), label: 'Hours' },
            { value: pad(time.minutes), label: 'Minutes' },
            { value: pad(time.seconds), label: 'Seconds' },
          ].map((unit) => (
            <div
              key={unit.label}
              className="py-4 sm:py-5 px-2 border-y border-[#d6a14c]/30 bg-[#3a120e]/35 rounded-sm"
            >
              <div className="font-serif text-3xl sm:text-5xl font-medium text-[#f5dcb0] tabular-nums leading-none">
                {unit.value}
              </div>
              <div className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#d6b385]/80 mt-2.5">
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        {/* Fine antique divider */}
        <div className="my-12 sm:my-14 flex items-center justify-center gap-4 max-w-md mx-auto">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#d6a14c]/45" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#d6a14c]" aria-hidden="true" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#d6a14c]/45" />
        </div>

        {/* Good to Know 3-column strip */}
        <h3 className="font-serif italic text-3xl sm:text-4xl text-[#f3dfb9] mb-8">
          Good to know
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-6 text-center max-w-3xl mx-auto">
          <div className="space-y-1.5 px-2">
            <p className="font-serif italic text-xl text-[#e7bd6f]">When</p>
            <p className="text-sm text-[#f4e5d1] leading-relaxed">{displayDate}</p>
            <p className="text-xs text-[#dbc0a0]/80">{displayTime}</p>
          </div>

          <div className="space-y-1.5 px-2 sm:border-x sm:border-[#d6a14c]/20">
            <p className="font-serif italic text-xl text-[#e7bd6f]">Where</p>
            <p className="text-sm text-[#f4e5d1] leading-relaxed">
              {venue}, {city}
            </p>
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-[#e5ba6b] hover:text-[#f8dfb0] transition-colors mt-1"
            >
              <MapPin className="w-3 h-3" />
              Find venue on Google Maps
            </a>
          </div>

          <div className="space-y-1.5 px-2">
            <p className="font-serif italic text-xl text-[#e7bd6f]">Dress code</p>
            <p className="text-sm text-[#f4e5d1] leading-relaxed">{dressCodeSummary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
