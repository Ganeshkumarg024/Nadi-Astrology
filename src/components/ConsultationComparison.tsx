"use client";

import { localizedText } from "@/utils/localization";

import React from "react";
import { Sparkles, MessageCircle, CheckCircle2, Phone } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CONSULTATION_MODES, CLIENT_DATA } from "../data/translations";

export default function ConsultationComparison() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  return (
    <section className="py-16 sm:py-24 bg-[#FFF9ED] border-b-2 border-[#D6A64C]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#21080F] text-[#E8C77E] text-xs font-black uppercase tracking-wider mb-3 shadow-md border border-[#D6A64C]">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>{localizedText(language, "Flexible Consultation Modes", "ஆலோசனை பெறும் வழிகள்")}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21080F]">
            {isEn ? (
              <>
                Consultation Options & <span className="gold-metallic-text">Direct Booking</span>
              </>
            ) : (
              <>
                நேரடி மற்றும் <span className="gold-metallic-text">ஆன்லைன் ஜோதிட சேவைகள்</span>
              </>
            )}
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#D6A64C] to-[#B85C36] mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-[#3B1018]/85 text-xs sm:text-sm md:text-base font-sans max-w-2xl mx-auto leading-relaxed">
            {localizedText(language, "Whether you reside in India, USA, UK, Singapore, Malaysia, or UAE, our Chief Astrologers are accessible for both worldwide online audio and direct in-person readings.", "நீங்கள் உலகத்தில் எந்த நாட்டில் வசித்தாலும், ஆன்லைன் மூலம் அல்லது வைத்தீஸ்வரன்கோயிலுக்கு நேரில் வந்து பலன்களை அறியலாம்.")}
          </p>
        </div>

        {/* 2 Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
          {CONSULTATION_MODES.map((mode, idx) => {
            const isOnline = mode.type === "online";
            return (
              <div
                key={idx}
                className="bg-[#F8F0DF] rounded-3xl p-6 sm:p-8 border-2 border-[#D6A64C]/70 shadow-xl flex flex-col justify-between group hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300"
              >
                <div className="space-y-5">
                  {/* Top Badge */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-black uppercase tracking-wider px-3.5 py-1 rounded-full border ${
                        isOnline
                          ? "bg-emerald-100 text-emerald-900 border-emerald-400"
                          : "bg-[#21080F] text-[#E8C77E] border-[#D6A64C]"
                      }`}
                    >
                      {localizedText(language, mode.badgeEn, mode.badgeTa)}
                    </span>
                    <span className="text-[10px] text-[#B85C36] font-black uppercase">
                      {isOnline ? "Worldwide Access" : "Temple Kshetra"}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#21080F]">
                    {localizedText(language, mode.titleEn, mode.titleTa)}
                  </h3>

                  {/* Points */}
                  <div className="space-y-3 pt-2">
                    {(localizedText(language, mode.pointsEn, mode.pointsTa)).map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#21080F]">
                        <CheckCircle2 className="w-4 h-4 text-[#B85C36] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Area */}
                <div className="pt-6 border-t border-[#D6A64C]/30 mt-6">
                  {isOnline ? (
                    <a
                      href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                        "Vanakkam Guruji, I would like to book an Online Audio / Video Consultation."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-wider shadow-md transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>{localizedText(language, "Book via WhatsApp (+91 96776 22205)", "வாட்ஸ்அப்பில் பதிவு செய்க")}</span>
                    </a>
                  ) : (
                    <a
                      href={`tel:${CLIENT_DATA.primaryPhone.replace(/\s+/g, "")}`}
                      className="luxury-gold-btn w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider font-black shadow-md"
                    >
                      <Phone className="w-4 h-4 fill-current text-[#21080F]" />
                      <span>{localizedText(language, "Call to Schedule In-Person Visit", "நேரில் வர தொடர்பு கொள்க")}</span>
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
