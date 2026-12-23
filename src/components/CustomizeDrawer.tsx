import React, { useState } from 'react';
import { X, RotateCcw, Check } from 'lucide-react';
import type { WeddingData } from '../types/wedding';

interface CustomizeDrawerProps {
  open: boolean;
  onClose: () => void;
  data: WeddingData;
  onChange: (next: WeddingData) => void;
  onReset: () => void;
}

export function CustomizeDrawer({
  open,
  onClose,
  data,
  onChange,
  onReset,
}: CustomizeDrawerProps) {
  const [savedNotice, setSavedNotice] = useState(false);

  if (!open) return null;

  const updateField = <K extends keyof WeddingData>(key: K, value: WeddingData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const handleSaveClose = () => {
    setSavedNotice(true);
    window.setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 550);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close personalization drawer"
        onClick={onClose}
        className="absolute inset-0 bg-[#1d0a08]/65 backdrop-blur-xs cursor-pointer"
      />

      <aside className="relative z-10 w-full max-w-md h-full bg-[#f8efe3] text-[#3c1c16] shadow-2xl flex flex-col border-l border-[#c9923d]/35">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#c9923d]/25 flex items-center justify-between bg-[#f1dec7]">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#471c15]">
              Invitation Details
            </h2>
            <p className="text-xs text-[#6f4a40] mt-0.5">
              Changes update the live invitation immediately
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-9 h-9 rounded-full border border-[#c9923d]/40 flex items-center justify-center hover:bg-[#e5cbb0] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[#5f3a30] block mb-1">
                Groom&apos;s Name
              </span>
              <input
                type="text"
                value={data.groomFirst}
                onChange={(e) => updateField('groomFirst', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5f3a30] block mb-1">
                Bride&apos;s Name
              </span>
              <input
                type="text"
                value={data.brideFirst}
                onChange={(e) => updateField('brideFirst', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#5f3a30] block mb-1">
              Wedding Display Date
            </span>
            <input
              type="text"
              value={data.weddingDisplayDate}
              onChange={(e) => updateField('weddingDisplayDate', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[#5f3a30] block mb-1">
                Countdown Target Date
              </span>
              <input
                type="datetime-local"
                value={data.weddingDateIso.slice(0, 16)}
                onChange={(e) => {
                  if (e.target.value) updateField('weddingDateIso', `${e.target.value}:00`);
                }}
                className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5f3a30] block mb-1">
                Wedding Time
              </span>
              <input
                type="text"
                value={data.weddingDisplayTime}
                onChange={(e) => updateField('weddingDisplayTime', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3">
            <label className="block">
              <span className="text-xs font-medium text-[#5f3a30] block mb-1">
                Main Venue
              </span>
              <input
                type="text"
                value={data.mainVenue}
                onChange={(e) => updateField('mainVenue', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5f3a30] block mb-1">
                Landmark &amp; Address
              </span>
              <input
                type="text"
                value={data.mainCity}
                onChange={(e) => updateField('mainCity', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
              />
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[#5f3a30] block mb-1">
              Wedding Hashtag (without #)
            </span>
            <input
              type="text"
              value={data.hashtag}
              onChange={(e) => updateField('hashtag', e.target.value.replace(/^#/, ''))}
              className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
            />
          </label>

          <div className="pt-2 border-t border-[#c9923d]/20 space-y-3">
            <p className="text-xs font-semibold text-[#571e1a]">Host &amp; Parents</p>
            <label className="block">
              <span className="text-xs font-medium text-[#5f3a30] block mb-1">
                Host Name
              </span>
              <input
                type="text"
                value={data.hostName}
                onChange={(e) => updateField('hostName', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5f3a30] block mb-1">
                Host&apos;s Invitation Message
              </span>
              <textarea
                rows={3}
                value={data.hostMessage}
                onChange={(e) => updateField('hostMessage', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5f3a30] block mb-1">
                Groom&apos;s Parents
              </span>
              <input
                type="text"
                value={data.groomParents}
                onChange={(e) => updateField('groomParents', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5f3a30] block mb-1">
                Bride&apos;s Parents
              </span>
              <input
                type="text"
                value={data.brideParents}
                onChange={(e) => updateField('brideParents', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[#5f3a30] block mb-1">
                Family Label
              </span>
              <input
                type="text"
                value={data.familyLabel}
                onChange={(e) => updateField('familyLabel', e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
              />
            </label>
          </div>

          <div className="pt-2 border-t border-[#c9923d]/20 space-y-3">
            <p className="text-xs font-semibold text-[#571e1a]">Our Story</p>
            <textarea
              rows={3}
              value={data.storyParagraph1}
              onChange={(e) => updateField('storyParagraph1', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
            />
            <textarea
              rows={3}
              value={data.storyParagraph2}
              onChange={(e) => updateField('storyParagraph2', e.target.value)}
              className="w-full px-3 py-2 text-sm bg-white/85 border border-[#c9923d]/40 rounded-md focus:outline-none focus:ring-2 focus:ring-[#b84a39]/40"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#f1dec7] border-t border-[#c9923d]/25 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6f4a40] hover:text-[#3c1c16] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Defaults
          </button>
          <button
            type="button"
            onClick={handleSaveClose}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-[#b84a39] text-[#fff8ee] text-xs font-semibold tracking-wider uppercase hover:bg-[#9c3b2c] transition-colors cursor-pointer"
          >
            {savedNotice ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Saved
              </>
            ) : (
              <span>Done</span>
            )}
          </button>
        </div>
      </aside>
    </div>
  );
}
