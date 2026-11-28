"use client";

import React from "react";
import { Star, Quote, CheckCircle2, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { TESTIMONIALS } from "../data/translations";

export default function TestimonialsSection() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <section className="py-16 sm:py-24 bg-[#F8F0DF] border-b-2 border-[#D6A64C]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#21080F] text-[#E8C77E] text-xs font-black uppercase tracking-wider mb-3 shadow-md border border-[#D6A64C]">
            <Quote className="w-3.5 h-3.5 fill-current" />
            <span>{isEn ? "Devotee Experiences" : "பக்தர்களின் அனுபவங்கள்"}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21080F]">
            {isEn ? (
              <>
                Words of Trust from <span className="gold-metallic-text">Seekers Worldwide</span>
              </>
            ) : (
              <>
                உலகெங்கும் உள்ள <span className="gold-metallic-text">பக்தர்களின் நற்சான்றுகள்</span>
              </>
            )}
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#D6A64C] to-[#B85C36] mx-auto mt-4 rounded-full" />
          <p className="text-[#3B1018]/85 text-xs sm:text-sm md:text-base mt-4 font-sans max-w-2xl mx-auto leading-relaxed">
            {isEn
              ? "Read real accounts from seekers who received life-changing guidance from Sri Ganesh Raja through in-person and online Nadi readings."
              : "தலைமை ஜோதிடர் ஸ்ரீ கணேஷ் ராஜா அவர்களின் நேரடி மற்றும் ஆன்லைன் சுவடி ஆலோசனையால் பலனடைந்த பக்தர்களின் அனுபவங்கள்."}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#FFF9ED] rounded-2xl p-6 sm:p-7 border-2 border-[#D6A64C]/70 shadow-lg flex flex-col justify-between group hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300"
            >
              <div>
                {/* 5-Star Rating & Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#D6A64C] text-[#D6A64C]" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-[#D6A64C]/50 group-hover:text-[#B85C36] transition-colors" />
                </div>

                {/* Quote Text */}
                <p className="text-xs sm:text-sm text-[#21080F] leading-relaxed font-sans italic">
                  "{isEn ? item.quoteEn : item.quoteTa}"
                </p>
              </div>

              {/* Author & Verification Details */}
              <div className="mt-6 pt-4 border-t border-[#D6A64C]/30">
                <h4 className="font-display text-base font-bold text-[#21080F]">
                  {item.name}
                </h4>
                <div className="flex items-center justify-between text-xs text-[#3B1018]/80 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#B85C36]" />
                    <span>{item.location}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-300">
                    <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                    <span>{item.verified}</span>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
