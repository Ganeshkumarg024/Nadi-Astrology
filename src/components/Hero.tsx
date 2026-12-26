"use client";

import { localizedText } from "@/utils/localization";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, ShieldCheck, Users, Star } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function Hero() {
  const { language } = useLanguage();


  return (
    <section id="home-hero" className="relative bg-[#FFF5E6] pt-12 pb-24 lg:pt-16 lg:pb-32 overflow-hidden font-body">
      
      {/* Full-Bleed Right-Side Visual Seamlessly Blending into Warm Ivory Left */}
      <div className="hero-artwork hidden lg:block absolute inset-y-0 right-0 w-[58%] z-0 pointer-events-none">
        <Image
          src="/images/backgrounds/02_palm_leaf_zodiac_hero_maroon.jpg"
          alt="Ancient Palm Leaf Manuscripts with Glowing Zodiac Wheel & Traditional Brass Deepam Lamps"
          fill
          priority
          sizes="60vw"
          className="object-cover object-center [filter:sepia(.12)_saturate(1.05)_contrast(1.04)_brightness(1.02)]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Subtitle, CTAs & Trust Metrics */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Eyebrow in Antique Gold */}
            <div className="inline-block">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#A86A18]">
                {localizedText(language, "DISCOVER YOUR DESTINY", "உங்கள் தலைவிதியை அறிய")}
              </span>
            </div>

            {/* Reference Large Playfair Display Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#4B101D] leading-[1.18] tracking-tight">
              {language === "en" ? "Vaitheeswaran Koil Nadi Jothidam" : language === "ta" ? "வைத்தீஸ்வரன் கோவில் நாடி ஜோதிடம்" : localizedText(language, "Through the Ancient Wisdom of Nadi Astrology", "")}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#6B4535] leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
              {language === "en" ? "Consult Sri Ganesh Raja for an Agathiya palm-leaf reading at North Madavilagam, Vaitheeswaran Koil, or book a phone or video consultation from home." : language === "ta" ? "ஸ்ரீ கணேஷ் ராஜாவிடம் அகத்தியர் ஓலைச்சுவடி நாடி ஜோதிடம் பார்க்க வைத்தீஸ்வரன் கோவில் வடக்கு மடவிளாகத்திற்கு நேரில் வரலாம். வெளியூரில் இருந்தால் தொலைபேசி அல்லது வீடியோ அழைப்புக்கு முன்பதிவு செய்யலாம்." : localizedText(language, "Discover Siva Nadi Jothidam and Agathiya palm-leaf readings in Vaitheeswaran Koil, with guidance from Sri Ganesh Raja.", "வைத்தீஸ்வரன்கோயில் தலைமை ஜோதிடர் ஸ்ரீ கணேஷ் ராஜா அவர்களின் நேரடி கைரேகை சுவடி வாசிப்பின் மூலம் உங்கள் முக்கால பலன்களையும் கர்ம வினைகளையும் அறியுங்கள்.")}
            </p>

            {/* Two Primary CTAs Side-by-Side */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/online-reading/"
                className="btn-primary-burgundy inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm uppercase tracking-wider font-bold w-full sm:w-auto"
              >
                <span>{localizedText(language, "Book a Consultation", "நாடி முன்பதிவு செய்ய")}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/12-kandams"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-[#D99A32] bg-white hover:bg-[#FFF5E6] text-[#4B101D] text-sm font-bold transition-all shadow-sm w-full sm:w-auto"
              >
                <div className="w-6 h-6 rounded-full bg-[#4B101D] text-white flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                </div>
                <span>{localizedText(language, "Explore 12 Kandams", "12 காண்டங்களை அறிய")}</span>
              </Link>
            </div>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-[#4B101D] font-bold">
              <a className="underline underline-offset-4 py-2" href={`tel:${CLIENT_DATA.primaryPhone.replace(/\s+/g, "")}`}>{language === "ta" ? "அழைக்க" : "Call"} {CLIENT_DATA.primaryPhone}</a>
              <a className="underline underline-offset-4 py-2" href={`https://wa.me/${CLIENT_DATA.whatsappNumber}`}>WhatsApp</a>
            </div>

            {/* 3 Trust Badges from Reference */}
            <div className="pt-6 border-t border-[#D99A32]/25 flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-10 text-left">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#FFF5E6] border border-[#D99A32] flex items-center justify-center text-[#D99A32] shadow-sm">
                  <ShieldCheck className="w-5 h-5 text-[#D99A32]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#4B101D]">100%</h4>
                  <p className="text-xs text-[#6B4535]">{localizedText(language, "Authentic Readings", "உண்மையான சுவடி")}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#FFF5E6] border border-[#D99A32] flex items-center justify-center text-[#D99A32] shadow-sm">
                  <Users className="w-5 h-5 text-[#D99A32]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#4B101D]">10K+</h4>
                  <p className="text-xs text-[#6B4535]">{localizedText(language, "Happy Clients", "நம்பிக்கை பெற்றோர்")}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#FFF5E6] border border-[#D99A32] flex items-center justify-center text-[#D99A32] shadow-sm">
                  <Star className="w-5 h-5 text-[#D99A32] fill-[#D99A32]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#4B101D]">25+ Years</h4>
                  <p className="text-xs text-[#6B4535]">{localizedText(language, "4th Gen Lineage", "4-ஆம் தலைமுறை")}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Mobile/Tablet Visual (Hidden on Desktop where Full-Bleed Right Visual is active) */}
          <div className="lg:hidden relative w-full h-[260px] sm:h-[320px] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/backgrounds/02_palm_leaf_zodiac_hero_maroon.jpg"
              alt="Ancient Palm Leaf Manuscripts with Glowing Zodiac Wheel & Traditional Brass Deepam Lamps"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>

        </div>
      </div>

      {/* Smooth Curved Gold-Trimmed Bottom Wave Divider */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-20">
        <svg
          className="relative block w-full h-[56px] sm:h-[84px]"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 58C360 104 1080 6 1440 52V96H0V58Z"
            fill="#FFF5E6"
          />
          <path
            d="M0 58C360 104 1080 6 1440 52"
            stroke="#D99A32"
            strokeWidth="3.5"
            strokeOpacity="0.75"
          />
        </svg>
      </div>

    </section>
  );
}
