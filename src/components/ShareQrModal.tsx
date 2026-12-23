import React, { useEffect, useState } from 'react';
import { X, Copy, Check, Download } from 'lucide-react';
import QRCode from 'qrcode';

interface ShareQrModalProps {
  open: boolean;
  onClose: () => void;
  url: string;
  coupleTitle: string;
}

export function ShareQrModal({ open, onClose, url, coupleTitle }: ShareQrModalProps) {
  const [dataUrl, setDataUrl] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    let active = true;
    QRCode.toDataURL(url, {
      width: 320,
      margin: 2,
      color: {
        dark: '#4d1a14',
        light: '#f9efe2',
      },
    })
      .then((res) => {
        if (active) setDataUrl(res);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [open, url]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDownload = () => {
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `${coupleTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-qr.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        onClick={onClose}
        aria-label="Close QR code modal"
        className="absolute inset-0 bg-[#1d0a08]/70 backdrop-blur-xs cursor-pointer"
      />
      <div className="relative z-10 w-full max-w-sm bg-[#f8efe3] text-[#3c1c16] rounded-xl p-6 shadow-2xl border border-[#c9923d]/45 text-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-full border border-[#c9923d]/35 flex items-center justify-center hover:bg-[#ead4bb] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="text-[11px] uppercase tracking-[0.2em] text-[#8c5c19] mb-1">
          Scan to Open
        </p>
        <h3 className="font-serif italic text-3xl text-[#4c1c16] mb-4">
          {coupleTitle}
        </h3>

        <div className="w-56 h-56 mx-auto mb-5 rounded-lg overflow-hidden border border-[#c9923d]/35 bg-[#f9efe2] flex items-center justify-center shadow-inner">
          {dataUrl ? (
            <img
              src={dataUrl}
              alt={`QR code for ${coupleTitle} wedding invitation`}
              className="w-full h-full object-contain"
            />
          ) : (
            <span className="text-xs text-[#6f4a40]">Generating QR code…</span>
          )}
        </div>

        <div className="flex gap-2 justify-center">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium bg-[#571e1a] text-[#f9efe2] rounded-md hover:bg-[#411512] transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Copied' : 'Copy Link'}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            disabled={!dataUrl}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium border border-[#c9923d]/60 text-[#4c1c16] rounded-md hover:bg-[#ebd5ba] disabled:opacity-50 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Save QR
          </button>
        </div>
      </div>
    </div>
  );
}
