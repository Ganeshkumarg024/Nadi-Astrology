"use client";

import { localizedText } from "@/utils/localization";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import ThreeZodiacCanvas from "./ThreeZodiacCanvas";

export default function SacredPathZodiac() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const [selectedZodiac, setSelectedZodiac] = useState<number>(1);

  const signs = useMemo(() => [
    { id: 1, nameEn: "Aries", nameTa: "மேஷம்", sanskrit: "Mesham", symbol: "♈" },
    { id: 2, nameEn: "Taurus", nameTa: "ரிஷபம்", sanskrit: "Rishabam", symbol: "♉" },
    { id: 3, nameEn: "Gemini", nameTa: "மிதுனம்", sanskrit: "Mithunam", symbol: "♊" },
    { id: 4, nameEn: "Cancer", nameTa: "கடகம்", sanskrit: "Kadagam", symbol: "♋" },
    { id: 5, nameEn: "Leo", nameTa: "சிம்மம்", sanskrit: "Simmam", symbol: "♌" },
    { id: 6, nameEn: "Virgo", nameTa: "கன்னி", sanskrit: "Kanni", symbol: "♍" },
    { id: 7, nameEn: "Libra", nameTa: "துலாம்", sanskrit: "Thulam", symbol: "♎" },
    { id: 8, nameEn: "Scorpio", nameTa: "விருச்சிகம்", sanskrit: "Viruchigam", symbol: "♏" },
    { id: 9, nameEn: "Sagittarius", nameTa: "தனுசு", sanskrit: "Dhanusu", symbol: "♐" },
    { id: 10, nameEn: "Capricorn", nameTa: "மகரம்", sanskrit: "Makaram", symbol: "♑" },
    { id: 11, nameEn: "Aquarius", nameTa: "கும்பம்", sanskrit: "Kumbam", symbol: "♒" },
    { id: 12, nameEn: "Pisces", nameTa: "மீனம்", sanskrit: "Meenam", symbol: "♓" },
  ], []);

  return (
    <section id="zodiac" className="py-16 sm:py-24 bg-[#FFF5E6] font-body border-b border-[#D99A32]/25 relative overflow-hidden">
      
      {/* Background Zodiac Texture from Reference Assets */}
      <div className="absolute right-0 top-0 bottom-0 w-full sm:w-1/2 opacity-20 pointer-events-none overflow-hidden">
        <Image
          src="/images/backgrounds/17_light_cream_zodiac_background.jpg"
          alt="Zodiac Constellations Background"
          fill
          sizes="50vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFF5E6] via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Om Symbol */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 mb-2 text-[#D99A32]">
            <span className="h-[1px] w-8 bg-[#D99A32]/40" />
            <span className="text-lg">ॐ</span>
            <span className="h-[1px] w-8 bg-[#D99A32]/40" />
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#4B101D]">
            {localizedText(language, "The Sacred Path of Your Destiny", "உங்கள் விதியை காட்டும் புனித ராசி சக்கரம்")}
          </h2>
          
          <p className="mt-2 text-sm sm:text-base text-[#6B4535]">
            {localizedText(language, "Explore the 12 sacred Kundams of Nadi Astrology", "அகத்தியர் அருளிய 12 ராசிகளின் மூல ஓலைச்சுவடி விபரம்")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: 12 Zodiac Cards in Clean 6x2 Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-3.5">
              {signs.map((sign) => {
                const isSelected = selectedZodiac === sign.id;
                return (
                  <button
                    key={sign.id}
                    type="button"
                    onClick={() => setSelectedZodiac(sign.id)}
                    className={`card-ivory p-3 sm:p-3.5 text-center transition-all flex flex-col items-center justify-center cursor-pointer ${
                      isSelected
                        ? "bg-[#FFF5E6] border-2 border-[#D99A32] shadow-md ring-1 ring-[#D99A32]"
                        : "bg-white hover:border-[#D99A32]/60"
                    }`}
                  >
                    <span className="text-2xl sm:text-3xl font-heading text-[#9A5B12] mb-1 select-none">
                      {sign.symbol}{"\uFE0E"}
                    </span>
                    <h4 className="font-heading text-xs sm:text-sm font-bold text-[#4B101D] leading-tight">
                      {localizedText(language, sign.nameEn, sign.nameTa)}
                    </h4>
                    <span className="text-[10px] text-[#6B4535]/80 mt-0.5 font-medium">
                      ({sign.sanskrit})
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Subpage Link */}
            <div className="mt-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-[#D99A32]/30 shadow-sm">
              <div>
                <h4 className="text-sm font-bold text-[#4B101D]">
                  {localizedText(language, "Detailed 12 Kandams Guide", "12 காண்டங்களின் முழு விளக்கம்")}
                </h4>
                <p className="text-xs text-[#6B4535]">
                  {localizedText(language, "Learn about Chapter 1 to 12 plus Shanthi Parihara Kandam", "பொது காண்டம் முதல் சாந்தி காண்டம் வரையிலான முழு வழிகாட்டி")}
                </p>
              </div>
              <Link
                href="/12-kandams"
                className="btn-primary-burgundy px-5 py-2 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 shrink-0"
              >
                <span>{localizedText(language, "View Kandams", "காண்டங்கள் அறிய")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Interactive 3D Golden Zodiac Wheel (Three.js) */}
          <div className="lg:col-span-5 min-w-0 flex flex-col items-center justify-center gap-3">
            <div className="relative w-full max-w-[320px] aspect-square rounded-full p-2 flex items-center justify-center bg-gradient-to-br from-[#321019] via-[#4B101D] to-[#240A11] border-4 border-[#D99A32] shadow-[0_24px_50px_-12px_rgba(75,16,29,0.55),inset_0_0_40px_rgba(217,154,50,0.25)] overflow-hidden">
              <ThreeZodiacCanvas
                signs={signs}
                selectedIndex={selectedZodiac - 1}
                onSelect={(index) => setSelectedZodiac(index + 1)}
              />
            </div>
            <div aria-live="polite" className="min-h-11 max-w-full rounded-full border border-[#D99A32]/60 bg-white/90 px-4 py-2 text-center shadow-sm">
              <span className="block text-[8px] font-bold uppercase tracking-[.14em] text-[#8b5b21]">12 Rasi Mandalam</span>
              <span className="block text-xs font-bold text-[#4B101D]">
                {signs[selectedZodiac - 1].nameEn} ({signs[selectedZodiac - 1].sanskrit} / {signs[selectedZodiac - 1].nameTa})
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
