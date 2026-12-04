"use client";

import { localizedText } from "@/utils/localization";

import React from "react";
import { History, Users, Award, Globe } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { KEY_STATS } from "../data/translations";

export default function StatsCounterBar() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const icons = [History, Users, Award, Globe];

  return (
    <section className="relative z-20 -mt-8 sm:-mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {KEY_STATS.map((stat, idx) => {
          const Icon = icons[idx];
          return (
            <div
              key={idx}
              className="bg-gradient-to-br from-[#1E0508] via-[#2D0A0F] to-[#1E0508] text-white rounded-2xl p-4 sm:p-6 border-2 border-templeGold/70 shadow-2xl flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-display text-2xl sm:text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright via-[#FFD770] to-sacredSaffron-light">
                  {stat.value}
                </span>
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-black/40 border border-templeGold/50 flex items-center justify-center shrink-0 shadow-md">
                  <Icon className="w-5 h-5 text-templeGold-bright" />
                </div>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm font-extrabold text-white tracking-tight">
                  {localizedText(language, stat.labelEn, stat.labelTa)}
                </h4>
                <p className="text-[10px] sm:text-xs text-warmIvory-200 mt-0.5 line-clamp-1 font-sans">
                  {localizedText(language, stat.descEn, stat.descTa)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
