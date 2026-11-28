"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Globe, MapPin, CheckCircle2, MessageCircle, Heart, Briefcase, ShieldCheck, ArrowRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { SERVICES_DETAILED, CLIENT_DATA } from "../../data/translations";

export default function ServicesContent() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="bg-warmIvory-100 min-h-screen">
      {/* 1. Page Header Banner */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-r from-[#1C0709] via-[#3E1418] to-[#1C0709] text-warmIvory-50 border-b-2 border-templeGold/50 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <Image
            src="/images/astrologer-temple-mandapam.jpeg"
            alt="Temple Mandapam"
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/50 border border-templeGold text-templeGold-bright text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles className="w-4 h-4 fill-current" />
            <span>{isEn ? "Vedic Consultations" : "ஆலோசனை சேவைகள்"}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-warmIvory-50">
            {isEn ? (
              <>
                Nadi Astrology{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright to-sacredSaffron-light">
                  Services & Consultation Modes
                </span>
              </>
            ) : (
              <>
                நாடி ஜோதிட{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright to-sacredSaffron-light">
                  சேவைகள் & ஆலோசனைகள்
                </span>
              </>
            )}
          </h1>
          <p className="mt-4 text-warmIvory-200 text-sm sm:text-base max-w-2xl mx-auto font-sans leading-relaxed">
            {isEn
              ? "Choose between worldwide online audio/video reading or visiting our ancestral center at North Madavilagam, Vaitheeswarankoil directly."
              : "உலகெங்கிலும் உள்ள பக்தர்கள் வாட்ஸ்அப் மூலம் எளிதாகப் பெறலாம் அல்லது வைத்தீஸ்வரன்கோயில் சன்னதிக்கு நேரில் வந்து பார்க்கலாம்."}
          </p>
        </div>
      </section>

      {/* 2. Services List */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {SERVICES_DETAILED.map((service, idx) => (
          <div
            key={service.id}
            className="warm-3d-card rounded-3xl p-6 sm:p-10 border-2 border-templeGold shadow-warm-gold grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            {/* Left Column: Details */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-templeMaroon text-templeGold-bright text-xs font-bold uppercase tracking-wider">
                <span>{isEn ? service.badgeEn : service.badgeTa}</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-templeMaroon">
                {isEn ? service.titleEn : service.titleTa}
              </h2>

              <p className="text-teakCharcoal-muted text-sm sm:text-base leading-relaxed font-sans">
                {isEn ? service.descEn : service.descTa}
              </p>

              {/* Feature Points */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-3">
                {(isEn ? service.featuresEn : service.featuresTa).map((feature, fIdx) => (
                  <div key={fIdx} className="flex items-start gap-2 text-xs sm:text-sm text-teakCharcoal">
                    <CheckCircle2 className="w-4 h-4 text-sacredSaffron shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: CTA Box */}
            <div className="lg:col-span-4 p-6 rounded-2xl bg-warmIvory-50 border border-templeGold/50 text-center space-y-4">
              <span className="text-[11px] font-black uppercase text-sacredSaffron-dark block">
                {isEn ? "Direct Access" : "நேரடி முன்பதிவு"}
              </span>
              <p className="font-display text-lg font-bold text-templeMaroon">
                {isEn ? "Consult Sri Ganesh Raja" : "ஸ்ரீ கணேஷ் ராஜாவிடம் ஆலோசனை"}
              </p>
              <p className="text-xs text-teakCharcoal-light">
                {isEn
                  ? "Available in Tamil, English, Telugu, Hindi, and Kannada."
                  : "தமிழ், ஆங்கிலம், தெலுங்கு, இந்தி, கன்னட மொழிகளில்."}
              </p>

              <div className="pt-2 flex flex-col gap-2.5">
                <a
                  href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                    `Vanakkam Guruji, I am interested in booking: ${service.titleEn}. Please guide me on submitting my details.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="warm-gold-btn w-full py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-black flex items-center justify-center gap-2 shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>{isEn ? "Book on WhatsApp" : "வாட்ஸ்அப் முன்பதிவு"}</span>
                </a>

                {service.id === "online-nadi" && (
                  <Link
                    href="/online-reading"
                    className="w-full py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider font-bold text-templeMaroon hover:bg-warmIvory-200 border border-templeGold/40 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <span>{isEn ? "Online Thumbprint Guide" : "கைரேகை அனுப்பும் வழிகாட்டி"}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
