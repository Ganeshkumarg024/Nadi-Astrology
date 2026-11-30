"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function BookingCTA() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <section className="py-16 sm:py-20 bg-[#4B101D] text-white font-body relative overflow-hidden border-t border-[#D99A32]/30">
      
      {/* Reference Maroon Gold Wave CTA Background Texture */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-30">
        <Image
          src="/images/backgrounds/20_maroon_gold_wave_cta_background.jpg"
          alt="Maroon Gold Wave CTA Background"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#4B101D]/75" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-4">
        
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFF5E6]">
          {isEn ? "Ready to Discover Your Destiny?" : "உங்கள் தலைவிதியை அறிய தயாரா?"}
        </h2>

        <p className="text-sm sm:text-base text-[#F2DFC0]/90 max-w-xl mx-auto">
          {isEn
            ? "Book your Nadi Astrology consultation today and get the clarity you deserve."
            : "உங்கள் பெருவிரல் ரேகையை சமர்ப்பித்து அகத்தியரின் தெய்வீக வாக்குகளை உடனே பெறுங்கள்."}
        </p>

        <div className="pt-4">
          <Link
            href="/online-reading"
            className="btn-antique-gold inline-flex items-center gap-2 px-8 py-3.5 text-xs sm:text-sm uppercase tracking-wider font-extrabold shadow-xl hover:scale-105 transition-transform"
          >
            <span>{isEn ? "Book Consultation" : "நாடி முன்பதிவு செய்ய"}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
