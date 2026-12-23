import React, { useState } from 'react';
import { FloatingGoldPetals, GoldWaxSeal } from './RoyalOrnaments';

interface ScrollSplashProps {
  invocation: string;
  groomFirst: string;
  brideFirst: string;
  displayDate: string;
  onUnrollComplete: () => void;
}

export function ScrollSplash({
  invocation,
  groomFirst,
  brideFirst,
  displayDate,
  onUnrollComplete,
}: ScrollSplashProps) {
  const [unrolling, setUnrolling] = useState(false);

  const handleUnroll = () => {
    if (unrolling) return;
    setUnrolling(true);
    window.setTimeout(() => {
      onUnrollComplete();
    }, 1050);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleUnroll}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleUnroll();
        }
      }}
      aria-label="Tap anywhere to unroll wedding invitation"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-6 cursor-pointer maroon-velvet transition-opacity duration-700 ${
        unrolling ? 'pointer-events-none' : ''
      }`}
      style={{
        opacity: unrolling ? 0 : 1,
        transitionDelay: unrolling ? '520ms' : '0ms',
      }}
    >
      {/* Warm central candlelight glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(214, 146, 65, 0.22) 0%, rgba(112, 36, 26, 0.14) 36%, transparent 72%)',
        }}
        aria-hidden="true"
      />

      <FloatingGoldPetals count={18} tone="gold" />

      {/* Ornate fine corner border */}
      <div
        className="absolute inset-4 sm:inset-8 border border-[#d6a14c]/25 pointer-events-none rounded-sm"
        aria-hidden="true"
      >
        <div className="absolute inset-1.5 border border-[#d6a14c]/12" />
      </div>

      <div
        className="relative z-10 flex flex-col items-center text-center max-w-lg w-full transition-all duration-700 ease-out"
        style={{
          transform: unrolling ? 'scale(1.06)' : 'scale(1)',
        }}
      >
        {/* Sacred Invocation */}
        <p
          className="font-devanagari text-sm sm:text-base text-[#e8c67e] tracking-[0.12em] mb-4 transition-all duration-500"
          style={{ opacity: unrolling ? 0 : 0.95, transform: unrolling ? 'translateY(-16px)' : 'translateY(0)' }}
        >
          {invocation}
        </p>

        {/* Subtitle */}
        <p
          className="font-sans text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#dfc7a6]/80 mb-5 transition-all duration-500"
          style={{ opacity: unrolling ? 0 : 1, transform: unrolling ? 'translateY(-12px)' : 'translateY(0)' }}
        >
          Wedding Invitation
        </p>

        {/* Couple Names */}
        <div
          className="mb-9 sm:mb-11 transition-all duration-600"
          style={{ opacity: unrolling ? 0 : 1, transform: unrolling ? 'translateY(-14px)' : 'translateY(0)' }}
        >
          <h1 className="font-serif italic text-5xl sm:text-6xl md:text-7xl font-medium text-[#f5dfba] leading-[0.98] tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
            {groomFirst}
          </h1>
          <span className="block font-serif italic text-2xl sm:text-3xl text-[#d6a14c] my-1.5">
            &amp;
          </span>
          <h1 className="font-serif italic text-5xl sm:text-6xl md:text-7xl font-medium text-[#f5dfba] leading-[0.98] tracking-tight drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
            {brideFirst}
          </h1>
        </div>

        {/* Interactive Royal Scroll Roll with Gold Finials & Wax Seal */}
        <div className="relative w-full max-w-[340px] sm:max-w-[400px] h-28 flex items-center justify-center my-2">
          {/* Parchment window revealed smoothly between top and bottom rods */}
          <div
            className="absolute left-5 right-5 overflow-hidden rounded-sm transition-all duration-700 ease-out flex items-center justify-center"
            style={{
              height: unrolling ? '220px' : '22px',
              background:
                'linear-gradient(180deg, #e5c69d 0%, #f8ecdb 25%, #f5e5cf 75%, #ddba8d 100%)',
              boxShadow: '0 22px 60px rgba(0,0,0,0.45)',
              opacity: unrolling ? 0.96 : 0,
            }}
          >
            <div className="font-serif italic text-[#6d3d12] text-2xl opacity-75 select-none">
              Welcome
            </div>
          </div>

          {/* Top Scroll Rod */}
          <div
            className="absolute left-0 right-0 flex items-center justify-between transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: unrolling ? 'translateY(-110px)' : 'translateY(-11px)',
            }}
          >
            {/* Left finial */}
            <div className="w-6 h-12 rounded-l-full rounded-r-sm bg-gradient-to-b from-[#f5dc9f] via-[#c78f36] to-[#6e430c] shadow-[0_6px_14px_rgba(0,0,0,0.5)] border border-[#f5dc9f]/35 shrink-0" />
            {/* Rod body */}
            <div className="flex-1 h-9 bg-gradient-to-b from-[#e4be7e] via-[#f6e4c4] to-[#a97834] shadow-[0_8px_18px_rgba(0,0,0,0.45)] relative overflow-hidden">
              <div className="absolute inset-x-0 top-1.5 h-px bg-white/45" />
              <div className="absolute inset-x-0 bottom-2 h-px bg-[#5a350c]/35" />
              {/* Ribbon wraps */}
              <div className="absolute left-[18%] inset-y-0 w-2 bg-gradient-to-b from-[#a83e2b] via-[#7f2419] to-[#4d130c]" />
              <div className="absolute right-[18%] inset-y-0 w-2 bg-gradient-to-b from-[#a83e2b] via-[#7f2419] to-[#4d130c]" />
            </div>
            {/* Right finial */}
            <div className="w-6 h-12 rounded-r-full rounded-l-sm bg-gradient-to-b from-[#f5dc9f] via-[#c78f36] to-[#6e430c] shadow-[0_6px_14px_rgba(0,0,0,0.5)] border border-[#f5dc9f]/35 shrink-0" />
          </div>

          {/* Bottom Scroll Rod */}
          <div
            className="absolute left-0 right-0 flex items-center justify-between transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: unrolling ? 'translateY(110px)' : 'translateY(11px)',
            }}
          >
            <div className="w-6 h-12 rounded-l-full rounded-r-sm bg-gradient-to-b from-[#f5dc9f] via-[#c78f36] to-[#6e430c] shadow-[0_6px_14px_rgba(0,0,0,0.5)] border border-[#f5dc9f]/35 shrink-0" />
            <div className="flex-1 h-9 bg-gradient-to-b from-[#d8aa64] via-[#f0d8b2] to-[#986826] shadow-[0_10px_24px_rgba(0,0,0,0.55)] relative overflow-hidden">
              <div className="absolute inset-x-0 top-1.5 h-px bg-white/35" />
              <div className="absolute left-[18%] inset-y-0 w-2 bg-gradient-to-b from-[#a83e2b] via-[#7f2419] to-[#4d130c]" />
              <div className="absolute right-[18%] inset-y-0 w-2 bg-gradient-to-b from-[#a83e2b] via-[#7f2419] to-[#4d130c]" />
            </div>
            <div className="w-6 h-12 rounded-r-full rounded-l-sm bg-gradient-to-b from-[#f5dc9f] via-[#c78f36] to-[#6e430c] shadow-[0_6px_14px_rgba(0,0,0,0.5)] border border-[#f5dc9f]/35 shrink-0" />
          </div>

          {/* Crimson Wax Seal Center */}
          <div
            className="relative z-20 transition-all duration-500 ease-out"
            style={{
              transform: unrolling ? 'scale(0.35) rotate(24deg)' : 'scale(1)',
              opacity: unrolling ? 0 : 1,
            }}
          >
            <GoldWaxSeal
              groomInitial={groomFirst.trim().charAt(0).toUpperCase() || 'R'}
              brideInitial={brideFirst.trim().charAt(0).toUpperCase() || 'S'}
              size="md"
              className="animate-seal-glow ring-4 ring-[#8d2d20]/80"
            />
          </div>
        </div>

        {/* Date & Prompt */}
        <div
          className="mt-8 sm:mt-10 space-y-2.5 transition-all duration-500"
          style={{ opacity: unrolling ? 0 : 1, transform: unrolling ? 'translateY(14px)' : 'translateY(0)' }}
        >
          <p className="font-serif italic text-lg sm:text-xl text-[#f0d8b2]">
            {displayDate}
          </p>
          <p className="font-sans text-[11px] tracking-[0.26em] uppercase text-[#d6a14c] animate-soft-pulse">
            Tap anywhere to unroll
          </p>
        </div>
      </div>
    </div>
  );
}
