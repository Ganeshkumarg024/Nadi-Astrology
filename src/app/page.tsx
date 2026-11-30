"use client";

import React from "react";
import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";
import AstrologersShowcase from "../components/AstrologersShowcase";
import WhyChooseUs from "../components/WhyChooseUs";
import SacredPathZodiac from "../components/SacredPathZodiac";
import ConsultationOptions from "../components/ConsultationOptions";
import TestimonialsSection from "../components/TestimonialsSection";
import BookingCTA from "../components/BookingCTA";
import ZodiacDriftBand from "../components/ZodiacDriftBand";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FFF5E6]">
      {/* 1. Reference Hero Section (Warm Ivory + Palm Leaf & Deepam Composition) */}
      <Hero />

      {/* 2. Our Nadi Astrology Services (6 Cards Grid) */}
      <ServicesSection />

      {/* 3. Meet Our Astrologers (Left Description + 2 Real Astrologer Cards) */}
      <AstrologersShowcase />

      {/* 4. Why Choose Us? (Full-width Deep Burgundy + 4 Gold Circular Icons) */}
      <WhyChooseUs />

      {/* 5. The Sacred Path of Your Destiny / 12 Kundams (12 Zodiac Grid + Sun Wheel) */}
      <SacredPathZodiac />

      {/* 6. Consultation Options (Left Temple Card + 3 Option Cards) */}
      <ConsultationOptions />

      {/* 7. What Our Clients Say (Testimonials Carousel) */}
      <TestimonialsSection />

      {/* 8. Ready to Discover Your Destiny? (Final Booking CTA) */}
      <BookingCTA />

      {/* A quiet zodiac interlude carries the celestial visual language into the footer. */}
      <ZodiacDriftBand />
    </div>
  );
}
