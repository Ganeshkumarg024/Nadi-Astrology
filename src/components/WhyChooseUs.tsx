"use client";

import { localizedText } from "@/utils/localization";

import React from "react";
import Image from "next/image";
import { ShieldCheck, UserCheck, Lock, Headphones } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function WhyChooseUs() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const features = [
    {
      titleEn: "100% Authentic Nadi Readings",
      titleTa: "100% உண்மையான சுவடிகள்",
      icon: ShieldCheck,
      descEn: "Ancient palm-leaf manuscripts preserved across generations",
      descTa: "அகத்தியர் அருளிய மூல ஓலைச்சுவடிகளின் நேரடி வாசிப்பு",
    },
    {
      titleEn: "Expert & Experienced Astrologers",
      titleTa: "பாரம்பரிய தலைமை ஜோதிடர்கள்",
      icon: UserCheck,
      descEn: "Decades of mastery in Vatteluthu Tamil and karmic remedies",
      descTa: "பல தலைமுறைகளாக சுவடி வாசிக்கும் தேர்ந்த அனுபவம்",
    },
    {
      titleEn: "Complete Privacy & Trust",
      titleTa: "முழு ரகசியம் & பாதுகாப்பு",
      icon: Lock,
      descEn: "Strict confidentiality for every seeker's life revelations",
      descTa: "உங்கள் அனைத்து தகவல்களும் 100% ரகசியமாகப் பாதுகாக்கப்படும்",
    },
    {
      titleEn: "24/7 Dedicated Support",
      titleTa: "அர்ப்பணிப்புள்ள வழிகாட்டுதல்",
      icon: Headphones,
      descEn: "Instant worldwide WhatsApp and phone assistance",
      descTa: "உலகெங்கிலும் உள்ள பக்தர்களுக்கு உடனடி உதவி & தொடர்பு",
    },
  ];

  return (
    <section id="why-choose-us" className="py-10 sm:py-20 bg-[linear-gradient(110deg,#570019_0%,#3d0010_54%,#250008_100%)] text-white font-body relative overflow-hidden">
      
      {/* Reference Maroon Zodiac Mandala Texture Backdrop */}
      <div className="absolute inset-y-0 left-0 z-0 w-full sm:w-[34%] pointer-events-none overflow-hidden">
        <Image
          src="/images/backgrounds/15_maroon_zodiac_mandala_background.jpg"
          alt="Maroon Zodiac Mandala Texture"
          fill
          sizes="100vw"
          className="object-cover object-right -scale-x-100 opacity-45 sm:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#25000b]/45 via-[#35000f]/35 to-[#35000f]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-14">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#FFF5E6]">
            {localizedText(language, "Why Choose Us?", "ஏன் எங்களைத் தேர்ந்தெடுக்க வேண்டும்?")}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#F2DFC0]/90">
            {localizedText(language, "Experience the difference with our authentic and reliable services", "எங்கள் நம்பகமான மற்றும் பாரம்பரிய சேவைகளின் சிறப்பம்சங்கள்")}
          </p>
        </div>

        {/* 4 Circular Gold Icons Horizontal Layout */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-7 sm:gap-8">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center gap-2 sm:gap-4 group px-1 sm:px-0"
              >
                {/* Circular Gold Outline Icon */}
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full border-2 border-[#D99A32] bg-[#321019]/90 flex items-center justify-center text-[#D99A32] shadow-lg group-hover:scale-110 group-hover:bg-[#D99A32] group-hover:text-[#4B101D] transition-all duration-300">
                  <Icon className="w-6 h-6 sm:w-8 sm:h-8 stroke-[1.5]" />
                </div>

                <h3 className="font-heading text-sm sm:text-lg font-bold text-[#FFF5E6] group-hover:text-[#D99A32] transition-colors max-w-[200px] leading-snug">
                  {localizedText(language, item.titleEn, item.titleTa)}
                </h3>

                <p className="text-[11px] sm:text-xs text-[#F2DFC0]/80 leading-relaxed max-w-[220px]">
                  {localizedText(language, item.descEn, item.descTa)}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
