"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, CheckCircle2, Star, ShieldCheck, Users } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function Hero() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <section className="relative bg-gradient-to-b from-[#FFF5E6] via-[#FFFBF2] to-[#FFF5E6] pt-12 pb-20 lg:pt-16 lg:pb-28 overflow-hidden font-body">
      
      {/* Decorative Subtle Background Glow */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] bg-[#D99A32]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-10 w-[400px] h-[400px] bg-[#F2DFC0]/40 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading, Subtitle, CTAs & Trust Metrics */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Eyebrow in Antique Gold */}
            <div className="inline-block">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#D99A32]">
                {isEn ? "DISCOVER YOUR DESTINY" : "உங்கள் தலைவிதியை அறிய"}
              </span>
            </div>

            {/* Reference Large Playfair Display Headline */}
            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[56px] font-bold text-[#4B101D] leading-[1.18] tracking-tight">
              {isEn ? (
                <>
                  Through the Ancient <br className="hidden sm:inline" />
                  Wisdom of Nadi Astrology
                </>
              ) : (
                <>
                  அகத்திய மாமுனிவரின் <br className="hidden sm:inline" />
                  பழங்கால மூல நாடி ஜோதிடம்
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#6B4535] leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal">
              {isEn
                ? "Unlock the secrets of your past, present and future with authentic Nadi Astrology guidance deciphered by Chief Astrologer Sri Ganesh Raja at Vaitheeswarankoil."
                : "வைத்தீஸ்வரன்கோயில் தலைமை ஜோதிடர் ஸ்ரீ கணேஷ் ராஜா அவர்களின் நேரடி கைரேகை சுவடி வாசிப்பின் மூலம் உங்கள் முக்கால பலன்களையும் கர்ம வினைகளையும் அறியுங்கள்."}
            </p>

            {/* Two Primary CTAs Side-by-Side */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/online-reading"
                className="btn-primary-burgundy inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm uppercase tracking-wider font-bold w-full sm:w-auto"
              >
                <span>{isEn ? "Book a Consultation" : "நாடி முன்பதிவு செய்ய"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/12-kandams"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-[#D99A32] bg-white hover:bg-[#FFF5E6] text-[#4B101D] text-sm font-bold transition-all shadow-sm w-full sm:w-auto"
              >
                <div className="w-6 h-6 rounded-full bg-[#4B101D] text-white flex items-center justify-center">
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                </div>
                <span>{isEn ? "Explore 12 Kandams" : "12 காண்டங்களை அறிய"}</span>
              </Link>
            </div>

            {/* 3 Trust Badges from Reference */}
            <div className="pt-6 border-t border-[#D99A32]/20 flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-10 text-left">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#FFF5E6] border border-[#D99A32] flex items-center justify-center text-[#D99A32]">
                  <ShieldCheck className="w-5 h-5 text-[#D99A32]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#4B101D]">100%</h4>
                  <p className="text-xs text-[#6B4535]">{isEn ? "Authentic Readings" : "உண்மையான சுவடி"}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#FFF5E6] border border-[#D99A32] flex items-center justify-center text-[#D99A32]">
                  <Users className="w-5 h-5 text-[#D99A32]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#4B101D]">10K+</h4>
                  <p className="text-xs text-[#6B4535]">{isEn ? "Happy Clients" : "நம்பிக்கை பெற்றோர்"}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-[#FFF5E6] border border-[#D99A32] flex items-center justify-center text-[#D99A32]">
                  <Star className="w-5 h-5 text-[#D99A32] fill-[#D99A32]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#4B101D]">25+ Years</h4>
                  <p className="text-xs text-[#6B4535]">{isEn ? "4th Gen Experience" : "4-ஆம் தலைமுறை"}</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Reference Palm-Leaf Manuscripts, Brass Deepams & Glowing Zodiac */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Glowing Golden Zodiac Wheel Backdrop */}
            <div className="relative w-full max-w-[460px] aspect-square flex items-center justify-center">
              
              {/* Outer Golden Cosmic Mandala Ring */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#D99A32]/50 animate-[spin_120s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-[#D99A32]/30" />
              <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-[#D99A32]/20 via-[#F2DFC0]/40 to-transparent blur-xl" />

              {/* Composition Card: Real Palm-Leaf Manuscripts + Brass Kuthuvilakku Lamps */}
              <div className="relative z-10 w-full h-[360px] sm:h-[420px] rounded-3xl overflow-hidden border-2 border-[#D99A32]/60 shadow-2xl bg-white group">
                <Image
                  src="/images/astrologer-holding-bundle.jpeg"
                  alt="Ancient Palm-Leaf Manuscripts (Olai Chuvadi) and Sacred Brass Lamps"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#321019]/80 via-transparent to-transparent" />
                
                {/* Floating Inscription Badge */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-[#FFF5E6]/95 backdrop-blur-md border border-[#D99A32]/50 shadow-lg text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-[#D99A32]">📜</span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#4B101D]">
                      {isEn ? "Ancestral Palm-Leaf Grantham" : "பூர்வீக மூல ஓலைச்சுவடிகள்"}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#6B4535] mt-0.5">
                    {isEn ? "Preserved under sacred lamp rituals at North Madavilagam" : "வடக்கு மடவிளாக சன்னதியில் பாதுகாக்கப்படும் சுவடிகள்"}
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* Decorative Wave Curved Bottom Divider */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none">
        <svg
          className="relative block w-full h-8 sm:h-12 text-white"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,121.31,201.32,112.5,243.68,107.24,284.14,88.42,321.39,56.44Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

    </section>
  );
}
