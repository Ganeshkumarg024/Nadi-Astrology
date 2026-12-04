"use client";

import { localizedText } from "@/utils/localization";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Video, MapPin, ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function ConsultationOptions() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const options = [
    {
      titleEn: "Phone Consultation",
      titleTa: "தொலைபேசி ஆலோசனை",
      descEn: "Speak directly with our astrologer",
      descTa: "தலைமை ஜோதிடரிடம் நேரடியாக போனில் பேச",
      icon: Phone,
      action: `tel:${CLIENT_DATA.primaryPhone.replace(/\s+/g, "")}`,
    },
    {
      titleEn: "Video Consultation",
      titleTa: "வீடியோ அழைப்பு",
      descEn: "Get guidance from anywhere",
      descTa: "உலகெங்கிலும் இருந்து நேரலை வீடியோ தரிசனம்",
      icon: Video,
      action: "/online-reading",
    },
    {
      titleEn: "In-Person Consultation",
      titleTa: "நேரடி தரிசனம்",
      descEn: "Visit our sacred center at Vaitheeswarankoil",
      descTa: "வைத்தீஸ்வரன்கோயில் சன்னதிக்கு நேரில் வர",
      icon: MapPin,
      action: "/contact",
    },
  ];

  return (
    <section id="consultation-options" className="py-16 sm:py-24 bg-[#FFF5E6] font-body border-b border-[#D99A32]/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Reference Exact Temple Gopuram Image Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-3xl overflow-hidden border-2 border-[#D99A32]/60 shadow-xl bg-[#FFF5E6] group">
              <Image
                src="/images/vaitheeswaran-kovil-west-gopuram.jpg"
                alt="West inner gopuram at Vaitheeswaran Koil"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover object-[center_18%] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#321019]/70 via-transparent to-transparent" />
              
              {/* Bottom Badge */}
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-[#D99A32]/50 text-center shadow-md">
                <span className="text-xs font-bold text-[#4B101D] uppercase tracking-wider block">
                  {localizedText(language, "Vaitheeswaran Koil Sacred Sanctum", "வைத்தீஸ்வரன்கோயில் புண்ணிய திருத்தலம்")}
                </span>
                <span className="text-[10px] text-[#6B4535] mt-0.5 block">
                  {localizedText(language, "Lord Vaidyanatha Swamy & Thaiyalnayaki Ambal", "ஸ்ரீ வைத்தியநாத சுவாமி & தையல்நாயகி அம்பாள்")}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Title, 3 Option Cards & Book Now Button */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#4B101D]">
                {localizedText(language, "Consultation Options", "ஆலோசனை பெறும் வழிகள்")}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#6B4535]">
                {localizedText(language, "Choose your preferred way to get guidance", "உங்களுக்கு விருப்பமான முறையில் ஜோதிட ஆலோசனையைத் தேர்ந்தெடுங்கள்")}
              </p>
            </div>

            {/* 3 Horizontal Mode Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {options.map((opt, idx) => {
                const Icon = opt.icon;
                return opt.action.startsWith("/") ? <Link
                    key={idx}
                    href={opt.action}
                    className="card-ivory p-5 text-center flex flex-col items-center justify-between group hover:-translate-y-1 transition-all"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#FFF5E6] border border-[#D99A32]/40 flex items-center justify-center text-[#4B101D] mb-3 group-hover:bg-[#4B101D] group-hover:text-white transition-colors shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="font-heading text-sm font-bold text-[#4B101D]">
                      {localizedText(language, opt.titleEn, opt.titleTa)}
                    </h3>

                    <p className="mt-1 text-[11px] text-[#6B4535] leading-snug">
                      {localizedText(language, opt.descEn, opt.descTa)}
                    </p>
                  </Link> : <a
                    key={idx}
                    href={opt.action}
                    className="card-ivory p-5 text-center flex flex-col items-center justify-between group hover:-translate-y-1 transition-all"
                  >
                    <div className="w-11 h-11 rounded-full bg-[#FFF5E6] border border-[#D99A32]/40 flex items-center justify-center text-[#4B101D] mb-3 group-hover:bg-[#4B101D] group-hover:text-white transition-colors shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading text-sm font-bold text-[#4B101D]">{localizedText(language, opt.titleEn, opt.titleTa)}</h3>
                    <p className="mt-1 text-[11px] text-[#6B4535] leading-snug">{localizedText(language, opt.descEn, opt.descTa)}</p>
                  </a>;
              })}
            </div>

            {/* Book Now Button matching Reference */}
            <div className="pt-2 text-center sm:text-left">
              <Link
                href="/online-reading"
                className="btn-primary-burgundy inline-flex items-center gap-2 px-8 py-3 text-xs uppercase tracking-wider font-bold shadow-md"
              >
                <span>{localizedText(language, "Book Now", "இப்போதே பதிவு செய்ய")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
