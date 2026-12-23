import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  Copy,
  Check,
  Mail,
  MessageCircle,
  MessageSquare,
  QrCode,
  Share2,
  RotateCcw,
} from 'lucide-react';
import { DEFAULT_WEDDING_DATA, WEDDING_IMAGES } from './data/defaultWedding';
import type { GalleryItem, WeddingData } from './types/wedding';
import { weddingAudio } from './utils/audio';
import {
  FloatingGoldPetals,
  GaneshaEmblem,
  GoldWaxSeal,
  HangingGarlands,
  MughalOgeeArchBridge,
  RoyalFloralSideBorder,
  SunburstMandala,
} from './components/RoyalOrnaments';
import { ScrollSplash } from './components/ScrollSplash';
import { TopBar } from './components/TopBar';
import { CountdownSection } from './components/CountdownSection';
import { TempleDoorsReveal } from './components/TempleDoorsReveal';
import { EventsShowcase } from './components/EventsShowcase';
import { GalleryCarousel } from './components/GalleryCarousel';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { ShareQrModal } from './components/ShareQrModal';

const STORAGE_KEY_DATA = 'rohit-neha-wedding-data-v2';

export default function App() {
  const [unrolled, setUnrolled] = useState(false);
  const [data, setData] = useState<WeddingData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_DATA);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<WeddingData>;
        return {
          ...DEFAULT_WEDDING_DATA,
          ...parsed,
          events: DEFAULT_WEDDING_DATA.events,
          gallery:
            parsed.gallery && parsed.gallery.length > 0
              ? parsed.gallery
              : DEFAULT_WEDDING_DATA.gallery,
        };
      }
    } catch {
      // ignore storage issues
    }
    return DEFAULT_WEDDING_DATA;
  });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [copiedHashtag, setCopiedHashtag] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Persist customizations
  useEffect(() => {
    try {
      // Omit oversized base64 user photos from crashing quota if huge
      const safeGallery = data.gallery.filter((g) => !g.isUserUploaded || g.imageUrl.length < 350000);
      localStorage.setItem(
        STORAGE_KEY_DATA,
        JSON.stringify({ ...data, gallery: safeGallery })
      );
    } catch {
      // ignore quota errors
    }
  }, [data]);

  // Sync browser title dynamically when couple names change
  useEffect(() => {
    document.title = `${data.groomFirst} & ${data.brideFirst} — Wedding Invitation`;
  }, [data.groomFirst, data.brideFirst]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => weddingAudio.stop();
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleUnrollComplete = () => {
    setUnrolled(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleToggleMusic = () => {
    const playing = weddingAudio.toggle();
    setIsMusicPlaying(playing);
  };

  const handleOpenCustomize = () => {
    setDrawerOpen(true);
  };

  const handleAddGalleryPhoto = (item: GalleryItem) => {
    setData((prev) => ({
      ...prev,
      gallery: [...prev.gallery, item],
    }));
    showToast('Photo added to gallery');
  };

  const handleResetDefaults = () => {
    setData(DEFAULT_WEDDING_DATA);
    try {
      localStorage.removeItem(STORAGE_KEY_DATA);
    } catch {
      // ignore
    }
    showToast('Invitation reset to defaults');
  };

  const coupleTitle = `${data.groomFirst} & ${data.brideFirst}`;
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareMessage = `You are warmly invited to celebrate the wedding of ${coupleTitle} on ${data.weddingDisplayDate} at ${data.mainVenue}, ${data.mainCity}.`;

  const handleCopyHashtag = async () => {
    try {
      await navigator.clipboard.writeText(`#${data.hashtag}`);
      setCopiedHashtag(true);
      showToast(`Copied #${data.hashtag}`);
      window.setTimeout(() => setCopiedHashtag(false), 2000);
    } catch {
      showToast(`#${data.hashtag}`);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      showToast('Invitation link copied');
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      showToast('Copy link unavailable in this browser');
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${coupleTitle} — Wedding Invitation`,
          text: shareMessage,
          url: shareUrl,
        });
      } catch {
        // user canceled share
      }
    } else {
      await handleCopyLink();
    }
  };

  const groomInitial = data.groomFirst.trim().charAt(0).toUpperCase() || 'R';
  const brideInitial = data.brideFirst.trim().charAt(0).toUpperCase() || 'N';

  return (
    <div className="min-h-screen w-full bg-[#f3e2ce] text-[#3c1c16] relative selection:bg-[#d6a14c]/30">
      {/* Sealed Scroll Opening Splash */}
      {!unrolled && (
        <ScrollSplash
          invocation={data.invocationSanskrit}
          groomFirst={data.groomFirst}
          brideFirst={data.brideFirst}
          displayDate={data.weddingDisplayDate}
          onUnrollComplete={handleUnrollComplete}
        />
      )}

      {/* Persistent Minimal Top Chrome */}
      {unrolled && (
        <>
          <TopBar
            groomFirst={data.groomFirst}
            brideFirst={data.brideFirst}
            onOpenCustomize={handleOpenCustomize}
            isMusicPlaying={isMusicPlaying}
            onToggleMusic={handleToggleMusic}
          />
          {/* Continuous Aesthetic Floral & Antique-Gold Left & Right Side Borders Across All Pages */}
          <RoyalFloralSideBorder side="left" />
          <RoyalFloralSideBorder side="right" />
        </>
      )}

      <main className="relative overflow-x-clip">
        {/* 1. HEAVENLY SHRI RAM MANDIR (AYODHYA) & MOUNTAIN HERO SCENE */}
        <section className="relative w-full min-h-[108svh] sm:min-h-[120svh] lg:min-h-[132svh] flex flex-col justify-between overflow-hidden bg-[#edd4b8]">
          {/* Background heavenly Ayodhya Ram Mandir & misty mountain peaks painting with extended walking path */}
          <div className="absolute inset-0">
            <img
              src={WEDDING_IMAGES.heroPalace}
              alt={`Heavenly Shri Ram Mandir temple of Ayodhya with misty mountain peaks and ${coupleTitle} walking down the long royal marble pathway`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[56%_56%] sm:object-[50%_58%]"
            />
            {/* Ethereal celestial sunlight veil across the mountain heavens */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at 32% 20%, rgba(255, 248, 224, 0.48) 0%, rgba(248, 232, 206, 0.2) 38%, transparent 70%)',
              }}
              aria-hidden="true"
            />
            {/* Soft golden sky wash so couple typography glows legibly without hiding temple spires */}
            <div
              className="absolute inset-x-0 top-0 h-[44%] pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(248, 234, 212, 0.56) 0%, rgba(248, 234, 212, 0.18) 55%, transparent 100%)',
              }}
              aria-hidden="true"
            />
            {/* Delicate bottom edge fade blending the long marble walkway seamlessly into Page 2 */}
            <div
              className="absolute inset-x-0 bottom-0 h-20 sm:h-28 pointer-events-none"
              style={{
                background:
                  'linear-gradient(0deg, #f1dac4 0%, rgba(241, 218, 196, 0.65) 42%, transparent 100%)',
              }}
              aria-hidden="true"
            />
          </div>

          <HangingGarlands />
          <FloatingGoldPetals count={18} tone="light" />

          {/* Couple Headline Nestled in the Heavenly Mountain Sky (Selected Element) */}
          <div className="relative z-10 pt-24 sm:pt-28 md:pt-24 px-8 sm:px-10 text-center md:text-left max-w-4xl w-full mx-auto">
            <div
              className="inline-flex flex-col items-center md:items-center px-6 sm:px-9 py-5 sm:py-6 rounded-2xl backdrop-blur-[2px]"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 45%, rgba(255, 249, 236, 0.78) 0%, rgba(247, 232, 206, 0.46) 62%, transparent 100%)',
                boxShadow: '0 8px 42px rgba(255, 244, 216, 0.45)',
              }}
            >
              <p className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#7a4218] mb-2.5 font-medium">
                {data.weddingDisplayDate}
              </p>
              <h1 className="font-serif italic text-5xl sm:text-7xl md:text-[5.2rem] font-semibold text-[#9e3e22] leading-[0.94] drop-shadow-[0_2px_18px_rgba(255,248,232,0.95)]">
                {data.groomFirst}
              </h1>
              <div className="flex items-center justify-center gap-3 my-2 w-36 sm:w-44">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#c58a2d] to-[#c58a2d]" />
                <span className="font-serif italic text-xl sm:text-2xl text-[#8d5218] leading-none">
                  weds
                </span>
                <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#c58a2d] to-[#c58a2d]" />
              </div>
              <h1 className="font-serif italic text-5xl sm:text-7xl md:text-[5.2rem] font-semibold text-[#9e3e22] leading-[0.94] drop-shadow-[0_2px_18px_rgba(255,248,232,0.95)]">
                {data.brideFirst}
              </h1>
              <p className="font-serif italic text-sm sm:text-base text-[#6e3d1a] mt-2.5 tracking-wide">
                With divine blessings · Cholapur, Varanasi
              </p>
            </div>
          </div>

          {/* Simple Scroll Down Cue fading naturally into Page 2 */}
          <div className="relative z-10 w-full mt-auto pt-6 pb-16 sm:pb-20 flex flex-col items-center">
            <a
              href="#blessing"
              className="inline-flex flex-col items-center gap-0.5 text-[#5c2c1b] hover:text-[#a84224] transition-colors drop-shadow-[0_1px_8px_rgba(255,248,234,0.95)]"
            >
              <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.28em] font-medium">
                Scroll down
              </span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </a>
          </div>
        </section>

        {/* 2 & 3 CONNECTED ROYAL PAVILION: POINTED MUGHAL ARCH, GANESHA, COUPLE NAMES, PEACOCK BRIDGE & ELDERS */}
        <section
          id="blessing"
          className="relative overflow-x-clip"
          style={{
            background:
              'linear-gradient(180deg, #f1dac4 0%, #edd2b7 40%, #edd1b8 72%, #d5a18b 82%, #9a5242 90%, #6d2b22 96%, #521a16 100%)',
          }}
        >
          {/* Centered Tall Pointed Double-Gold Mughal Arch flowing seamlessly into ONE unified letter page */}
          <div className="relative max-w-[920px] mx-auto -mt-10 sm:-mt-14 z-20">
            <MughalOgeeArchBridge fill="#f5dfd4" />

            {/* Continuous Unified Letter Page Body aligned pixel-for-pixel with arch strokes (9.6%/11.8% .. 88.2%/90.4%) */}
            <div className="relative -mt-px">
              {/* Outer cream-parchment margin band (between 9.6% and 90.4%) */}
              <div
                className="relative ml-[9.6%] mr-[9.6%]"
                style={{
                  background:
                    'linear-gradient(180deg, #f6e6d6 0%, #f4e1cf 52%, rgba(244,225,207,0.45) 78%, transparent 100%)',
                }}
              >
                {/* Inner blush-ivory letter paper band matching SVG x=118..882 */}
                <div
                  className="relative ml-[2.723%] mr-[2.723%]"
                  style={{
                    background:
                      'linear-gradient(180deg, #f5dfd4 0%, #f3dad0 38%, #f1d6c5 66%, rgba(241,214,197,0.35) 84%, transparent 100%)',
                  }}
                >
                  {/* Upper Letter Content: Pulled gracefully right inside the belly of the pointed Mughal arch */}
                  <div className="px-4 sm:px-10 md:px-14 pb-6 sm:pb-10 text-center">
                    <div className="relative z-20 -mt-24 sm:-mt-32 md:-mt-36 pt-2">
                      <p className="font-devanagari text-lg sm:text-xl text-[#8f521a] tracking-wider mb-4 sm:mb-5">
                        {data.invocationSanskrit}
                      </p>

                      <div className="flex justify-center mb-4 sm:mb-5">
                        <GaneshaEmblem className="w-20 h-24 sm:w-24 sm:h-28 drop-shadow-[0_2px_10px_rgba(180,118,32,0.18)]" />
                      </div>

                      <div className="font-devanagari text-sm sm:text-base text-[#74391c] leading-relaxed mb-7 space-y-0.5">
                        <p>{data.shlokaLine1}</p>
                        <p>{data.shlokaLine2}</p>
                      </div>
                    </div>

                    {/* Decorative hairline divider */}
                    <div className="flex items-center justify-center gap-3 max-w-[200px] mx-auto mb-7">
                      <span className="h-px flex-1 bg-[#c58a2d]/55" />
                      <span className="w-1.5 h-1.5 rotate-45 bg-[#c58a2d]" aria-hidden="true" />
                      <span className="h-px flex-1 bg-[#c58a2d]/55" />
                    </div>

                    <p className="font-serif text-lg sm:text-xl font-semibold text-[#571e1a] mb-3">
                      {data.groomParents}
                    </p>

                    <p className="font-serif italic text-base sm:text-lg text-[#6a3f32] max-w-md mx-auto leading-relaxed mb-9">
                      With the blessings of the Almighty, request the pleasure of your
                      company at the wedding of their beloved children
                    </p>

                    {/* Couple Names framed directly above the twin chhatris & peacocks */}
                    <div className="space-y-3 sm:space-y-4">
                      <div>
                        <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl font-medium text-[#b55e34] leading-none tracking-tight">
                          {data.groomFirst}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#5d3930] mt-2">
                          S/o {data.groomParents}
                        </p>
                      </div>

                      <div className="flex items-center justify-center gap-3 py-1">
                        <span className="h-px w-10 bg-[#c58a2d]/45" aria-hidden="true" />
                        <p className="font-serif italic text-2xl sm:text-3xl text-[#9a6326] leading-none">
                          and
                        </p>
                        <span className="h-px w-10 bg-[#c58a2d]/45" aria-hidden="true" />
                      </div>

                      <div>
                        <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl font-medium text-[#b55e34] leading-none tracking-tight">
                          {data.brideFirst}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#5d3930] mt-2">
                          D/o {data.brideParents}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Seamless Connected Peacock Bridge Courtyard Illustration spanning inner letter border */}
                  <div className="relative -mt-4 sm:-mt-8 overflow-hidden">
                    <div
                      className="relative w-full overflow-hidden"
                      style={{
                        WebkitMaskImage:
                          'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, rgba(0,0,0,1) 28%, rgba(0,0,0,1) 86%, transparent 100%)',
                        maskImage:
                          'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, rgba(0,0,0,1) 28%, rgba(0,0,0,1) 86%, transparent 100%)',
                      }}
                    >
                      <img
                        src={WEDDING_IMAGES.peacockBridge}
                        alt="Royal peacocks facing each other on a carved sandstone palace bridge flanked by domed chhatris"
                        referrerPolicy="no-referrer"
                        className="w-full h-auto block object-cover scale-[1.28] origin-center my-[-5%] sm:my-[-4%]"
                      />
                    </div>

                    {/* Subtle blush sky veil fusing top edge invisibly behind couple text */}
                    <div
                      className="absolute inset-x-0 top-0 h-16 sm:h-24 pointer-events-none"
                      style={{
                        background:
                          'linear-gradient(to bottom, #f1d6c5 0%, rgba(241, 214, 197, 0.55) 45%, transparent 100%)',
                      }}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Host & Invitation Message inside the SAME connected letter page, fading gracefully into maroon */}
                  <div className="relative z-10 max-w-xl mx-auto px-4 sm:px-10 pt-10 pb-24 sm:pt-14 sm:pb-32 text-center">
                    <SunburstMandala className="w-7 h-7 text-[#c9923d] mx-auto mb-3" />
                    <p className="font-sans text-[11px] uppercase tracking-[0.26em] text-[#7a4218] mb-2">
                      Warmly hosted by
                    </p>
                    <h2 className="font-serif italic text-3xl sm:text-4xl text-[#4a1813] mb-6 text-balance">
                      {data.hostName}
                    </h2>

                    <div className="w-14 h-px bg-[#a36c28]/45 mx-auto mb-6" aria-hidden="true" />

                    <p className="font-serif italic text-lg sm:text-xl text-[#3b1913] max-w-md mx-auto leading-relaxed">
                      &ldquo;{data.hostMessage}&rdquo;
                    </p>

                    <p className="font-sans text-xs text-[#5c3227] mt-6 tracking-wide">
                      {data.mainVenue}, {data.mainCity}
                    </p>
                  </div>
                </div>
              </div>

              {/* Exact sub-pixel centerline double-gold vertical rails matching MughalOgeeArchBridge SVG (x=96, 118, 882, 904) */}
              <div
                className="pointer-events-none select-none absolute inset-y-0 left-[9.6%] -translate-x-1/2 w-[3px] z-30"
                style={{
                  background:
                    'linear-gradient(180deg, #c88f39 0%, #c88f39 74%, rgba(200,143,57,0.45) 89%, transparent 100%)',
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none select-none absolute inset-y-0 left-[11.8%] -translate-x-1/2 w-[1.75px] z-30"
                style={{
                  background:
                    'linear-gradient(180deg, #c58a2d 0%, #c58a2d 72%, rgba(197,138,45,0.4) 88%, transparent 100%)',
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none select-none absolute inset-y-0 left-[88.2%] -translate-x-1/2 w-[1.75px] z-30"
                style={{
                  background:
                    'linear-gradient(180deg, #c58a2d 0%, #c58a2d 72%, rgba(197,138,45,0.4) 88%, transparent 100%)',
                }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none select-none absolute inset-y-0 left-[90.4%] -translate-x-1/2 w-[3px] z-30"
                style={{
                  background:
                    'linear-gradient(180deg, #c88f39 0%, #c88f39 74%, rgba(200,143,57,0.45) 89%, transparent 100%)',
                }}
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* 5. DEEP MAROON COUNTDOWN & GOOD TO KNOW */}
        <CountdownSection
          targetDateIso={data.weddingDateIso}
          displayDate={data.weddingDisplayDate}
          displayTime={data.weddingDisplayTime}
          venue={data.mainVenue}
          city={data.mainCity}
          mapUrl={data.mainMapUrl}
          dressCodeSummary={data.dressCodeSummary}
        />

        {/* 6. CARVED WOODEN TEMPLE DOORS REVEAL — "OUR STORY" */}
        <TempleDoorsReveal
          groomFirst={data.groomFirst}
          brideFirst={data.brideFirst}
          storyParagraph1={data.storyParagraph1}
          storyParagraph2={data.storyParagraph2}
        />

        {/* 7. WEDDING CELEBRATIONS — 4 ROYAL EVENT CARDS */}
        <EventsShowcase events={data.events} coupleTitle={coupleTitle} />

        {/* 8. OUR GALLERY — FLOATING POLAROID CAROUSEL */}
        <GalleryCarousel
          items={data.gallery}
          onAddPhoto={handleAddGalleryPhoto}
        />

        {/* 9. GOLD WAX SEAL & WEDDING HASHTAG */}
        <section className="relative parchment-texture py-20 sm:py-24 px-6 text-center overflow-hidden">
          <FloatingGoldPetals count={10} tone="gold" />
          <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
            <GoldWaxSeal
              groomInitial={groomInitial}
              brideInitial={brideInitial}
              size="lg"
              className="mb-8"
            />
            <p className="font-sans text-[11px] uppercase tracking-[0.26em] text-[#8c5c19] mb-2">
              Our Wedding Hashtag
            </p>
            <h2 className="font-serif italic text-4xl sm:text-5xl md:text-6xl font-medium text-gold-foil-dark tracking-tight mb-3 break-words">
              #{data.hashtag}
            </h2>
            <p className="text-sm text-[#6f4a40] mb-7 max-w-xs">
              Tag every photo you take with us, so we see them all.
            </p>
            <button
              type="button"
              onClick={handleCopyHashtag}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#c9923d]/60 bg-[#f9efe2] text-[#571e1a] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#edd6ba] transition-colors cursor-pointer shadow-sm"
            >
              {copiedHashtag ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#2d6a44]" />
                  <span>Copied Hashtag</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#a06821]" />
                  <span>Copy Hashtag</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* 11. THANK YOU, SHARE ROW & TWIN ELEPHANTS LOTUS POND FINALE */}
        <footer className="relative parchment-texture pt-10 text-center overflow-hidden">
          <div className="max-w-xl mx-auto px-6 pb-8">
            <p className="font-serif italic text-lg text-[#9c5a2c]">
              with love and gratitude
            </p>
            <h2 className="font-serif text-5xl sm:text-6xl font-medium text-[#571e1a] mt-1 mb-3">
              Thank you
            </h2>
            <p className="text-sm text-[#6f4a40] mb-6">
              We can&apos;t wait to celebrate this day with you.
            </p>

            <div className="mb-10">
              <p className="font-serif italic text-4xl sm:text-5xl text-[#b3542d] leading-tight">
                {data.groomFirst}{' '}
                <span className="text-2xl text-[#b67a26] align-middle">&amp;</span>{' '}
                {data.brideFirst}
              </p>
            </div>

            <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-[#8c5c19] mb-4">
              Share this invitation
            </p>

            {/* Share Buttons Row */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-md mx-auto">
              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#fdf6ec] border border-[#c9923d]/45 text-xs font-medium text-[#4a231c] hover:bg-[#ebd5ba] transition-colors cursor-pointer"
              >
                {copiedLink ? (
                  <Check className="w-3.5 h-3.5 text-[#2d6a44]" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-[#a06821]" />
                )}
                Copy link
              </button>

              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${shareMessage} ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#fdf6ec] border border-[#c9923d]/45 text-xs font-medium text-[#4a231c] hover:bg-[#ebd5ba] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#2b6f47]" />
                WhatsApp
              </a>

              <a
                href={`mailto:?subject=${encodeURIComponent(`${coupleTitle} — Wedding Invitation`)}&body=${encodeURIComponent(`${shareMessage}\n\n${shareUrl}`)}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#fdf6ec] border border-[#c9923d]/45 text-xs font-medium text-[#4a231c] hover:bg-[#ebd5ba] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#9c5a2c]" />
                Email
              </a>

              <a
                href={`sms:?body=${encodeURIComponent(`${shareMessage} ${shareUrl}`)}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#fdf6ec] border border-[#c9923d]/45 text-xs font-medium text-[#4a231c] hover:bg-[#ebd5ba] transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#9c5a2c]" />
                SMS
              </a>

              <button
                type="button"
                onClick={handleNativeShare}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#fdf6ec] border border-[#c9923d]/45 text-xs font-medium text-[#4a231c] hover:bg-[#ebd5ba] transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-[#9c5a2c]" />
                Share
              </button>

              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#571e1a] text-xs font-medium text-[#f9efe2] hover:bg-[#411512] transition-colors cursor-pointer"
              >
                <QrCode className="w-3.5 h-3.5 text-[#ebc87e]" />
                QR Code
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setUnrolled(false);
                window.scrollTo({ top: 0, behavior: 'auto' });
              }}
              className="mt-8 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-[#7c5345] hover:text-[#571e1a] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              Replay Opening Scroll
            </button>
          </div>

          {/* Twin Royal Elephants in Lotus Pond Finale Artwork */}
          <div className="relative max-w-6xl mx-auto mt-2">
            <img
              src={WEDDING_IMAGES.finaleElephants}
              alt="Twin decorated royal Indian elephants raising their trunks together with a pink lotus blossom in a mirror pond"
              referrerPolicy="no-referrer"
              className="w-full h-auto block object-cover"
            />
            <div
              className="absolute inset-x-0 top-0 h-20 pointer-events-none"
              style={{
                background: 'linear-gradient(to bottom, #f3e2ce 0%, transparent 100%)',
              }}
              aria-hidden="true"
            />
          </div>

          <div className="py-6 pb-8 bg-gradient-to-b from-transparent to-[#ebd3b6] text-center">
            <p className="font-serif italic text-sm text-[#6b4135]">
              With love from {data.familyLabel} · {data.mainCity}
            </p>
          </div>
        </footer>
      </main>

      {/* Live Personalize Drawer */}
      <CustomizeDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        data={data}
        onChange={setData}
        onReset={handleResetDefaults}
      />

      {/* Scannable QR Code Share Modal */}
      <ShareQrModal
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        url={shareUrl}
        coupleTitle={coupleTitle}
      />

      {/* Subtle Floating Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-[#311310]/92 backdrop-blur-md text-[#f8ead6] text-xs font-medium tracking-wide shadow-xl border border-[#d6a14c]/35"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
