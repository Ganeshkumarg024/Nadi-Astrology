"use client";

import { localizedText } from "@/utils/localization";

import React, { useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function TestimonialsSection() {
  const { language } = useLanguage();
  const isEn = language !== "ta";
  const [reviewStart, setReviewStart] = useState(0);

  const reviews = [
    {
      name: "Priya S",
      location: "Chennai, India",
      quoteEn: "Very accurate predictions and helpful guidance. Truly blessed by Sage Agathiyar's words.",
      quoteTa: "மிகவும் துல்லியமான பலன்கள் மற்றும் பயனுள்ள வழிகாட்டுதல். அகத்தியரின் அருள் கிடைத்தது.",
      rating: 5,
      avatar: "👩",
    },
    {
      name: "Ramesh K",
      location: "Bengaluru, India",
      quoteEn: "A life-changing experience. Highly recommended for genuine Nadi Astrology and peaceful remedies.",
      quoteTa: "வாழ்க்கையையே மாற்றிய உன்னத அனுபவம். உண்மையான நாடி ஜோதிடத்திற்கு சிறந்த இடம்.",
      rating: 5,
      avatar: "👨",
    },
    {
      name: "Deepa M",
      location: "Singapore",
      quoteEn: "Professional and trustworthy service. Online audio consultation was crystal clear. Thank you!",
      quoteTa: "நம்பகமான மற்றும் பாரம்பரிய சேவை. ஆன்லைன் ஆடியோ ஆலோசனை மிகவும் பயனுள்ளதாக இருந்தது.",
      rating: 5,
      avatar: "👩",
    },
  ];

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-[#FFF5E6] font-body border-b border-[#D99A32]/25 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Om Symbol */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 mb-2 text-[#D99A32]">
            <span className="h-[1px] w-8 bg-[#D99A32]/40" />
            <span className="text-lg">ॐ</span>
            <span className="h-[1px] w-8 bg-[#D99A32]/40" />
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#4B101D]">
            {localizedText(language, "What Our Clients Say", "பக்தர்களின் நற்சான்றுகள்")}
          </h2>
          
          <p className="mt-2 text-sm sm:text-base text-[#6B4535]">
            {localizedText(language, "Real Stories. Real Guidance.", "உண்மையான பக்தர்களின் வாழ்க்கை அனுபவங்கள்")}
          </p>
        </div>

        {/* Testimonials with Navigation Arrows matching Reference */}
        <div className="relative flex items-center justify-center gap-4">
          
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={() => setReviewStart((current) => (current + reviews.length - 1) % reviews.length)}
            className="w-10 h-10 rounded-full border border-[#D99A32]/40 bg-white hover:bg-[#D99A32] hover:text-white text-[#4B101D] flex items-center justify-center shadow-sm shrink-0 transition-colors hidden sm:flex"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* 3 Review Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {reviews.map((_, position) => {
              const idx = (reviewStart + position) % reviews.length;
              const item = reviews[idx];
              return (
              <div
                key={idx}
                className="card-ivory p-6 bg-white flex flex-col justify-between text-left group hover:-translate-y-1 transition-all"
              >
                <div>
                  {/* Quote */}
                  <p className="text-xs sm:text-sm text-[#6B4535] leading-relaxed italic mb-6">
                    &ldquo;{localizedText(language, item.quoteEn, item.quoteTa)}&rdquo;
                  </p>
                </div>

                {/* Reviewer Details with Circular Monogram Avatar */}
                <div className="pt-4 border-t border-[#D99A32]/20 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#4B101D] border-2 border-[#D99A32] flex items-center justify-center text-xs font-heading font-bold text-[#D99A32] shrink-0">
                    {item.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
                  </div>
                  
                  <div>
                    <h4 className="font-heading text-sm font-bold text-[#4B101D]">
                      {item.name}
                    </h4>
                    
                    {/* 5 Gold Stars */}
                    <div className="flex text-[#D99A32] mt-0.5">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-[#D99A32] text-[#D99A32]" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );})}
          </div>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={() => setReviewStart((current) => (current + 1) % reviews.length)}
            className="w-10 h-10 rounded-full border border-[#D99A32]/40 bg-white hover:bg-[#D99A32] hover:text-white text-[#4B101D] flex items-center justify-center shadow-sm shrink-0 transition-colors hidden sm:flex"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

        </div>

      </div>
    </section>
  );
}
