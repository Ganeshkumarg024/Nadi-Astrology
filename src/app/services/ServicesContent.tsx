"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { SERVICES_DETAILED, CLIENT_DATA } from "../../data/translations";

export default function ServicesContent() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="bg-[#FFF5E6] min-h-screen font-body">
      {/* 1. Page Header Banner */}
      <section className="relative py-16 sm:py-24 bg-[#321019] text-[#FFF5E6] border-b border-[#D99A32]/30 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/backgrounds/21_temple_sunrise_background.jpg"
            alt="Temple Sunrise Background"
            fill
            priority
            className="object-cover object-center opacity-70"
          />
          <div className="page-banner-overlay absolute inset-0" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B101D] border border-[#D99A32] text-[#D99A32] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>{isEn ? "Vedic Consultations" : "ஆலோசனை சேவைகள்"}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFF5E6] drop-shadow-md">
            {isEn ? (
              <>
                Nadi Astrology Services & <br />
                <span className="text-[#D99A32]">Consultation Modes</span>
              </>
            ) : (
              <>
                நாடி ஜோதிட சேவைகள் & <br />
                <span className="text-[#D99A32]">ஆலோசனை வழிகாட்டி</span>
              </>
            )}
          </h1>
          <p className="mt-4 text-[#F2DFC0] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {isEn
              ? "Choose between worldwide online audio/video reading or visiting our ancestral center at North Madavilagam, Vaitheeswarankoil directly."
              : "உலகெங்கிலும் உள்ள பக்தர்கள் வாட்ஸ்அப் மூலம் எளிதாகப் பெறலாம் அல்லது வைத்தீஸ்வரன்கோயில் சன்னதிக்கு நேரில் வந்து பார்க்கலாம்."}
          </p>
        </div>
      </section>

      {/* 2. Services List */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {SERVICES_DETAILED.map((service, idx) => (
          <div
            key={service.id}
            className="card-ivory p-6 sm:p-8 bg-white flex flex-col md:flex-row items-center justify-between gap-8 group hover:-translate-y-1 transition-all"
          >
            <div className="space-y-3 flex-1">
              <span className="text-xs font-bold text-[#D99A32] uppercase tracking-wider">
                {isEn ? `Service 0${idx + 1}` : `சேவை 0${idx + 1}`}
              </span>
              <h3 className="font-heading text-2xl font-bold text-[#4B101D]">
                {isEn ? service.titleEn : service.titleTa}
              </h3>
              <p className="text-sm text-[#6B4535] leading-relaxed">
                {isEn ? service.descEn : service.descTa}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {(isEn ? service.featuresEn : service.featuresTa).map((highlight, hIdx) => (
                  <div key={hIdx} className="flex items-center gap-2 text-xs text-[#6B4535]">
                    <CheckCircle2 className="w-4 h-4 text-[#D99A32] shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Link
                href="/online-reading"
                className="btn-primary-burgundy px-6 py-3 text-xs uppercase tracking-wider font-bold text-center"
              >
                {isEn ? "Book Consultation" : "பதிவு செய்ய"}
              </Link>
              <a
                href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                  `Vanakkam Guruji, I would like to inquire about ${service.titleEn}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-gold px-5 py-3 text-xs uppercase tracking-wider font-bold inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
