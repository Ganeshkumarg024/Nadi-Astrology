"use client";

import { localizedText } from "@/utils/localization";

import React, { useState } from "react";
import { Sparkles, Compass, Pause, Play, ChevronRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { ZODIAC_SIGNS, CLIENT_DATA } from "../data/translations";

interface ZodiacWheel3DProps {
  mode?: "interactive" | "watermark";
}

export default function ZodiacWheel3D({ mode = "interactive" }: ZodiacWheel3DProps) {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const [selectedSign, setSelectedSign] = useState<number>(1);
  const [isRotating, setIsRotating] = useState<boolean>(true);

  const activeSign = ZODIAC_SIGNS.find((s) => s.id === selectedSign) || ZODIAC_SIGNS[0];

  if (mode === "watermark") {
    return (
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.07] overflow-hidden">
        <div className="w-[800px] h-[800px] rounded-full border-[12px] border-dashed border-templeGold animate-[spin_120s_linear_infinite] flex items-center justify-center">
          <div className="w-[620px] h-[620px] rounded-full border-[6px] border-sacredSaffron/50 flex items-center justify-center">
            <div className="w-[440px] h-[440px] rounded-full border-[4px] border-templeGold/30" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full relative z-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: 3D Zodiac Rotating Wheel */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center">
          <div className="relative w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] md:w-[500px] md:h-[500px] flex items-center justify-center select-none">
            {/* Outer Golden Volumetric Glow */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-templeGold/20 via-sacredSaffron/20 to-transparent blur-3xl pointer-events-none" />

            {/* Rotating Wheel Ring */}
            <div
              className={`relative w-full h-full rounded-full transition-transform duration-700 ease-out flex items-center justify-center ${
                isRotating ? "animate-[spin_60s_linear_infinite]" : ""
              }`}
              style={{
                perspective: "1000px",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Outer Celestial Gold Track */}
              <div className="absolute inset-0 rounded-full border-2 border-templeGold/60 shadow-2xl bg-gradient-to-br from-[#1A0A16]/95 via-[#2A0E1F]/90 to-[#12050E]/95 backdrop-blur-md" />

              {/* Inner Concentric Rings */}
              <div className="absolute inset-8 sm:inset-12 rounded-full border border-dashed border-templeGold/40" />
              <div className="absolute inset-16 sm:inset-24 rounded-full border-2 border-templeGold/30" />

              {/* 12 Zodiac Sign Coin Medallions Positioned Radially */}
              {ZODIAC_SIGNS.map((sign, index) => {
                const angle = (index * 360) / 12;
                const radiusPercent = 40; // Percentage from center to perimeter
                const rad = (angle - 90) * (Math.PI / 180);
                const x = 50 + radiusPercent * Math.cos(rad);
                const y = 50 + radiusPercent * Math.sin(rad);
                const isSelected = selectedSign === sign.id;

                return (
                  <button
                    key={sign.id}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedSign(sign.id);
                    }}
                    onMouseEnter={() => setSelectedSign(sign.id)}
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: "translate(-50%, -50%)",
                    }}
                    className={`absolute z-20 group cursor-pointer transition-all duration-300 rounded-full flex flex-col items-center justify-center ${
                      isSelected ? "scale-125 z-30" : "hover:scale-115 hover:z-25"
                    }`}
                    title={`${sign.nameEn} (${sign.nameTa})`}
                  >
                    {/* Embossed Golden Coin Medallion */}
                    <div
                      className={`w-11 h-11 sm:w-14 sm:h-14 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-xl ${
                        isSelected
                          ? "bg-gradient-to-br from-templeGold-bright via-[#FFD770] to-sacredSaffron text-templeMaroon-dark ring-4 ring-templeGold ring-offset-2 ring-offset-black shadow-warm-gold"
                          : "bg-gradient-to-br from-[#2D1220] via-[#1D0815] to-black text-templeGold border-2 border-templeGold/70 group-hover:border-templeGold-bright group-hover:text-white"
                      }`}
                    >
                      <span className="text-base sm:text-xl font-bold leading-none select-none">
                        {sign.symbol}
                      </span>
                      <span className="text-[8px] sm:text-[9px] font-black uppercase tracking-tighter mt-0.5 leading-none">
                        {sign.nameEn.slice(0, 3)}
                      </span>
                    </div>

                    {/* Sign Mini Index Pill */}
                    <span
                      className={`text-[8px] sm:text-[9px] font-black px-1.5 py-0.5 rounded-full mt-1 border transition-colors shadow-sm ${
                        isSelected
                          ? "bg-templeGold text-templeMaroon-dark border-white"
                          : "bg-black/80 text-warmIvory-100 border-templeGold/40 group-hover:border-templeGold"
                      }`}
                    >
                      {localizedText(language, sign.nameEn, sign.nameTa)}
                    </span>
                  </button>
                );
              })}

              {/* Center Mandala Hub */}
              <div className="absolute inset-[32%] rounded-full bg-gradient-to-br from-templeMaroon-dark via-[#350A12] to-black border-4 border-templeGold-bright flex flex-col items-center justify-center p-3 text-center shadow-2xl z-10">
                <span className="font-display text-2xl sm:text-3xl text-templeGold-bright font-black">ௐ</span>
                <span className="text-[10px] sm:text-xs font-black text-warmIvory-50 uppercase tracking-widest mt-1">
                  {localizedText(language, "Agathiya Nadi", "அகத்திய நாடி")}
                </span>
                <span className="text-[9px] text-templeGold-light font-serif">
                  12 Rasi Mandalam
                </span>
              </div>
            </div>

            {/* Rotation Control Button (Floating on bottom right) */}
            <div className="absolute bottom-1 right-1 z-30 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsRotating(!isRotating)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/80 border border-templeGold text-xs font-bold text-templeGold-bright shadow-lg hover:bg-black transition-colors"
              >
                {isRotating ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-sacredSaffron-light" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-sacredSaffron-light fill-current" />
                    <span>Spin</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Selected Rasi Detailed 3D Glass Inspector Card */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl p-6 sm:p-8 relative overflow-hidden bg-[#180816]/95 backdrop-blur-xl border-2 border-templeGold/80 shadow-2xl text-white">
            {/* Top Badge */}
            <div className="flex items-center justify-between pb-4 border-b border-templeGold/40">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-sacredSaffron-bright animate-pulse" />
                <span className="text-xs font-black uppercase tracking-wider text-templeGold-bright">
                  {localizedText(language, "Vedic Astrology Rasi Details", "ராசி பலன் & விபரம்")}
                </span>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-templeMaroon text-templeGold-bright border border-templeGold">
                #{activeSign.id} of 12
              </span>
            </div>

            {/* Main Sign Display */}
            <div className="mt-5 flex items-center gap-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-templeGold-bright via-[#FFD770] to-sacredSaffron border-2 border-white flex items-center justify-center text-3xl sm:text-4xl text-templeMaroon-dark font-black shadow-warm-gold shrink-0">
                {activeSign.symbol}
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-widest text-sacredSaffron-light">
                  {activeSign.sanskrit} Rasi
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {localizedText(language, activeSign.nameEn, activeSign.nameTa)}
                </h3>
                <p className="text-xs font-bold text-warmIvory-200">
                  {localizedText(language, `Tamil: ${activeSign.nameTa}`, `ஆங்கிலத்தில்: ${activeSign.nameEn}`)}
                </p>
              </div>
            </div>

            {/* Attributes Grid */}
            <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-black/50 border border-templeGold/40">
                <span className="text-[10px] font-bold text-warmIvory-200 uppercase block">
                  {localizedText(language, "Ruling Planet (Lord)", "ராசி அதிபதி (கிரகம்)")}
                </span>
                <p className="text-xs font-extrabold text-templeGold-bright mt-0.5">
                  {localizedText(language, activeSign.lordEn, activeSign.lordTa)}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-black/50 border border-templeGold/40">
                <span className="text-[10px] font-bold text-warmIvory-200 uppercase block">
                  {localizedText(language, "Elemental Force", "பஞ்ச பூத தத்துவம்")}
                </span>
                <p className="text-xs font-extrabold text-sacredSaffron-light mt-0.5">
                  {localizedText(language, activeSign.elementEn, activeSign.elementTa)}
                </p>
              </div>
            </div>

            {/* Soul Characteristics */}
            <div className="mt-4 p-4 rounded-xl bg-black/40 border border-templeGold/30 text-xs sm:text-sm font-sans text-warmIvory-100 leading-relaxed">
              <p className="font-bold text-templeGold-bright mb-1">
                {localizedText(language, "Sage Agathiyar's Insight:", "அகத்தியர் அருளிய குணாதிசயம்:")}
              </p>
              <p>{localizedText(language, activeSign.descEn, activeSign.descTa)}</p>
            </div>

            {/* Quick Action */}
            <div className="mt-6 pt-4 border-t border-templeGold/40 flex items-center justify-between">
              <span className="text-[11px] text-warmIvory-200 font-medium">
                {localizedText(language, "Find your Palm Leaf for this Rasi", "இந்த ராசிக்கான சுவடியை அறிய")}
              </span>
              <a
                href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                  `Vanakkam Sri Ganesh Raja Guruji. My Rasi is ${activeSign.nameEn} (${activeSign.nameTa}). I would like to consult my Nadi Jothidam leaf.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="warm-gold-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs uppercase tracking-wider shadow-sm font-bold"
              >
                <Sparkles className="w-3.5 h-3.5 fill-current" />
                <span>{localizedText(language, "Consult Now", "ஆலோசனை பெற")}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
