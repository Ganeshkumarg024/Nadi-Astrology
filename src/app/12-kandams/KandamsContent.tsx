"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Sparkles, ShieldCheck, CheckCircle2, MessageCircle, ChevronRight, X, Star } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { KANDAMS_DATA, CLIENT_DATA } from "../../data/translations";
import { KandamInfo } from "../../types";

export default function KandamsContent() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const [activeTab, setActiveTab] = useState<"all" | "core" | "special">("all");
  const [selectedKandam, setSelectedKandam] = useState<KandamInfo | null>(null);

  const filteredKandams = KANDAMS_DATA.filter((item) => {
    if (activeTab === "all") return true;
    if (activeTab === "core") return typeof item.id === "number" && item.id <= 12;
    if (activeTab === "special") return item.category === "special" || typeof item.id === "string";
    return true;
  });

  return (
    <div className="bg-warmIvory-100 min-h-screen">
      {/* 1. Page Header Banner */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-r from-[#1C0709] via-[#3E1418] to-[#1C0709] text-warmIvory-50 border-b-2 border-templeGold/50 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <Image
            src="/images/palm-leaf-study.jpeg"
            alt="Ancient Palm Leaf Grantham"
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/50 border border-templeGold text-templeGold-bright text-xs font-bold uppercase tracking-wider mb-4">
            <BookOpen className="w-4 h-4 fill-current" />
            <span>{isEn ? "Complete Grantha Chapters" : "முழுமையான காண்டங்கள் விபரம்"}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-warmIvory-50">
            {isEn ? (
              <>
                The 12 Sacred Kandams &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright to-sacredSaffron-light">
                  Special Shanthi Pariharams
                </span>
              </>
            ) : (
              <>
                12 புனித காண்டங்கள் &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright to-sacredSaffron-light">
                  சாந்தி பரிகார முறைகள்
                </span>
              </>
            )}
          </h1>
          <p className="mt-4 text-warmIvory-200 text-sm sm:text-base max-w-2xl mx-auto font-sans leading-relaxed">
            {isEn
              ? "Discover the exact chapters formulated by Sage Agathiyar covering every aspect of human existence from birth to Moksha, including past-life karmic cleansings."
              : "அகத்திய பெருமான் மனித வாழ்வின் பிறப்பு முதல் மோட்சம் வரை உள்ள அனைத்து நிலைகளையும், முற்பிறவி கர்ம வினைகளையும் 16 அத்தியாயங்களாக அருளியுள்ளார்."}
          </p>
        </div>
      </section>

      {/* 2. Filter Tabs Strip */}
      <div className="sticky top-[86px] z-30 bg-warmIvory-50/95 backdrop-blur-md border-b border-templeGold/30 py-3 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-2 sm:gap-4 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all uppercase tracking-wider whitespace-nowrap ${
              activeTab === "all"
                ? "bg-templeMaroon text-templeGold-bright shadow-md border border-templeGold"
                : "bg-warmIvory-100 text-teakCharcoal hover:bg-warmIvory-200 border border-templeGold/30"
            }`}
          >
            {isEn ? "All 16 Chapters" : "அனைத்து 16 காண்டங்கள்"}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("core")}
            className={`px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all uppercase tracking-wider whitespace-nowrap ${
              activeTab === "core"
                ? "bg-templeMaroon text-templeGold-bright shadow-md border border-templeGold"
                : "bg-warmIvory-100 text-teakCharcoal hover:bg-warmIvory-200 border border-templeGold/30"
            }`}
          >
            {isEn ? "Core 1–12 Kandams" : "முதல் 12 காண்டங்கள்"}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("special")}
            className={`px-4 sm:px-6 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all uppercase tracking-wider whitespace-nowrap ${
              activeTab === "special"
                ? "bg-templeMaroon text-templeGold-bright shadow-md border border-templeGold"
                : "bg-warmIvory-100 text-teakCharcoal hover:bg-warmIvory-200 border border-templeGold/30"
            }`}
          >
            {isEn ? "Special & Shanthi Remedies" : "சாந்தி & சிறப்பு காண்டங்கள்"}
          </button>
        </div>
      </div>

      {/* 3. Kandams Grid */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredKandams.map((kandam) => {
            const isSpecial = kandam.category === "special" || typeof kandam.id === "string";
            return (
              <div
                key={kandam.id}
                className={`warm-3d-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1 ${
                  isSpecial ? "border-2 border-sacredSaffron ring-1 ring-sacredSaffron/40" : ""
                }`}
              >
                <div>
                  {/* Number Badge & Category */}
                  <div className="flex items-center justify-between pb-3 border-b border-templeGold/30 mb-4">
                    <span
                      className={`text-xs font-black uppercase px-2.5 py-1 rounded-full ${
                        isSpecial
                          ? "bg-sacredSaffron text-white shadow-sm"
                          : "bg-templeMaroon text-templeGold-bright"
                      }`}
                    >
                      {isEn ? `Chapter ${kandam.number}` : `காண்டம் ${kandam.number}`}
                    </span>
                    {isSpecial && (
                      <span className="text-[11px] font-bold text-sacredSaffron-dark flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 fill-current" />
                        <span>{isEn ? "Vital Karma Remedy" : "முக்கிய பரிகாரம்"}</span>
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-templeMaroon group-hover:text-sacredSaffron transition-colors">
                    {isEn ? kandam.titleEn : kandam.titleTa}
                  </h3>
                  <p className="text-xs font-bold text-sacredSaffron-dark mt-1">
                    {isEn ? kandam.subEn : kandam.subTa}
                  </p>

                  {/* Summary */}
                  <p className="mt-3 text-teakCharcoal-muted text-xs sm:text-sm leading-relaxed font-sans line-clamp-3">
                    {isEn ? kandam.descEn : kandam.descTa}
                  </p>

                  {/* Key Highlights */}
                  <div className="mt-4 space-y-1.5 pt-3 border-t border-templeGold/20">
                    {(isEn ? kandam.highlightsEn : kandam.highlightsTa).slice(0, 3).map((hl, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-teakCharcoal">
                        <CheckCircle2 className="w-3.5 h-3.5 text-templeGold-dark shrink-0" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="mt-6 pt-4 border-t border-templeGold/30 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedKandam(kandam)}
                    className="text-xs font-bold text-templeMaroon hover:text-sacredSaffron flex items-center gap-1 transition-colors"
                  >
                    <span>{isEn ? "View Details" : "விபரம் காண்க"}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <a
                    href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                      `Vanakkam Sri Ganesh Raja Guruji. I would like to consult Chapter ${kandam.number}: ${kandam.titleEn}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="warm-gold-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs uppercase tracking-wider font-bold"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>{isEn ? "Inquire" : "கேட்க"}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Modal for Selected Kandam */}
      {selectedKandam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="relative max-w-2xl w-full rounded-3xl bg-warmIvory-50 border-2 border-templeGold shadow-2xl p-6 sm:p-8 overflow-y-auto max-h-[90vh]">
            <button
              type="button"
              onClick={() => setSelectedKandam(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-warmIvory-200 text-templeMaroon hover:bg-warmIvory-300"
              aria-label="Close details"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-black uppercase text-sacredSaffron-dark block mb-1">
              {isEn ? `Chapter ${selectedKandam.number}` : `காண்டம் ${selectedKandam.number}`}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-templeMaroon">
              {isEn ? selectedKandam.titleEn : selectedKandam.titleTa}
            </h3>
            <p className="text-sm font-bold text-templeGold-dark mt-1">
              {isEn ? selectedKandam.subEn : selectedKandam.subTa}
            </p>

            <div className="mt-5 p-4 rounded-xl bg-warmIvory-100 border border-templeGold/40 text-teakCharcoal-muted text-sm leading-relaxed font-sans">
              <p>{isEn ? selectedKandam.descEn : selectedKandam.descTa}</p>
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-black uppercase tracking-wider text-templeMaroon mb-2">
                {isEn ? "What You Will Learn:" : "நீங்கள் அறியும் பலன்கள்:"}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {(isEn ? selectedKandam.highlightsEn : selectedKandam.highlightsTa).map((hl, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-warmIvory-100 border border-templeGold/30 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-sacredSaffron shrink-0" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-templeGold/30 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-teakCharcoal-light font-medium">
                {isEn ? "Deciphered directly by Sri Ganesh Raja" : "ஸ்ரீ கணேஷ் ராஜாவின் நேரடி சுவடி வாசிப்பு"}
              </p>
              <a
                href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                  `Vanakkam Guruji. I want to consult Chapter ${selectedKandam.number}: ${selectedKandam.titleEn}. Please guide me on submitting my thumbprint.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="warm-gold-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider font-black shadow-md"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{isEn ? "Consult This Kandam on WhatsApp" : "இந்த காண்டம் பார்க்க வாட்ஸ்அப்"}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
