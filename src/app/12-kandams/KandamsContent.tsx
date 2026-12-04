"use client";

import { localizedText } from "@/utils/localization";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Sparkles, CheckCircle2, MessageCircle, ChevronRight, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { KANDAMS_DATA, CLIENT_DATA } from "../../data/translations";
import { KandamInfo } from "../../types";
import PageHero from "../../components/PageHero";

export default function KandamsContent() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const [activeTab, setActiveTab] = useState<"all" | "core" | "special">("all");
  const [selectedKandam, setSelectedKandam] = useState<KandamInfo | null>(null);

  const filteredKandams = KANDAMS_DATA.filter((item) => {
    if (activeTab === "all") return true;
    if (activeTab === "core") return typeof item.id === "number" && item.id <= 12;
    if (activeTab === "special") return item.category === "special" || typeof item.id === "string";
    return true;
  });

  return (
    <div className="bg-[#FFF5E6] min-h-screen font-body">
      {/* 1. Page Header Banner */}
      <section className="relative py-16 sm:py-24 bg-[#321019] text-[#FFF5E6] border-b border-[#D99A32]/30 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/backgrounds/04_cream_zodiac_wheel_texture.jpg"
            alt="Zodiac Wheel Texture"
            fill
            priority
            className="object-cover object-center opacity-70"
          />
          <div className="page-banner-overlay absolute inset-0" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B101D] border border-[#D99A32] text-[#D99A32] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <BookOpen className="w-3.5 h-3.5 fill-current" />
            <span>{localizedText(language, "Complete Grantha Chapters", "முழுமையான காண்டங்கள் விபரம்")}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFF5E6] drop-shadow-md">
            {localizedText(language, "The 12 Sacred Kandams & Special Shanthi Pariharams", "12 புனித காண்டங்கள் & சாந்தி பரிகார முறைகள்")}
          </h1>
          <p className="mt-4 text-[#F2DFC0] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {localizedText(language, "Each chapter reveals divine remedies and future revelations recorded thousands of years ago by Sage Agathiyar.", "அகத்தியர் பெருமான் அருளிய 12 காண்டங்கள் மற்றும் முற்பிறவி பாவ விமோசனம் தரும் சாந்தி காண்டம் குறித்த முழு வழிகாட்டி.")}
          </p>
        </div>
      </section>

      {/* 2. Filter Tabs */}
      <section className="py-8 bg-[#FFF5E6] border-b border-[#D99A32]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`px-3 sm:px-5 py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
              activeTab === "all"
                ? "btn-primary-burgundy shadow-sm"
                : "bg-[#FFF5E6] text-[#4B101D] border border-[#D99A32]/40"
            }`}
          >
            {localizedText(language, "All 16 Chapters", "அனைத்து காண்டங்கள்")}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("core")}
            className={`px-3 sm:px-5 py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
              activeTab === "core"
                ? "btn-primary-burgundy shadow-sm"
                : "bg-[#FFF5E6] text-[#4B101D] border border-[#D99A32]/40"
            }`}
          >
            {localizedText(language, "1–12 Life Chapters", "1–12 வாழ்வியல் காண்டங்கள்")}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("special")}
            className={`px-3 sm:px-5 py-2 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
              activeTab === "special"
                ? "btn-primary-burgundy shadow-sm"
                : "bg-[#FFF5E6] text-[#4B101D] border border-[#D99A32]/40"
            }`}
          >
            {localizedText(language, "Shanthi & Special Chapters", "சாந்தி & பரிகாரங்கள்")}
          </button>
        </div>
      </section>

      {/* 3. Grid of Kandams */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredKandams.map((kandam) => (
            <div
              key={kandam.id}
              className="card-ivory p-6 bg-white flex flex-col justify-between group hover:-translate-y-1.5 transition-all shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#D99A32]/20 mb-3">
                  <span className="text-[11px] font-bold uppercase text-[#D99A32] bg-[#FFF5E6] px-2.5 py-1 rounded-full border border-[#D99A32]/40">
                    {localizedText(language, `Chapter ${kandam.number}`, `காண்டம் ${kandam.number}`)}
                  </span>
                  <span className="text-[10px] text-[#6B4535] uppercase font-semibold">
                    {localizedText(
                      language,
                      ({ general: "General", personal: "Personal", career: "Career", special: "Special" } as const)[kandam.category],
                      ({ general: "பொது", personal: "தனிப்பட்ட", career: "தொழில்", special: "சிறப்பு" } as const)[kandam.category],
                    )}
                  </span>
                </div>

                <h3 className="font-heading text-lg font-bold text-[#4B101D] leading-snug group-hover:text-[#D99A32] transition-colors">
                  {localizedText(language, kandam.titleEn, kandam.titleTa)}
                </h3>
                <p className="text-xs text-[#D99A32] font-semibold mt-1">
                  {localizedText(language, kandam.subEn, kandam.subTa)}
                </p>
                <p className="mt-2 text-xs text-[#6B4535] leading-relaxed line-clamp-3">
                  {localizedText(language, kandam.descEn, kandam.descTa)}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#D99A32]/20 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setSelectedKandam(kandam)}
                  className="text-xs font-bold text-[#4B101D] hover:text-[#D99A32] flex items-center gap-1 transition-colors"
                >
                  <span>{localizedText(language, "View Details", "விபரம்")}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <a
                  href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                    `Vanakkam Guruji, I would like to consult Chapter ${kandam.number}: ${kandam.titleEn}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-emerald-700 text-white hover:bg-emerald-600 transition-colors"
                  title={localizedText(language, "WhatsApp inquiry", "வாட்ஸ்அப் விசாரணை")}
                  aria-label={localizedText(language, `Ask about Chapter ${kandam.number} on WhatsApp`, `காண்டம் ${kandam.number} குறித்து வாட்ஸ்அப்பில் கேளுங்கள்`)}
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal Popup */}
      {selectedKandam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border-2 border-[#D99A32] shadow-2xl relative text-left space-y-4">
            <button
              onClick={() => setSelectedKandam(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#FFF5E6] hover:bg-[#D99A32] text-[#4B101D] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-bold uppercase tracking-wider text-[#D99A32]">
              {localizedText(language, `Chapter ${selectedKandam.number}`, `காண்டம் ${selectedKandam.number}`)}
            </span>
            <h3 className="font-heading text-2xl font-bold text-[#4B101D]">
              {localizedText(language, selectedKandam.titleEn, selectedKandam.titleTa)}
            </h3>
            <p className="text-xs text-[#D99A32] font-semibold">
              {localizedText(language, selectedKandam.subEn, selectedKandam.subTa)}
            </p>
            <p className="text-sm text-[#6B4535] leading-relaxed">
              {localizedText(language, selectedKandam.descEn, selectedKandam.descTa)}
            </p>

            <div className="pt-4 border-t border-[#D99A32]/20 flex gap-3">
              <a
                href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                  `Vanakkam Guruji, I would like to consult Chapter ${selectedKandam.number}: ${selectedKandam.titleEn}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary-burgundy flex-1 py-3 text-xs uppercase tracking-wider font-bold text-center inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{localizedText(language, "Consult on WhatsApp", "வாட்ஸ்அப்பில் கேட்க")}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
