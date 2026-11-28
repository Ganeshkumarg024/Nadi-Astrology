"use client";

import React from "react";
import Image from "next/image";
import Hero from "../components/Hero";
import SacredBannersStrip from "../components/SacredBannersStrip";
import StatsCounterBar from "../components/StatsCounterBar";
import ZodiacWheel3D from "../components/ZodiacWheel3D";
import AstrologersShowcase from "../components/AstrologersShowcase";
import HowItWorks from "../components/HowItWorks";
import KandamsExplorer from "../components/KandamsExplorer";
import ConsultationComparison from "../components/ConsultationComparison";
import TestimonialsSection from "../components/TestimonialsSection";
import LocationTravel from "../components/LocationTravel";
import { Compass } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function HomePage() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F0DF]">
      {/* 1. Full-Bleed Deep Burgundy Hero Section with Custom Panoramic Astrologers & Gopuram Banner */}
      <Hero />

      {/* 2. Sacred Deities, Sage Agathiyar & Vaitheeswarankoil Temple Banner (Ivory Cream Section) */}
      <section id="deities">
        <SacredBannersStrip />
      </section>

      {/* 3. Key Metrics & Stats Floating Bar */}
      <StatsCounterBar />

      {/* 4. 3D Spinning Gold Zodiac Wheel Section with Lord Shiva Nataraja Cosmic Banner (Deep Burgundy Cinematic Section) */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-[#21080F] via-[#3B1018] to-[#21080F] text-[#FFF9ED] border-b-2 border-[#D6A64C]/50 relative overflow-hidden">
        {/* Lord Shiva Nataraja & Golden Cosmic Zodiac Background Banner */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <Image
            src="/images/shiva-nataraja-zodiac-banner.jpg"
            alt="Lord Shiva Nataraja and Cosmic Zodiac Wheel Banner"
            fill
            sizes="100vw"
            className="object-cover object-center opacity-30 scale-102"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#21080F]/95 via-[#3B1018]/85 to-[#21080F]/95" />
        </div>

        {/* Subtle spinning background watermark */}
        <ZodiacWheel3D mode="watermark" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 text-[#E8C77E] text-xs font-black uppercase tracking-wider mb-3 shadow-md border border-[#D6A64C]">
              <Compass className="w-4 h-4 text-[#D6A64C] animate-spin" />
              <span>
                {isEn ? "3D Vedic Astrology Showcase" : "3D வேத ஜோதிட ராசி மண்டலம்"}
              </span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-[#FFF9ED]">
              {isEn ? (
                <>
                  Interactive <span className="gold-metallic-text">3D Golden Zodiac Wheel</span>
                </>
              ) : (
                <>
                  சுழலும் பொன் <span className="gold-metallic-text">ராசி சக்கர மண்டலம்</span>
                </>
              )}
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-[#D6A64C] to-[#B85C36] mx-auto mt-4 rounded-full" />
            <p className="text-[#F8F0DF]/90 text-xs sm:text-sm md:text-base mt-4 font-sans max-w-2xl mx-auto leading-relaxed">
              {isEn
                ? "Rotate and inspect all 12 Rasis and their ruling deities as encoded in Sage Agathiyar's palm leaves. Click any coin to explore your planetary lord and destiny traits."
                : "அகத்திய முனிவர் அருளிய 12 ராசிகளின் அதிபதி, பஞ்சபூத தத்துவம் மற்றும் சிறப்பம்சங்களை 3D வடிவில் சுழற்றிப் பாருங்கள்."}
            </p>
          </div>

          <ZodiacWheel3D mode="interactive" />
        </div>
      </section>

      {/* 5. The Two Chief Astrologers Showcase (Ivory Cream & Crystal-Clear Portraits) */}
      <AstrologersShowcase />

      {/* 6. The Sacred 4-Step Timeline (Warm White Section) */}
      <HowItWorks />

      {/* 7. The 12 Sacred Kandams & Special Shanthi Kandam Explorer (Deep Burgundy Wipe) */}
      <KandamsExplorer />

      {/* 8. Consultation Modes Comparison (Warm White Section) */}
      <ConsultationComparison />

      {/* 9. Devotee Testimonials & Worldwide Trust Reviews (Ivory Cream Section) */}
      <TestimonialsSection />

      {/* 10. Location, Travel Directions & Google Map Embed (Deep Burgundy Section) */}
      <LocationTravel />
    </div>
  );
}
