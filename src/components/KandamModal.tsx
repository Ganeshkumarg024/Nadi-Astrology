"use client";

import { localizedText } from "@/utils/localization";

import React from "react";
import { X, Sparkles, CheckCircle2, MessageCircle } from "lucide-react";
import { KandamInfo } from "../types";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

interface KandamModalProps {
  kandam: KandamInfo | null;
  onClose: () => void;
}

export default function KandamModal({ kandam, onClose }: KandamModalProps) {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  if (!kandam) return null;

  const whatsappMessage = encodeURIComponent(
    `Vanakkam Guruji, I am interested in consulting ${kandam.titleEn} (${kandam.titleTa}) at Sri Agathiya Maha Siva Nadi Jothida Nilayam.`
  );

  return (
    <div data-modal-open="true" role="dialog" aria-modal="true" aria-label={localizedText(language, kandam.titleEn, kandam.titleTa)} className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian-900/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-2xl bg-gradient-to-b from-crimson-dark via-obsidian to-obsidian rounded-3xl border-2 border-gold24k shadow-2xl overflow-hidden max-h-[90vh] flex flex-col text-ivory"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-obsidian-900/90 p-6 border-b border-gold24k/40 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-gold24k hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-3 py-1 rounded-full bg-saffron text-white text-xs font-black uppercase tracking-wider shadow-sm">
              {localizedText(language, `Chapter ${kandam.number}`, `காண்டம் ${kandam.number}`)}
            </span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-black text-ivory">
            {localizedText(language, kandam.titleEn, kandam.titleTa)}
          </h3>
          <p className="text-xs sm:text-sm text-gold24k-light mt-1 font-serif">
            {localizedText(language, kandam.subEn, kandam.subTa)}
          </p>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-grow">
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-saffron mb-2">
              {localizedText(language, "Chapter Overview & Scope", "காண்டத்தின் முழு விபரம்")}
            </h4>
            <p className="text-ivory/80 leading-relaxed text-sm sm:text-base font-sans">
              {localizedText(language, kandam.descEn, kandam.descTa)}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-saffron mb-3">
              {localizedText(language, "Key Aspects Revealed in This Leaf", "இந்த சுவடியில் அறியப்படும் முக்கிய பலன்கள்")}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(localizedText(language, kandam.highlightsEn, kandam.highlightsTa)).map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 bg-white/5 p-3 rounded-2xl border border-gold24k/30">
                  <CheckCircle2 className="w-4 h-4 text-gold24k shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-medium text-ivory">{h}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-crimson/40 border border-gold24k/40 text-xs sm:text-sm text-ivory/80 leading-relaxed font-sans">
            <strong className="text-gold24k font-bold">
              {localizedText(language, "Direct Reading Guarantee: ", "நேரடி வாசிப்பு உத்தரவாதம்: ")}
            </strong>
            {localizedText(language, "All chapters are deciphered directly by Chief Astrologers Sri Ganesh Raja and Senior Master Astrologer from Sage Agathiyar's preserved palm leaves.", "அனைத்து காண்டங்களும் தலைமை ஜோதிடர்கள் ஸ்ரீ கணேஷ் ராஜா மற்றும் முதுநிலை ஜோதிடர் ஆகியோரால் மட்டுமே நேரடியாக வாசித்து அருளப்படுகிறது.")}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-obsidian-900 border-t border-gold24k/30 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-gold24k/50 text-gold24k font-bold text-xs uppercase hover:bg-white/5 transition-colors"
          >
            {localizedText(language, "Close", "மூடுக")}
          </button>

          <a
            href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${whatsappMessage}`}
            target="_blank"
            rel="noopener noreferrer"
            className="saffron-gold-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-obsidian font-extrabold text-xs uppercase tracking-wider shadow-md transition-transform transform hover:-translate-y-0.5"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>{localizedText(language, "Consult on WhatsApp", "வாட்ஸ்அப்பில் தொடர்புகொள்ள")}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
