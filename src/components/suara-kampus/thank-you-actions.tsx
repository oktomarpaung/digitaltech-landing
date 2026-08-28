"use client";

import { Check, Copy, MessageCircle, Share2 } from "lucide-react";
import { useState } from "react";

const campaignUrl = "https://digitaltechsolusi.com/suara-kampus";
const shareText =
  "Bagaimana seharusnya platform digital kampus dibangun? PT DigitalTech Solusi Nusantara sedang melakukan Suara Kampus Digital 2026 untuk mendengar pengalaman langsung dari civitas perguruan tinggi. Jika Anda bekerja atau belajar di perguruan tinggi, silakan ikut memberikan masukan.";

export function ThankYouActions() {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(campaignUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${shareText}\n\n${campaignUrl}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-sm font-bold text-white transition hover:bg-green-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-200"
      >
        <MessageCircle className="h-4 w-4" /> WhatsApp
      </a>
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(campaignUrl)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#0A66C2] px-4 text-sm font-bold text-white transition hover:bg-blue-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
      >
        <Share2 className="h-4 w-4" /> LinkedIn
      </a>
      <button
        type="button"
        onClick={() => void copyLink()}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-bold text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-100"
      >
        {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
        {copied ? "Link disalin" : "Salin Link"}
      </button>
    </div>
  );
}
