import React, { useState } from 'react';
import { Menu, PenLine, X, Volume2, VolumeX } from 'lucide-react';

interface TopBarProps {
  groomFirst: string;
  brideFirst: string;
  onOpenCustomize: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

const NAV_ITEMS = [
  { label: 'Blessing', href: '#blessing' },
  { label: 'Countdown', href: '#countdown' },
  { label: 'Our Story', href: '#our-story' },
  { label: 'Events', href: '#celebrations' },
  { label: 'Gallery', href: '#gallery' },
];

export function TopBar({
  groomFirst,
  brideFirst,
  onOpenCustomize,
  isMusicPlaying,
  onToggleMusic,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 h-16 px-9 sm:px-14 md:px-16 flex items-center justify-between pointer-events-none">
        {/* Left: Hamburger Menu */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open section navigation"
          className="pointer-events-auto w-10 h-10 rounded-full bg-[#241311]/75 backdrop-blur-md text-[#f6e8d5] border border-[#e3b973]/25 flex items-center justify-center shadow-lg hover:bg-[#361c18]/90 transition-colors cursor-pointer"
        >
          <Menu className="w-4 h-4" />
        </button>

        {/* Center: Personalize button */}
        <button
          type="button"
          onClick={onOpenCustomize}
          className="pointer-events-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1f1311]/85 backdrop-blur-md text-[#f7ead9] border border-[#e3b973]/30 text-xs font-medium tracking-wide shadow-lg hover:bg-[#301b18] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <PenLine className="w-3.5 h-3.5 text-[#e6bd70]" />
          <span>Edit Details</span>
        </button>

        {/* Right: Sound toggle (visitor controlled — never autoplays) */}
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={isMusicPlaying ? 'Mute ambient music' : 'Play ambient music'}
          title={isMusicPlaying ? 'Mute music' : 'Play soft Indian instrumental music'}
          className="pointer-events-auto w-10 h-10 rounded-full bg-[#241311]/75 backdrop-blur-md text-[#f6e8d5] border border-[#e3b973]/25 flex items-center justify-center shadow-lg hover:bg-[#361c18]/90 transition-colors cursor-pointer"
        >
          {isMusicPlaying ? (
            <Volume2 className="w-4 h-4 text-[#ebc87e]" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#f6e8d5]/80" />
          )}
        </button>
      </header>

      {/* Slide-out Navigation Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-[#1f0907]/65 backdrop-blur-xs cursor-pointer"
          />
          <nav className="relative z-10 w-[280px] max-w-[82vw] h-full maroon-velvet text-[#f6e7d3] p-6 flex flex-col justify-between shadow-2xl border-r border-[#d6a14c]/25">
            <div>
              <div className="flex items-center justify-between mb-10">
                <span className="font-serif italic text-2xl text-[#f2d49b]">
                  {groomFirst} &amp; {brideFirst}
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="w-9 h-9 rounded-full border border-[#d6a14c]/30 flex items-center justify-center text-[#f6e7d3] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-3 px-2 font-serif text-xl text-[#f3e1c9] hover:text-[#ebc87e] border-b border-[#d6a14c]/12 transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-[#d6a14c]/20">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCustomize();
                }}
                className="w-full py-2.5 px-4 rounded-md bg-[#c9923d] text-[#2c110d] text-xs font-semibold tracking-wider uppercase hover:bg-[#dba753] transition-colors cursor-pointer"
              >
                Edit Invitation Details
              </button>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
