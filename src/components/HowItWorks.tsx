"use client";

import React from "react";
import { Sparkles, Fingerprint, Search, HelpCircle, FileText, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { HOW_IT_WORKS_STEPS, CLIENT_DATA } from "../data/translations";

export default function HowItWorks() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const stepIcons = [Fingerprint, Search, HelpCircle, FileText];

  return (
    <section id="how-it-works" className="relative py-16 sm:py-24 bg-[#FAF6ED] text-[#23130E] border-b-2 border-templeGold/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-templeMaroon text-templeGold-bright text-xs font-black uppercase tracking-widest mb-3 shadow-md border border-templeGold">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>{isEn ? "The Ancient Scientific Method" : "சுவடி கண்டறியும் 4 நிலைகள்"}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-templeMaroon">
            {isEn ? (
              <>
                The Sacred Path to Your <span className="warm-gold-text">Destiny Leaf</span>
              </>
            ) : (
              <>
                உங்கள் தலைவிதி சுவடியை அடையும் <span className="warm-gold-text">புனித வழிமுறை</span>
              </>
            )}
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-templeGold to-sacredSaffron mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-teakCharcoal-muted text-xs sm:text-sm md:text-base font-sans max-w-2xl mx-auto">
            {isEn
              ? "From your unique thumb impression to locating Sage Agathiyar's exact palm leaf recorded for your soul thousands of years ago."
              : "உங்கள் விரல் ரேகையிலிருந்து உங்களுக்கே உரித்தான புனித ஓலைச்சுவடியை கண்டறியும் 4 எளிய நிலைகள்."}
          </p>
        </div>

        {/* 3D Tactile Gender Thumbprint Rule Banner */}
        <div className="max-w-4xl mx-auto mb-14 p-6 sm:p-8 rounded-3xl bg-white border-2 border-templeGold/70 shadow-lg">
          <div className="text-center mb-5">
            <span className="text-xs font-black uppercase tracking-widest text-sacredSaffron-dark">
              {isEn ? "Universal Vedic Thumbprint Rule" : "அகத்திய நாடி பெருவிரல் ரேகை நியதி"}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Male Rule */}
            <div className="flex items-center gap-4 bg-warmIvory-50 p-5 rounded-2xl border-2 border-templeGold/50 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sacredSaffron to-templeGold text-white flex items-center justify-center shrink-0 shadow-md">
                <Fingerprint className="w-7 h-7 text-templeMaroon-dark" />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-sacredSaffron-dark block">
                  {isEn ? "For Men / ஆண்களுக்கு" : "ஆண்களுக்கு"}
                </span>
                <h4 className="text-base sm:text-lg font-black text-templeMaroon">
                  {isEn ? "RIGHT Thumb Impression" : "வலது கை பெருவிரல் ரேகை"}
                </h4>
                <p className="text-xs text-teakCharcoal-muted mt-0.5">
                  {isEn ? "Solar Energy (Surya Nadi / பிங்கலை)" : "சூரிய நாடி தத்துவத்தை குறிக்கிறது"}
                </p>
              </div>
            </div>

            {/* Female Rule */}
            <div className="flex items-center gap-4 bg-warmIvory-50 p-5 rounded-2xl border-2 border-templeGold/50 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-templeMaroon to-sacredSaffron text-white flex items-center justify-center shrink-0 shadow-md">
                <Fingerprint className="w-7 h-7 text-templeGold-bright" />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-sacredSaffron-dark block">
                  {isEn ? "For Women / பெண்களுக்கு" : "பெண்களுக்கு"}
                </span>
                <h4 className="text-base sm:text-lg font-black text-templeMaroon">
                  {isEn ? "LEFT Thumb Impression" : "இடது கை பெருவிரல் ரேகை"}
                </h4>
                <p className="text-xs text-teakCharcoal-muted mt-0.5">
                  {isEn ? "Lunar Energy (Chandra Nadi / இடகலை)" : "சந்திர நாடி தத்துவத்தை குறிக்கிறது"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Row of 4 Elevated 3D Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {HOW_IT_WORKS_STEPS.map((item, index) => {
            const IconComponent = stepIcons[index];
            return (
              <div
                key={item.step}
                className="bg-white p-6 sm:p-7 rounded-3xl border-2 border-templeGold/60 shadow-lg flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-templeMaroon to-templeMaroon-dark text-templeGold-bright flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                      <IconComponent className="w-6 h-6 text-templeGold-bright" />
                    </div>
                    <span className="font-display text-3xl sm:text-4xl font-black text-templeGold-dark group-hover:text-sacredSaffron transition-colors">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-black text-templeMaroon leading-snug mb-3">
                    {isEn ? item.titleEn : item.titleTa}
                  </h3>
                  <p className="text-xs sm:text-sm text-teakCharcoal-muted leading-relaxed font-sans">
                    {isEn ? item.descEn : item.descTa}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-templeGold/30">
                  <span className="inline-block text-[11px] font-bold text-sacredSaffron-dark bg-warmIvory-100 px-3 py-1.5 rounded-lg border border-templeGold/40">
                    {isEn ? item.thumbRuleEn : item.thumbRuleTa}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <a
            href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
              "Vanakkam Sri Ganesh Raja Guruji. I would like to submit my thumb impression for Nadi leaf search."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="warm-gold-btn inline-flex items-center gap-3 px-8 py-3.5 rounded-2xl text-xs sm:text-sm uppercase tracking-wider font-black shadow-lg"
          >
            <span>{isEn ? "Submit Your Thumbprint on WhatsApp" : "உங்கள் கைரேகையை வாட்ஸ்அப்பில் அனுப்புக"}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
