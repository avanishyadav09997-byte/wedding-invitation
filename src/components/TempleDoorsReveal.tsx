import React, { useState } from 'react';
import { SunburstMandala } from './RoyalOrnaments';

interface TempleDoorsRevealProps {
  groomFirst: string;
  brideFirst: string;
  storyParagraph1: string;
  storyParagraph2: string;
}

/**
 * Royal carved palace temple doors that remain CLOSED when you scroll to them,
 * and swing open majestically in 3D only when tapped or clicked to reveal "Our Story".
 */
export function TempleDoorsReveal({
  groomFirst,
  brideFirst,
  storyParagraph1,
  storyParagraph2,
}: TempleDoorsRevealProps) {
  const [isOpen, setIsOpen] = useState(false);

  const doorAngle = isOpen ? 96 : 0;
  const firstLetter = storyParagraph1.trim().charAt(0) || 'W';
  const restOfP1 = storyParagraph1.trim().slice(1);
  const groomInitial = groomFirst.trim().charAt(0).toUpperCase() || 'R';
  const brideInitial = brideFirst.trim().charAt(0).toUpperCase() || 'N';

  const handleToggle = () => setIsOpen((prev) => !prev);

  return (
    <section
      id="our-story"
      className="relative pt-14 pb-28 sm:pt-20 sm:pb-36 px-8 sm:px-14 overflow-x-clip"
      style={{
        background:
          'linear-gradient(180deg, #3e120e 0%, #4d1712 22%, #3f130f 56%, #6e3124 80%, #c69679 92%, #f3e2ce 100%)',
      }}
    >
      {/* Ethereal warm temple candlelight glow behind doorway */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 44%, rgba(242, 198, 114, 0.24) 0%, rgba(168, 78, 36, 0.1) 38%, transparent 68%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[660px] mx-auto">
        {/* Subtle poetic section crown above closed royal gate */}
        <div className="text-center mb-8 sm:mb-10">
          <p className="font-serif italic text-lg sm:text-xl text-[#ecc988]/90">
            enter the royal sanctuary
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-gold-foil mt-1">
            Our Story
          </h2>
        </div>

        {/* Ornate Royal Toran Arch Crown & Brass Bells */}
        <div className="relative flex flex-col items-center mb-[-2px] z-20 pointer-events-none select-none">
          {/* Upper stepped golden palace lintel */}
          <div className="w-[106%] h-4 rounded-t-full bg-gradient-to-b from-[#f3d188] via-[#b87b26] to-[#68380b] shadow-[0_-4px_24px_rgba(235,190,104,0.22)]" />
          <div className="w-[102%] h-7 sm:h-9 bg-gradient-to-b from-[#d99d43] via-[#9e611c] to-[#4f2606] shadow-[0_6px_22px_rgba(0,0,0,0.5)] border-x border-[#f2cf84]/55 flex items-center justify-around px-5">
            {Array.from({ length: 11 }).map((_, i) => (
              <span
                key={i}
                className={`w-2 h-2 rounded-full shadow-inner ${
                  i % 2 === 0 ? 'bg-[#f4d48c]/85' : 'bg-[#a82d2d]/80'
                }`}
              />
            ))}
          </div>

          {/* Lush marigold, red rose & hanging brass temple bells toran */}
          <svg
            viewBox="0 0 600 54"
            className="w-[94%] h-11 sm:h-12 drop-shadow-[0_6px_12px_rgba(0,0,0,0.45)]"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {[0, 120, 240, 360, 480].map((x) => (
              <g key={x}>
                <path
                  d={`M${x},0 Q${x + 60},40 ${x + 120},0`}
                  fill="none"
                  stroke="#df781b"
                  strokeWidth="10"
                  strokeLinecap="round"
                />
                <path
                  d={`M${x + 4},0 Q${x + 60},34 ${x + 116},0`}
                  fill="none"
                  stroke="#f9c84e"
                  strokeWidth="5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                {/* Rose buds & brass bell */}
                <circle cx={x + 60} cy="24" r="5" fill="#b82c32" stroke="#631116" strokeWidth="0.6" />
                <line x1={x + 60} y1="29" x2={x + 60} y2="39" stroke="#e4b35d" strokeWidth="1.6" />
                <path
                  d={`M${x + 54},45 Q${x + 60},36 ${x + 66},45 L${x + 68},49 L${x + 52},49 Z`}
                  fill="#f2cb79"
                  stroke="#8b5511"
                  strokeWidth="0.8"
                />
                <circle cx={x + 60} cy="50" r="2" fill="#8b5511" />
              </g>
            ))}
          </svg>
        </div>

        {/* Carved Doorway Arch Container */}
        <div className="relative flex items-stretch justify-center shadow-[0_32px_95px_rgba(0,0,0,0.62)] rounded-b-lg">
          {/* Left Ornate Carved Golden Pillar */}
          <div
            className="w-6 sm:w-10 shrink-0 rounded-bl-md bg-gradient-to-r from-[#4b2307] via-[#cb8b2f] to-[#5e2f0a] border-r border-[#f4d48c]/45 relative overflow-hidden"
            aria-hidden="true"
          >
            <div className="absolute inset-y-4 inset-x-1.5 flex flex-col justify-between items-center opacity-70">
              {Array.from({ length: 7 }).map((_, i) => (
                <div
                  key={i}
                  className="w-full h-12 border border-[#f5d896]/60 rounded-t-full bg-[#411d05]/45 flex items-center justify-center"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f5d896]/70" />
                </div>
              ))}
            </div>
          </div>

          {/* Central Stage: Interior Sanctuary + Closed Royal 3D Doors */}
          <div className="relative flex-1 min-h-[520px] sm:min-h-[580px] overflow-hidden bg-[#3a0a0d] doors-perspective">
            {/* Interior Royal Red Paper Story Sanctuary */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center px-6 sm:px-12 py-12 text-center transition-all duration-700"
              style={{
                opacity: isOpen ? 1 : 0.25,
                transform: isOpen ? 'scale(1)' : 'scale(0.97)',
                background:
                  'radial-gradient(circle at 50% 34%, #8d1d24 0%, #641217 48%, #3c090c 100%)',
              }}
            >
              {/* Subtle handmade royal red paper texture overlay */}
              <div
                className="absolute inset-0 pointer-events-none opacity-25 mix-blend-soft-light"
                style={{
                  backgroundImage:
                    'radial-gradient(rgba(255,235,205,0.22) 0.5px, transparent 0.5px), radial-gradient(rgba(20,2,4,0.35) 0.6px, transparent 0.6px)',
                  backgroundSize: '18px 18px, 13px 13px',
                  backgroundPosition: '0 0, 6px 7px',
                }}
                aria-hidden="true"
              />
              {/* Soft inner paper vignette */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  boxShadow: 'inset 0 0 64px rgba(18, 2, 4, 0.58)',
                }}
                aria-hidden="true"
              />

              <div
                className="absolute inset-4 sm:inset-6 rounded-t-full border-[1.5px] border-[#e7be6f]/65 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="absolute inset-6 sm:inset-8 rounded-t-full border border-[#e7be6f]/30 pointer-events-none"
                aria-hidden="true"
              />

              <SunburstMandala className="w-7 h-7 text-[#f0cb7a] mb-3 relative z-10" />

              <p className="font-serif italic text-base sm:text-lg text-[#f3d9a4] relative z-10">
                the story of
              </p>

              <h3 className="font-serif text-3xl sm:text-5xl font-medium text-white mt-1 mb-6 leading-tight relative z-10 text-balance drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
                {groomFirst} <span className="italic text-[#ecc268]">&amp;</span>{' '}
                {brideFirst}
              </h3>

              <div className="relative z-10 max-w-md space-y-4 text-left sm:text-center">
                <p className="font-sans text-sm sm:text-[15px] leading-[1.82] text-[#fffaf3]">
                  <span className="font-serif text-5xl leading-[0.82] float-left mr-2.5 mt-1 text-[#f5d27d] font-semibold">
                    {firstLetter}
                  </span>
                  {restOfP1}
                </p>
                <p className="font-sans text-sm sm:text-[15px] leading-[1.82] text-[#fffaf3]">
                  {storyParagraph2}
                </p>
              </div>

              <button
                type="button"
                onClick={handleToggle}
                className="relative z-10 mt-8 px-5 py-1.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#f5dc9d] border-b border-[#e6be6f]/60 hover:text-white hover:border-white transition-colors cursor-pointer"
              >
                Close doors
              </button>
            </div>

            {/* Warm golden inner sanctuary glow peeking along the closed vertical seam */}
            <div
              className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-5 z-25 pointer-events-none transition-opacity duration-500"
              style={{
                opacity: isOpen ? 0 : 0.75,
                background:
                  'radial-gradient(ellipse at center, rgba(255,222,138,0.85) 0%, rgba(214,152,58,0.2) 55%, transparent 100%)',
              }}
              aria-hidden="true"
            />

            {/* LEFT Royal Carved Wooden Door Leaf */}
            <div
              onClick={handleToggle}
              role="button"
              tabIndex={0}
              aria-label="Tap to open royal palace doors"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleToggle();
                }
              }}
              className="door-leaf-left absolute inset-y-0 left-0 w-1/2 cursor-pointer z-20"
              style={{
                transform: `rotateY(-${doorAngle}deg)`,
                transition: 'transform 1.15s cubic-bezier(0.22, 1, 0.36, 1)',
                background:
                  'linear-gradient(90deg, #441c06 0%, #7d3e12 24%, #642f0c 72%, #3a1704 100%)',
                boxShadow: isOpen
                  ? 'none'
                  : 'inset -10px 0 26px rgba(18,5,2,0.7), inset 0 0 24px rgba(242,196,112,0.12)',
                pointerEvents: isOpen ? 'none' : 'auto',
              }}
            >
              <RoyalDoorLeafArt side="left" />
            </div>

            {/* RIGHT Royal Carved Wooden Door Leaf */}
            <div
              onClick={handleToggle}
              role="button"
              tabIndex={0}
              aria-label="Tap to open royal palace doors"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleToggle();
                }
              }}
              className="door-leaf-right absolute inset-y-0 right-0 w-1/2 cursor-pointer z-20"
              style={{
                transform: `rotateY(${doorAngle}deg)`,
                transition: 'transform 1.15s cubic-bezier(0.22, 1, 0.36, 1)',
                background:
                  'linear-gradient(270deg, #441c06 0%, #7d3e12 24%, #642f0c 72%, #3a1704 100%)',
                boxShadow: isOpen
                  ? 'none'
                  : 'inset 10px 0 26px rgba(18,5,2,0.7), inset 0 0 24px rgba(242,196,112,0.12)',
                pointerEvents: isOpen ? 'none' : 'auto',
              }}
            >
              <RoyalDoorLeafArt side="right" />
            </div>

            {/* Grand Central Royal Brass Latch Medallion (only visible while closed — invites tap!) */}
            {!isOpen && (
              <div className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none">
                <button
                  type="button"
                  onClick={handleToggle}
                  className="pointer-events-auto group flex flex-col items-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f4d48c] rounded-full"
                  aria-label="Open the royal wedding story doors"
                >
                  <div
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center animate-seal-glow transition-transform duration-300 group-hover:scale-105"
                    style={{
                      background:
                        'radial-gradient(circle at 32% 28%, #fce6a8 0%, #dfa84c 42%, #9e6216 82%, #5e3508 100%)',
                      border: '3px solid #f7dc96',
                      boxShadow:
                        '0 0 0 4px rgba(92,38,10,0.85), 0 0 0 6px rgba(235,192,102,0.6), 0 18px 40px rgba(0,0,0,0.65)',
                    }}
                  >
                    <div className="w-[82%] h-[82%] rounded-full border border-[#6e4109]/55 flex flex-col items-center justify-center">
                      <span className="font-serif italic text-2xl sm:text-3xl font-semibold text-[#472505] leading-none">
                        {groomInitial}&amp;{brideInitial}
                      </span>
                    </div>
                  </div>

                  <span className="mt-4 px-4 py-1.5 rounded-full bg-[#2e0f0b]/85 border border-[#e6be6f]/65 text-[11px] font-sans uppercase tracking-[0.26em] text-[#f5dc9d] shadow-lg backdrop-blur-xs group-hover:bg-[#491912] transition-colors">
                    Tap to open
                  </span>
                </button>
              </div>
            )}
          </div>

          {/* Right Ornate Carved Golden Pillar */}
          <div
            className="w-6 sm:w-10 shrink-0 rounded-br-md bg-gradient-to-l from-[#4b2307] via-[#cb8b2f] to-[#5e2f0a] border-l border-[#f4d48c]/45 relative overflow-hidden"
            aria-hidden="true"
          >
            <div className="absolute inset-y-4 inset-x-1.5 flex flex-col justify-between items-center opacity-70">
              {Array.from({ length: 7 }).map((_, i) => (
                <div
                  key={i}
                  className="w-full h-12 border border-[#f5d896]/60 rounded-t-full bg-[#411d05]/45 flex items-center justify-center"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#f5d896]/70" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Carved golden threshold plinth */}
        <div
          className="w-[106%] -ml-[3%] h-5 rounded-b-md bg-gradient-to-b from-[#b97d28] via-[#7c4610] to-[#3f1c05] shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
          aria-hidden="true"
        />

        <p className="text-center font-sans text-[11px] tracking-[0.24em] uppercase text-[#f0d8a8]/85 mt-6">
          {isOpen ? 'Click “Close doors” anytime to close the royal gate' : 'Touch the royal doors to unveil our story'}
        </p>
      </div>
    </section>
  );
}

function RoyalDoorLeafArt({ side }: { side: 'left' | 'right' }) {
  return (
    <div className="absolute inset-2 sm:inset-3 border-[1.5px] border-[#e8ba62]/65 flex flex-col justify-between p-2 sm:p-3 pointer-events-none select-none bg-gradient-to-b from-white/[0.04] via-transparent to-black/25">
      {/* Decorative brass corner nails */}
      <span className="absolute top-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-[#f4d48c]" />
      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#f4d48c]" />
      <span className="absolute bottom-1.5 left-1.5 w-1.5 h-1.5 rounded-full bg-[#f4d48c]" />
      <span className="absolute bottom-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[#f4d48c]" />

      {/* Ornate Mughal inner arch lotus inlay panel */}
      <div className="relative h-[32%] border border-[#dfb059]/65 rounded-t-full bg-[#3c1804]/60 flex items-center justify-center overflow-hidden shadow-inner">
        <div className="absolute inset-1.5 rounded-t-full border border-[#f2cf84]/35" />
        <svg viewBox="0 0 90 90" className="w-14 h-14 sm:w-20 sm:h-20" fill="none">
          <circle cx="45" cy="48" r="28" stroke="#ebc370" strokeWidth="1.2" opacity="0.85" />
          <circle cx="45" cy="48" r="17" stroke="#f5d896" strokeWidth="1.1" />
          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d="M45 20 Q50 34 45 48 Q40 34 45 20"
              stroke="#ecc26d"
              strokeWidth="1"
              fill={i % 3 === 0 ? 'rgba(176,44,48,0.45)' : i % 3 === 1 ? 'rgba(54,110,72,0.42)' : 'rgba(235,195,112,0.2)'}
              transform={`rotate(${i * 30} 45 48)`}
            />
          ))}
          <circle cx="45" cy="48" r="5" fill="#f4d48c" stroke="#6e3e0b" strokeWidth="1" />
        </svg>
      </div>

      {/* Center carved lattice & brass pull ring */}
      <div className="relative h-[22%] border border-[#dfb059]/55 bg-[#4d2007]/50 flex items-center justify-center">
        <div className="absolute inset-1 border border-[#f0cd80]/25" />
        <div
          className={`flex flex-col items-center ${
            side === 'left' ? 'ml-auto mr-3 sm:mr-5' : 'mr-auto ml-3 sm:ml-5'
          }`}
        >
          <span className="w-3 h-3 rounded-full bg-gradient-to-br from-[#fae3a2] to-[#8a5210] border border-[#f7dc96]" />
          <span className="w-5 h-5 sm:w-6 sm:h-6 -mt-1 rounded-full border-[3px] border-[#f2cf84] shadow-[0_4px_12px_rgba(0,0,0,0.6)]" />
        </div>
      </div>

      {/* Lower royal facing peacock carving */}
      <div className="relative h-[38%] border border-[#dfb059]/65 bg-[#3b1604]/65 flex items-center justify-center overflow-hidden shadow-inner">
        <div className="absolute inset-1.5 border border-[#e8ba62]/30" />
        <svg
          viewBox="0 0 110 110"
          className={`w-20 h-20 sm:w-24 sm:h-24 ${side === 'right' ? 'scale-x-[-1]' : ''}`}
          fill="none"
        >
          <path
            d="M34 78 C29 58, 38 34, 60 28 C72 25, 76 32, 72 42 C68 50, 56 56, 56 66 C56 76, 70 80, 84 78"
            stroke="#f0c975"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="64" cy="34" r="2.5" fill="#f9e2a4" />
          <path d="M60 26 L56 16 M64 25 L63 14 M68 27 L71 17" stroke="#f0c975" strokeWidth="1.4" strokeLinecap="round" />
          {/* Jewel-toned emerald & gold tail feathers */}
          <path
            d="M36 78 Q52 60 76 86 M26 82 Q44 68 64 92 M18 86 Q36 74 52 96"
            stroke="#4e8c62"
            strokeWidth="2"
            opacity="0.85"
          />
          <circle cx="48" cy="84" r="3.4" fill="#2c6b45" stroke="#f0c975" strokeWidth="1.2" />
          <circle cx="66" cy="86" r="3.4" fill="#2c6b45" stroke="#f0c975" strokeWidth="1.2" />
          <circle cx="34" cy="88" r="2.8" fill="#a82d31" stroke="#f0c975" strokeWidth="1" />
        </svg>
      </div>
    </div>
  );
}
