"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, ShieldCheck, CheckCircle2, MessageCircle, Star } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { MASTER_ASTROLOGERS, CLIENT_DATA } from "../data/translations";

export default function AstrologersShowcase() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <section id="astrologers" className="py-16 sm:py-24 bg-[#F8F0DF] border-b-2 border-[#D6A64C]/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#21080F] text-[#E8C77E] text-xs font-black uppercase tracking-wider mb-3 shadow-md border border-[#D6A64C]">
            <ShieldCheck className="w-4 h-4 text-[#E8C77E]" />
            <span>
              {isEn ? "Direct Lineage Masters Only" : "நேரடி தலைமை நாடி ஜோதிடர்கள்"}
            </span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#21080F]">
            {isEn ? (
              <>
                Meet Our <span className="gold-metallic-text">Two Chief Astrologers</span>
              </>
            ) : (
              <>
                எங்கள் <span className="gold-metallic-text">இரு தலைமை நாடி ஜோதிடர்கள்</span>
              </>
            )}
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#D6A64C] to-[#B85C36] mx-auto mt-4 rounded-full" />

          {/* Core Trust Assertion Banner */}
          <div className="mt-6 p-4 sm:p-5 rounded-2xl bg-[#FFF9ED] border-2 border-[#D6A64C] shadow-lg max-w-2xl mx-auto">
            <p className="text-xs sm:text-sm font-bold text-[#21080F] flex items-center justify-center gap-2 text-center leading-relaxed">
              <Star className="w-4 h-4 text-[#B85C36] fill-[#B85C36] shrink-0" />
              <span>
                {isEn
                  ? "At Sri Agathiya Maha Siva Nadi Jothida Nilayam, all predictions are performed personally and exclusively by these two master astrologers. Zero assistants, zero middlemen."
                  : "எங்கள் நிலையத்தில் அனைத்து நாடி ஜோதிட பலன்களும் இந்த இரு தலைமை ஜோதிடர்களால் மட்டுமே நேரடியாக வாசித்து அருளப்படுகிறது. இடைத்தரகர்கள் எவருமில்லை."}
              </span>
            </p>
          </div>
        </div>

        {/* 2 Astrologers Full Clarity Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {MASTER_ASTROLOGERS.map((astrologer, idx) => (
            <div
              key={idx}
              className="bg-[#FFF9ED] rounded-3xl overflow-hidden border-2 border-[#D6A64C]/70 shadow-2xl flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Astrologer Photograph Frame - Crystal Clear, Preserving Real Photographs */}
              <div className="relative aspect-[4/5] sm:h-[480px] w-full bg-[#F8F0DF] overflow-hidden border-b-2 border-[#D6A64C]/50">
                <Image
                  src={astrologer.image}
                  alt={isEn ? `${astrologer.nameEn} - Nadi Astrologer` : `${astrologer.nameTa}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={idx === 0}
                  className="object-cover object-[center_28%] group-hover:scale-102 transition-transform duration-500"
                />

                {/* Subtle Top Master Badge */}
                <div className="absolute top-4 left-4 bg-[#21080F]/95 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#D6A64C] shadow-lg flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#E8C77E] fill-[#E8C77E]" />
                  <span className="text-[11px] font-black text-[#E8C77E] uppercase tracking-wider">
                    {idx === 0
                      ? isEn ? "Chief Astrologer & Lineage Holder" : "தலைமை ஜோதிடர்"
                      : isEn ? "Senior Grantha Reader" : "முதுநிலை சுவடி பண்டிதர்"}
                  </span>
                </div>
              </div>

              {/* Bio & Details Section */}
              <div className="p-6 sm:p-8 space-y-5 flex-grow flex flex-col justify-between bg-[#FFF9ED]">
                <div>
                  <span className="text-xs font-black uppercase tracking-widest text-[#B85C36] block mb-1">
                    {isEn ? astrologer.titleEn : astrologer.titleTa}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#21080F]">
                    {isEn ? astrologer.nameEn : astrologer.nameTa}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D6A64C] font-black mt-1">
                    {isEn ? astrologer.roleEn : astrologer.roleTa}
                  </p>

                  <p className="mt-4 text-[#3B1018]/85 text-xs sm:text-sm leading-relaxed font-sans">
                    {isEn ? astrologer.descEn : astrologer.descTa}
                  </p>

                  {/* Trust Badges */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {(isEn ? astrologer.badgesEn : astrologer.badgesTa).map((badge, bIdx) => (
                      <span
                        key={bIdx}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8F0DF] border border-[#D6A64C]/60 text-[#21080F] text-xs font-bold"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#B85C36]" />
                        <span>{badge}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direct Action Link */}
                <div className="pt-4 border-t border-[#D6A64C]/30 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-xs font-bold text-[#3B1018]">
                    {isEn ? "Direct Personal Consultation Available" : "நேரடி ஆலோசனை உண்டு"}
                  </span>
                  <a
                    href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                      `Vanakkam, I would like to consult with ${astrologer.nameEn} at Sri Agathiya Maha Siva Nadi Jothida Nilayam.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="luxury-gold-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-black shadow-md w-full sm:w-auto justify-center"
                  >
                    <MessageCircle className="w-4 h-4 fill-current text-[#21080F]" />
                    <span>{isEn ? "WhatsApp Guruji" : "வாட்ஸ்அப்பில் பேசுக"}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Library Photo Mosaic Strip */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-[#FFF9ED] border-2 border-[#D6A64C]/70 shadow-xl">
          <div className="text-center mb-6">
            <h4 className="font-display text-xl sm:text-2xl font-bold text-[#21080F]">
              {isEn ? "Authentic Ancient Palm-Leaf Library at North Madavilagam" : "எங்கள் பூர்வீக ஓலைச்சுவடி நூலகம்"}
            </h4>
            <p className="text-xs sm:text-sm text-[#3B1018]/85 mt-1 font-sans">
              {isEn
                ? "Preserving thousands of sacred Agathiya Nadi manuscripts under temple sanctity"
                : "வைத்தீஸ்வரன்கோயில் சன்னதி அருகில் பாதுகாக்கப்படும் புனித மூல ஓலைச்சுவடிகள்"}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="relative h-40 sm:h-48 rounded-2xl overflow-hidden border-2 border-[#D6A64C]/50 shadow-md">
              <Image
                src="/images/astrologer-holding-bundle.jpeg"
                alt="Palm leaf grantha bundle"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative h-40 sm:h-48 rounded-2xl overflow-hidden border-2 border-[#D6A64C]/50 shadow-md">
              <Image
                src="/images/astrologer-library.jpeg"
                alt="Palm leaf library racks"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative h-40 sm:h-48 rounded-2xl overflow-hidden border-2 border-[#D6A64C]/50 shadow-md">
              <Image
                src="/images/palm-leaf-study.jpeg"
                alt="Palm leaf reading under deeparadhana"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative h-40 sm:h-48 rounded-2xl overflow-hidden border-2 border-[#D6A64C]/50 shadow-md">
              <Image
                src="/images/astrologer-temple-mandapam.jpeg"
                alt="Temple mandapam presence"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
