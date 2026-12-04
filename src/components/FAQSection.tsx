"use client";

import { localizedText } from "@/utils/localization";

import React, { useState } from "react";
import { Sparkles, ChevronDown, HelpCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { FAQ_DATA } from "../data/translations";

export default function FAQSection() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-20 sm:py-28 bg-[#141124] text-ivory border-b border-gold24k/30 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-smokedGlass border border-gold24k/40 text-gold24k text-xs font-extrabold uppercase tracking-widest mb-3 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-saffron fill-saffron" />
            <span>{localizedText(language, "Frequently Asked Questions", "அடிக்கடி கேட்கப்படும் கேள்விகள்")}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-ivory">
            {isEn ? (
              <>
                Everything You{" "}
                <span className="gold-text-metallic underline decoration-gold24k/60 decoration-4 underline-offset-8">
                  Need to Know
                </span>
              </>
            ) : (
              <>
                நாடி ஜோதிட{" "}
                <span className="gold-text-metallic underline decoration-gold24k/60 decoration-4 underline-offset-8">
                  விளக்கங்கள் & பதில்கள்
                </span>
              </>
            )}
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-gold24k to-saffron mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-ivory/80 text-base font-sans">
            {localizedText(language, "Answers to vital questions regarding authentic Vaitheeswarankoil Nadi Jothidam, online predictions, and remedies.", "உண்மையான வைத்தீஸ்வரன்கோயில் நாடி ஜோதிடம் மற்றும் பரிகார முறைகள் குறித்த பொதுவான சந்தேகங்களுக்கான பதில்கள்.")}
          </p>
        </div>

        {/* Accordion List in Smoked Glass */}
        <div className="space-y-4">
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-gold24k/30 bg-smokedGlass/90 overflow-hidden shadow-lg backdrop-blur-md transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-xl bg-gold24k/10 border border-gold24k/40 flex items-center justify-center shrink-0">
                      <HelpCircle className="w-4 h-4 text-gold24k" />
                    </div>
                    <span className="font-serif text-base sm:text-lg font-bold text-ivory">
                      {localizedText(language, item.questionEn, item.questionTa)}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gold24k shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-saffron" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm sm:text-base text-ivory/80 leading-relaxed border-t border-gold24k/15 bg-black/20 font-sans">
                    <p>{localizedText(language, item.answerEn, item.answerTa)}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
