"use client";

import { localizedText } from "@/utils/localization";

import React from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function SacredBannersStrip() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const sacredEntities = [
    {
      titleEn: "Sage Agathiyar (அகத்திய முனிவர்)",
      titleTa: "அகத்திய மகா முனிவர்",
      roleEn: "Supreme Tamil Siddha & Divine Nadi Author",
      roleTa: "18 சித்தர்களின் தலைவர் & நாடி சாஸ்திர கர்த்தா",
      image: "/images/sage-agathiyar-divine.jpeg",
      descEn: "Divine seer who transcribed past, present and future prophecies on sacred palmyra leaves.",
      descTa: "முக்காலமும் உணர்ந்து மனித குல விமோசனத்திற்காக ஓலைச்சுவடிகளை அருளிய ஞான குரு.",
    },
    {
      titleEn: "Lord Vaidyanatha & Ganesha",
      titleTa: "ஸ்ரீ வைத்தியநாத சுவாமி & விநாயகர்",
      roleEn: "Supreme Healing Sanctum of Vaitheeswarankoil",
      roleTa: "தீராத பிணி & கர்ம வினை தீர்க்கும் இறைவன்",
      image: "/images/banner-card.jpeg",
      descEn: "Lord Shiva in divine celestial vision with Lord Ganesha recording Sage Agathiyar's sacred hymns.",
      descTa: "சிவன் அருளால் அகத்தியர் உரைக்க, விநாயகர் பனை ஓலையில் வடித்த புனித சாஸ்திரம்.",
    },
    {
      titleEn: "Vaitheeswaran Koil Rajagopuram",
      titleTa: "வைத்தீஸ்வரன்கோயில் ராஜகோபுரம்",
      roleEn: "The World Capital of Nadi Astrology",
      roleTa: "நாடி ஜோதிடத்தின் உலகப் புகழ் மூல பீடம்",
      image: "/images/astrologer-temple-gopuram.jpeg",
      descEn: "The sacred kshetra of Lord Vaidyanatha Swamy, Thaiyalnayaki, and Sevvai (Mars) Angaraka.",
      descTa: "அங்காரக தோஷம் மற்றும் செவ்வாய் தோஷ நிவர்த்தி அருளும் அருள்மிகு புண்ணிய ஸ்தலம்.",
    },
    {
      titleEn: "Holy Palm-Leaf Grantham Shrine",
      titleTa: "புனித ஓலைச்சுவடி பீடம்",
      roleEn: "Ancestral Library at North Madavilagam",
      roleTa: "வடக்கு மடவிளாகம் பாரம்பரிய சுவடி நூலகம்",
      image: "/images/guru-sacred-reading.jpeg",
      descEn: "Preserved under sacred oil lamps and traditional puja rituals for four generations.",
      descTa: "தலைமுறை தலைமுறையாக பூஜிக்கப்பட்டு வரும் அரிய மூல ஓலைச்சுவடிகள்.",
    },
  ];

  return (
    <section className="relative py-16 sm:py-24 bg-[#F8F0DF] border-b-2 border-[#D6A64C]/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#21080F] text-[#E8C77E] text-xs font-black uppercase tracking-widest mb-3 shadow-md border border-[#D6A64C]">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>{localizedText(language, "Holy Deities & Kshetra Sanctum", "தெய்வீக திருவருள் & புண்ணிய ஸ்தலம்")}</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#21080F]">
            {isEn ? (
              <>
                Divine Blessings of <span className="gold-metallic-text">Lord Vaidyanatha & Sage Agathiyar</span>
              </>
            ) : (
              <>
                ஸ்ரீ வைத்தியநாத சுவாமி & <span className="gold-metallic-text">அகத்திய முனிவர் பேரருள்</span>
              </>
            )}
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#D6A64C] to-[#B85C36] mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-[#3B1018]/85 text-xs sm:text-sm md:text-base font-sans max-w-2xl mx-auto leading-relaxed">
            {localizedText(language, "Every leaf prediction is consecrated at the holy feet of Lord Vaidyanatha Swamy, Thaiyalnayaki Ambal, and Sage Agathiyar at North Madavilagam, Vaitheeswarankoil.", "வைத்தீஸ்வரன்கோயில் சன்னதியில் அருள்மிகு வைத்தியநாத சுவாமி, தையல்நாயகி அம்பாள் மற்றும் அகத்திய முனிவரின் பாதங்களில் சமர்ப்பித்து பலன்கள் கூறப்படுகின்றன.")}
          </p>
        </div>

        {/* 4 Cards Grid with 2px Antique Gold Border & Hover Depth */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {sacredEntities.map((entity, idx) => (
            <div
              key={idx}
              className="bg-[#FFF9ED] rounded-2xl overflow-hidden border-2 border-[#D6A64C]/70 shadow-lg hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Image Frame */}
              <div className="relative aspect-[4/3] w-full bg-[#F8F0DF] overflow-hidden border-b-2 border-[#D6A64C]/40">
                <Image
                  src={entity.image}
                  alt={entity.titleEn}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#21080F]/40 via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
              </div>

              {/* Text Body */}
              <div className="p-5 flex-grow flex flex-col justify-between space-y-2">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#B85C36] block">
                    {localizedText(language, entity.roleEn, entity.roleTa)}
                  </span>
                  <h3 className="font-display text-base font-extrabold text-[#21080F] mt-1 leading-snug group-hover:text-[#3B1018] transition-colors">
                    {localizedText(language, entity.titleEn, entity.titleTa)}
                  </h3>
                  <p className="mt-2 text-xs text-[#3B1018]/80 leading-relaxed font-sans">
                    {localizedText(language, entity.descEn, entity.descTa)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
