"use client";

import { localizedText } from "@/utils/localization";

import React from "react";
import { Sparkles, Fingerprint, Search, ScrollText, BookOpenCheck, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function HowItWorks() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const steps = [
    {
      num: "01",
      titleEn: "Discover Your Nadi",
      titleTa: "நாடி தேடல் தொடக்கம்",
      descEn: "Share your date/time of birth (optional) and spiritual quest. Connect with our sacred center at Vaitheeswarankoil.",
      descTa: "உங்கள் பிறந்த விபரம் மற்றும் ஆன்மீக வினாக்களைப் பதிவு செய்து, நாடி தேடலைத் தொடங்கவும்.",
      icon: Search,
      badgeEn: "Step 1: Initiation",
      badgeTa: "படி 1: துவக்கம்",
    },
    {
      num: "02",
      titleEn: "Identify Your Thumb Impression",
      titleTa: "பெருவிரல் ரேகை அறிதல்",
      descEn: "Men provide their RIGHT thumb impression (Solar Surya Nadi); Women provide their LEFT thumb impression (Lunar Chandra Nadi).",
      descTa: "ஆண்களுக்கு வலது கை பெருவிரல் ரேகையும் (சூரிய நாடி), பெண்களுக்கு இடது கை பெருவிரல் ரேகையும் (சந்திர நாடி) சமர்ப்பிக்கப்படுகிறது.",
      icon: Fingerprint,
      badgeEn: "Step 2: Fingerprint Rule",
      badgeTa: "படி 2: கைரேகை நியதி",
    },
    {
      num: "03",
      titleEn: "Find Your Sacred Kandam",
      titleTa: "மூலச் சுவடி கண்டறிதல்",
      descEn: "We search thousands of sacred Palmyra bundles in our ancestral library to locate the exact leaf inscribed for your soul.",
      descTa: "எங்கள் பூர்வீக நூலகத்தில் உள்ள ஆயிரக்கணக்கான ஓலைச்சுவடிகளிலிருந்து உங்களுக்கான மூல ஓலையைத் தேர்வு செய்கிறோம்.",
      icon: ScrollText,
      badgeEn: "Step 3: Leaf Search",
      badgeTa: "படி 3: சுவடி பொருத்தம்",
    },
    {
      num: "04",
      titleEn: "Understand Your Nadi Reading",
      titleTa: "தெய்வீக வாக்கு அறிதல்",
      descEn: "Chief Astrologer Sri Ganesh Raja chants and translates the ancient Vatteluthu verses into detailed life predictions and sacred remedies.",
      descTa: "தலைமை ஜோதிடர் ஸ்ரீ கணேஷ் ராஜா அவர்கள் பழங்கால வட்டெழுத்துப் பாடல்களை வாசித்து தெளிவான வாழ்க்கை வழிகாட்டுதலை வழங்குகிறார்.",
      icon: BookOpenCheck,
      badgeEn: "Step 4: Prophecy & Remedies",
      badgeTa: "படி 4: பலாபலன் & பரிகாரம்",
    },
  ];

  return (
    <section id="how-it-works" className="relative py-16 sm:py-24 bg-[#FFF9ED] text-[#21080F] border-b-2 border-[#D6A64C]/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#21080F] text-[#E8C77E] text-xs font-black uppercase tracking-widest mb-3 shadow-md border border-[#D6A64C]">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>{localizedText(language, "The Ancient Scientific Method", "சுவடி கண்டறியும் 4 புனித நிலைகள்")}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21080F]">
            {isEn ? (
              <>
                The Sacred Path to Your <span className="gold-metallic-text">Destiny Leaf</span>
              </>
            ) : (
              <>
                உங்கள் தலைவிதி சுவடியை அடையும் <span className="gold-metallic-text">புனித வழிமுறை</span>
              </>
            )}
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#D6A64C] to-[#B85C36] mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-[#3B1018]/85 text-xs sm:text-sm md:text-base font-sans max-w-2xl mx-auto leading-relaxed">
            {localizedText(language, "From your unique thumb impression to locating Sage Agathiyar's exact palm leaf recorded for your soul thousands of years ago.", "உங்கள் விரல் ரேகையிலிருந்து உங்களுக்கே உரித்தான புனித ஓலைச்சுவடியை கண்டறியும் 4 எளிய நிலைகள்.")}
          </p>
        </div>

        {/* Tactile Gender Thumbprint Rule Card */}
        <div className="max-w-4xl mx-auto mb-14 p-6 sm:p-8 rounded-3xl bg-[#F8F0DF] border-2 border-[#D6A64C]/80 shadow-xl">
          <div className="text-center mb-5">
            <span className="text-xs font-black uppercase tracking-widest text-[#B85C36]">
              {localizedText(language, "Universal Vedic Thumbprint Rule", "அகத்திய நாடி பெருவிரல் ரேகை நியதி")}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Male Rule */}
            <div className="flex items-center gap-4 bg-[#FFF9ED] p-5 rounded-2xl border-2 border-[#D6A64C]/60 shadow-md">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D6A64C] via-[#E8C77E] to-[#B85C36] text-[#21080F] flex items-center justify-center shrink-0 shadow-md">
                <Fingerprint className="w-7 h-7 text-[#21080F]" />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#B85C36] block">
                  {localizedText(language, "For Men / ஆண்களுக்கு", "ஆண்களுக்கு")}
                </span>
                <h4 className="text-base sm:text-lg font-black text-[#21080F]">
                  {localizedText(language, "RIGHT Thumb Impression", "வலது கை பெருவிரல் ரேகை")}
                </h4>
                <p className="text-xs text-[#3B1018]/80 mt-0.5">
                  {localizedText(language, "Solar Energy (Surya Nadi / பிங்கலை)", "சூரிய நாடி தத்துவத்தை குறிக்கிறது")}
                </p>
              </div>
            </div>

            {/* Female Rule */}
            <div className="flex items-center gap-4 bg-[#FFF9ED] p-5 rounded-2xl border-2 border-[#D6A64C]/60 shadow-md">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#3B1018] to-[#21080F] text-[#E8C77E] flex items-center justify-center shrink-0 shadow-md border border-[#D6A64C]">
                <Fingerprint className="w-7 h-7 text-[#E8C77E]" />
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-wider text-[#B85C36] block">
                  {localizedText(language, "For Women / பெண்களுக்கு", "பெண்களுக்கு")}
                </span>
                <h4 className="text-base sm:text-lg font-black text-[#21080F]">
                  {localizedText(language, "LEFT Thumb Impression", "இடது கை பெருவிரல் ரேகை")}
                </h4>
                <p className="text-xs text-[#3B1018]/80 mt-0.5">
                  {localizedText(language, "Lunar Energy (Chandra Nadi / இடகலை)", "சந்திர நாடி தத்துவத்தை குறிக்கிறது")}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Step Horizontal Timeline on Desktop / Vertical on Mobile */}
        <div className="relative">
          {/* Desktop Connecting Golden Line */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1 bg-gradient-to-r from-[#D6A64C] via-[#E8C77E] to-[#D6A64C] -translate-y-12 z-0 rounded-full" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.num}
                  className="bg-[#FFF9ED] p-6 sm:p-7 rounded-3xl border-2 border-[#D6A64C]/70 shadow-xl flex flex-col justify-between group hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 relative"
                >
                  <div>
                    {/* Top Step Pill & Icon */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-[#21080F] to-[#3B1018] text-[#E8C77E] flex items-center justify-center shadow-lg border border-[#D6A64C]/60 group-hover:scale-105 transition-transform p-3">
                        <IconComponent className="w-6 h-6 text-[#E8C77E]" />
                      </div>
                      <span className="font-display text-3xl sm:text-4xl font-black text-[#D6A64C] group-hover:text-[#B85C36] transition-colors">
                        {item.num}
                      </span>
                    </div>

                    <span className="text-[10px] font-black uppercase tracking-wider text-[#B85C36] block mb-1">
                      {localizedText(language, item.badgeEn, item.badgeTa)}
                    </span>

                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#21080F] leading-snug mb-3">
                      {localizedText(language, item.titleEn, item.titleTa)}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#3B1018]/85 leading-relaxed font-sans">
                      {localizedText(language, item.descEn, item.descTa)}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#D6A64C]/30 flex items-center justify-between">
                    <span className="text-[11px] font-bold text-[#B85C36]">
                      {localizedText(language, `Step ${index + 1} of 4`, `நிலை ${index + 1} / 4`)}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#D6A64C]" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 text-center">
          <a
            href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
              "Vanakkam Sri Ganesh Raja Guruji. I would like to submit my thumb impression for Nadi leaf search."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-gold-btn inline-flex items-center gap-3 px-8 py-4 rounded-2xl text-xs sm:text-sm uppercase tracking-wider font-black shadow-xl"
          >
            <span>{localizedText(language, "Submit Your Thumbprint on WhatsApp", "உங்கள் கைரேகையை வாட்ஸ்அப்பில் அனுப்புக")}</span>
            <ArrowRight className="w-4 h-4 text-[#21080F]" />
          </a>
        </div>
      </div>
    </section>
  );
}
