"use client";

import { localizedText } from "@/utils/localization";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ChevronRight, Layers, Heart, Briefcase, Award, MessageCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { KANDAMS_DATA, CLIENT_DATA } from "../data/translations";
import { KandamInfo } from "../types";
import KandamModal from "./KandamModal";

export default function KandamsExplorer() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const [filter, setFilter] = useState<"all" | "general" | "personal" | "career" | "special">("all");
  const [selectedKandam, setSelectedKandam] = useState<KandamInfo | null>(null);

  const filteredKandams = KANDAMS_DATA.filter((k) => {
    if (filter === "all") return true;
    return k.category === filter;
  });

  const categories = [
    { key: "all", labelEn: "All 16 Chapters", labelTa: "அனைத்து 16 காண்டங்கள்", icon: Layers },
    { key: "general", labelEn: "Life & Longevity", labelTa: "ஆயுள் & பொது", icon: Sparkles },
    { key: "personal", labelEn: "Family & Marriage", labelTa: "குடும்பம் & திருமணம்", icon: Heart },
    { key: "career", labelEn: "Career & Wealth", labelTa: "தொழில் & தனம்", icon: Briefcase },
    { key: "special", labelEn: "Past Karma & Remedies", labelTa: "சாந்தி & பரிகாரங்கள்", icon: Award },
  ];

  return (
    <section id="kandams" className="relative py-20 sm:py-28 bg-[#180509] text-white border-b-2 border-templeGold/50 overflow-hidden">
      {/* Background Banner: Cosmic Yagna, Full Moon & Meditating Siddhars */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <Image
          src="/images/cosmic-yagna-stars-banner.jpg"
          alt="Midnight Cosmic Yagna & Astrological Constellations Banner"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-30 scale-102"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#180509]/95 via-[#2A080F]/90 to-[#180509]/95" />
      </div>

      {/* Golden volumetric ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-templeGold/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 border border-templeGold text-templeGold-bright text-xs font-black uppercase tracking-widest mb-3 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-sacredSaffron fill-current" />
            <span>{localizedText(language, "The 12 Kandams & Special Chapters", "12 காண்டங்கள் & சாந்தி காண்டம்")}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white">
            {isEn ? (
              <>
                The 12 Sacred Kandams of{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright via-[#FFD770] to-sacredSaffron-light">
                  Agathiya Nadi
                </span>
              </>
            ) : (
              <>
                அகத்திய நாடியின்{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright via-[#FFD770] to-sacredSaffron-light">
                  12 புனித காண்டங்கள்
                </span>
              </>
            )}
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-templeGold to-sacredSaffron mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-warmIvory-100 text-xs sm:text-sm md:text-base font-sans max-w-2xl mx-auto">
            {localizedText(language, "Each Kandam holds specific revelations about your life events, past karmas, relationships, profession, and remedies inscribed by Sage Agathiyar.", "அகத்தியர் பெருமான் அருளிய 12 காண்டங்கள் மற்றும் முற்பிறவி பாவ விமோசனம் தரும் சாந்தி காண்டம் குறித்த முழு விபரம்.")}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = filter === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setFilter(cat.key as "all" | KandamInfo["category"])}
                type="button"
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-md ${
                  isActive
                    ? "bg-gradient-to-r from-templeGold-bright to-sacredSaffron text-templeMaroon-dark font-black shadow-warm-gold scale-105"
                    : "bg-black/50 text-warmIvory-100 hover:text-white hover:bg-black/80 border border-templeGold/40"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{localizedText(language, cat.labelEn, cat.labelTa)}</span>
              </button>
            );
          })}
        </div>

        {/* Highlight Banner for Shanthi Kandam */}
        <div className="mb-12 p-6 sm:p-7 rounded-2xl bg-gradient-to-r from-[#2A080E] via-[#3E0F16] to-[#2A080E] border-2 border-templeGold/80 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[11px] font-black uppercase tracking-widest text-sacredSaffron-light flex items-center justify-center md:justify-start gap-1.5">
              <Sparkles className="w-4 h-4 fill-current" />
              <span>{localizedText(language, "The Most Vital Karmic Chapter", "மிக முக்கியமான பரிகார காண்டம்")}</span>
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-black text-white">
              {localizedText(language, "Chapter 13: Shanthi Kandam (Past Karma & Remedies)", "13-ஆம் காண்டம்: சாந்தி காண்டம் (முற்பிறவி பாவ விமோசனம் & பரிகாரங்கள்)")}
            </h3>
            <p className="text-xs sm:text-sm text-warmIvory-200 max-w-2xl font-sans">
              {localizedText(language, "Identifies sins committed in past births causing current suffering (delays in marriage, health issues, business losses) and prescribes remedies at Vaitheeswarankoil.", "முற்பிறவி கர்ம வினைகள், அதன் மூலம் இந்த பிறவியில் ஏற்படும் தடைகள் மற்றும் அதற்கான வைத்தீஸ்வரன்கோயில் பரிகார பூஜைகள்.")}
            </p>
          </div>

          <a
            href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
              "Vanakkam Guruji, I would like to consult Shanthi Kandam (Past Karma & Remedies)."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="warm-gold-btn shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-xs uppercase tracking-wider font-black shadow-lg"
          >
            <MessageCircle className="w-4 h-4 fill-current text-templeMaroon-dark" />
            <span>{localizedText(language, "Consult Shanthi Kandam", "சாந்தி காண்டம் கேட்க")}</span>
          </a>
        </div>

        {/* 12 Kandams Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredKandams.map((kandam) => {
            const isSpecial = kandam.category === "special" || typeof kandam.id === "string";
            return (
              <div
                key={kandam.id}
                className={`rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 ${
                  isSpecial
                    ? "bg-[#2A0912]/95 border-2 border-sacredSaffron-light shadow-xl"
                    : "bg-[#1E060C]/90 border border-templeGold/50 hover:border-templeGold shadow-lg"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-templeGold/30 mb-3">
                    <span
                      className={`text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full ${
                        isSpecial
                          ? "bg-sacredSaffron text-white"
                          : "bg-templeGold text-templeMaroon-dark"
                      }`}
                    >
                      {localizedText(language, `Chapter ${kandam.number}`, `காண்டம் ${kandam.number}`)}
                    </span>
                    <span className="text-[10px] text-warmIvory-200 uppercase font-bold">
                      {kandam.category}
                    </span>
                  </div>

                  <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-templeGold-bright transition-colors leading-snug">
                    {localizedText(language, kandam.titleEn, kandam.titleTa)}
                  </h3>
                  <p className="text-xs text-sacredSaffron-light font-medium mt-1">
                    {localizedText(language, kandam.subEn, kandam.subTa)}
                  </p>

                  <p className="mt-2.5 text-warmIvory-200 text-xs leading-relaxed font-sans line-clamp-3">
                    {localizedText(language, kandam.descEn, kandam.descTa)}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-templeGold/30 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedKandam(kandam)}
                    className="text-xs font-bold text-templeGold-bright hover:text-white flex items-center gap-1 transition-colors"
                  >
                    <span>{localizedText(language, "View Details", "விபரம் காண்க")}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                      `Vanakkam Guruji, I would like to consult Chapter ${kandam.number}: ${kandam.titleEn}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
                    title="Inquire on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Link to Full 12-Kandams Subpage */}
        <div className="mt-14 text-center">
          <Link
            href="/12-kandams"
            className="warm-gold-btn inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl text-xs uppercase tracking-wider font-black shadow-lg"
          >
            <span>{localizedText(language, "Explore All 16 Kandams in Detail", "16 காண்டங்களின் முழு விபரம் காண்க")}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Modal Popup for Kandam Details */}
      {selectedKandam && (
        <KandamModal
          kandam={selectedKandam}
          onClose={() => setSelectedKandam(null)}
        />
      )}
    </section>
  );
}
