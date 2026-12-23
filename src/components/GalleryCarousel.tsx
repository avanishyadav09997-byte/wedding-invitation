import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Upload, X, Maximize2 } from 'lucide-react';
import type { GalleryItem } from '../types/wedding';

interface GalleryCarouselProps {
  items: GalleryItem[];
  onAddPhoto: (item: GalleryItem) => void;
}

export function GalleryCarousel({ items, onAddPhoto }: GalleryCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const count = items.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const current = items[safeIndex];
  const prevItem = items[(safeIndex - 1 + count) % count];
  const nextItem = items[(safeIndex + 1) % count];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % count);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[-_]+/g, ' ');
        const newItem: GalleryItem = {
          id: `user-${Date.now()}`,
          imageUrl: reader.result,
          caption: cleanTitle || 'Our memory',
          isUserUploaded: true,
        };
        onAddPhoto(newItem);
        setActiveIndex(items.length);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  if (!current) return null;

  return (
    <section
      id="gallery"
      className="relative parchment-texture py-20 sm:py-28 px-4 sm:px-6 overflow-x-clip"
    >
      <div className="max-w-4xl mx-auto text-center">
        {/* Floating tilted polaroid cluster around the title (echoing reference video) */}
        <div className="relative h-24 sm:h-28 max-w-md mx-auto mb-2 pointer-events-none select-none" aria-hidden="true">
          {items.slice(0, 3).map((thumb, idx) => {
            const poses = [
              'left-4 sm:left-8 top-4 -rotate-12',
              'left-1/2 -translate-x-1/2 top-0 rotate-3',
              'right-4 sm:right-8 top-5 rotate-12',
            ];
            return (
              <div
                key={`float-${thumb.id}`}
                className={`absolute ${poses[idx]} w-16 h-16 sm:w-20 sm:h-20 p-1 bg-[#fbf4ea] rounded-sm shadow-[0_10px_24px_rgba(61,19,16,0.18)] border border-[#c9923d]/25 transition-transform duration-500`}
              >
                <img
                  src={thumb.imageUrl}
                  alt=""
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-[2px]"
                  style={{ objectPosition: thumb.objectPosition ?? 'center' }}
                />
              </div>
            );
          })}
        </div>

        <p className="font-serif italic text-lg text-[#9c5a2c]">moments we keep</p>
        <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-[#571e1a] mt-1 mb-10 text-balance">
          Our Gallery
        </h2>

        {/* Interactive Peeking 3-Card Carousel */}
        <div className="relative flex items-center justify-center gap-4 sm:gap-7 py-2">
          {/* Previous peeking card */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous photo"
            className="hidden sm:block w-36 md:w-48 aspect-[4/5] shrink-0 rounded-xl overflow-hidden shadow-lg opacity-55 grayscale-[45%] hover:opacity-80 hover:grayscale-0 transition-all duration-300 -rotate-3 cursor-pointer border border-[#c9923d]/25"
          >
            <img
              src={prevItem.imageUrl}
              alt={prevItem.caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              style={{ objectPosition: prevItem.objectPosition ?? 'center' }}
            />
          </button>

          {/* Active Center Featured Polaroid Card */}
          <div className="relative w-full max-w-[340px] sm:max-w-[380px] group">
            <div className="p-3 bg-[#fdf7ee] rounded-2xl shadow-[0_22px_60px_rgba(61,19,16,0.22)] border border-[#c9923d]/35">
              <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-[#e8d1b5]">
                <img
                  src={current.imageUrl}
                  alt={current.caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  style={{ objectPosition: current.objectPosition ?? 'center' }}
                />
                <button
                  type="button"
                  onClick={() => setLightboxItem(current)}
                  aria-label="Open full-screen photo view"
                  className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#2b1411]/65 text-[#f9efe2] flex items-center justify-center backdrop-blur-xs opacity-90 hover:bg-[#2b1411]/85 transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="font-serif italic text-lg text-[#5a2c22] mt-3 mb-1">
                {current.caption}
              </p>
            </div>
          </div>

          {/* Next peeking card */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next photo"
            className="hidden sm:block w-36 md:w-48 aspect-[4/5] shrink-0 rounded-xl overflow-hidden shadow-lg opacity-55 grayscale-[45%] hover:opacity-80 hover:grayscale-0 transition-all duration-300 rotate-3 cursor-pointer border border-[#c9923d]/25"
          >
            <img
              src={nextItem.imageUrl}
              alt={nextItem.caption}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              style={{ objectPosition: nextItem.objectPosition ?? 'center' }}
            />
          </button>
        </div>

        {/* Navigation Controls & Counter */}
        <div className="mt-7 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous memory"
            className="w-10 h-10 rounded-full border border-[#c9923d]/50 text-[#571e1a] flex items-center justify-center hover:bg-[#ead4bb] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-sans text-xs tracking-[0.2em] text-[#6f4a40] tabular-nums min-w-[52px]">
            {safeIndex + 1} / {count}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next memory"
            className="w-10 h-10 rounded-full border border-[#c9923d]/50 text-[#571e1a] flex items-center justify-center hover:bg-[#ead4bb] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Upload Your Own Photo Affordance */}
        <div className="mt-7">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#5f3529] border border-[#c9923d]/45 rounded-full hover:bg-[#ebd6bd] transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5 text-[#a06821]" />
            Add your own photo to the gallery
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1c0907]/85 backdrop-blur-sm">
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxItem(null)}
            className="absolute inset-0 cursor-pointer"
          />
          <div className="relative z-10 max-w-3xl w-full bg-[#fdf6ec] p-3 sm:p-4 rounded-xl shadow-2xl border border-[#c9923d]/40">
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close enlarged photo"
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#571e1a] text-[#f9efe2] flex items-center justify-center shadow-lg hover:bg-[#3f1411] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={lightboxItem.imageUrl}
              alt={lightboxItem.caption}
              className="w-full max-h-[75vh] object-contain rounded-lg bg-[#e8d1b5]"
            />
            <p className="text-center font-serif italic text-xl text-[#4f2219] mt-3">
              {lightboxItem.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
