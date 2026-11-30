"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Scroll, Compass, Briefcase, Heart, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function ServicesSection() {
  const { language } = useLanguage();
  const isEn = language === "en";

  const services = [
    {
      titleEn: "Nadi Reading",
      titleTa: "நாடி சுவடி வாசிப்பு",
      descEn: "Ancient Palm Leaf Predictions recorded by Sage Agathiyar for your soul.",
      descTa: "அகத்தியர் அருளிய மூல ஓலைச்சுவடி மூலம் முக்கால பலாபலன்கள்.",
      icon: Scroll,
      href: "/12-kandams",
    },
    {
      titleEn: "Kundli Analysis",
      titleTa: "ஜாதக கணிப்பு & ஆய்வு",
      descEn: "Detailed Birth Chart Analysis aligning planetary positions with destiny.",
      descTa: "நவக்கிரக நிலைகளை ஆராய்ந்து துல்லியமான ஜாதக கணிப்பு.",
      icon: Compass,
      href: "/services",
    },
    {
      titleEn: "Career Guidance",
      titleTa: "தொழில் & உத்தியோகம்",
      descEn: "Build a Successful Career and financial prosperity with karmic timing.",
      descTa: "தொழில் மேன்மை, பதவி உயர்வு மற்றும் நிதி வளர்ச்சி வழிகாட்டுதல்.",
      icon: Briefcase,
      href: "/services",
    },
    {
      titleEn: "Marriage & Relationship",
      titleTa: "திருமணம் & குடும்பம்",
      descEn: "Harmony in Life, soulmate compatibility, and timely matrimonial yogam.",
      descTa: "சுமூக இல்லறம், மாங்கல்ய பொருத்தம் மற்றும் திருமணத் தடை நீங்குதல்.",
      icon: Heart,
      href: "/services",
    },
    {
      titleEn: "Health Astrology",
      titleTa: "ஆரோக்கிய ஜோதிடம்",
      descEn: "Wellness & Longevity remedies guided by Lord Vaidyanatha Swamy.",
      descTa: "தீராத உடல் உபாதைகள் நீங்கி ஆரோக்கியம் பெற அருளும் பரிகாரங்கள்.",
      icon: Sparkles,
      href: "/services",
    },
    {
      titleEn: "Remedial Solutions",
      titleTa: "சாந்தி & பரிகார பூஜை",
      descEn: "Holy Remedies, Shanthi Kandam karma cleansing at Vaitheeswarankoil.",
      descTa: "வைத்தீஸ்வரன்கோயில் திருத்தலத்தில் நடத்தப்படும் சிறப்பு பரிகாரங்கள்.",
      icon: ShieldCheck,
      href: "/12-kandams",
    },
  ];

  return (
    <section id="services" className="py-16 sm:py-24 bg-white font-body border-b border-[#D99A32]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Reference Gold Lotus Divider Asset */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#D99A32]" />
            <div className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 border border-[#D99A32]/40 shadow-sm">
              <Image
                src="/images/backgrounds/09_lotus_gold_divider.jpg"
                alt="Sacred Lotus Gold Divider"
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
            <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#D99A32]" />
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#4B101D]">
            {isEn ? "Our Nadi Astrology Services" : "எங்கள் நாடி ஜோதிட சேவைகள்"}
          </h2>
          
          <p className="mt-3 text-sm sm:text-base text-[#6B4535]">
            {isEn
              ? "Get accurate insights and life guidance from our expert astrologers"
              : "எங்கள் தலைமை நாடி ஜோதிடர்களிடமிருந்து துல்லியமான வழிகாட்டுதலைப் பெறுங்கள்"}
          </p>
        </div>

        {/* 6 Services Grid matching reference style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Link
                key={idx}
                href={item.href}
                className="card-ivory p-6 sm:p-7 flex flex-col justify-between group hover:-translate-y-1.5 transition-all"
              >
                <div>
                  {/* Gold Outline Icon Container */}
                  <div className="w-12 h-12 rounded-xl bg-[#FFF5E6] border border-[#D99A32]/50 flex items-center justify-center text-[#D99A32] mb-5 group-hover:bg-[#4B101D] group-hover:text-white group-hover:border-[#4B101D] transition-colors shadow-sm">
                    <Icon className="w-6 h-6 stroke-[1.75]" />
                  </div>

                  <h3 className="font-heading text-lg font-bold text-[#4B101D] group-hover:text-[#D99A32] transition-colors">
                    {isEn ? item.titleEn : item.titleTa}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-[#6B4535] leading-relaxed">
                    {isEn ? item.descEn : item.descTa}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-[#D99A32]/20 flex items-center justify-between text-xs font-bold text-[#4B101D] group-hover:text-[#D99A32]">
                  <span>{isEn ? "Learn More" : "விபரம் காண்க"}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
}
