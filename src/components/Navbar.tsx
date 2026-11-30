"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Globe, Menu, X, ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isEn = language === "en";

  const navLinks = [
    { href: "/", labelEn: "Home", labelTa: "முகப்பு" },
    { href: "/about", labelEn: "About", labelTa: "எங்களை பற்றி" },
    { href: "/services", labelEn: "Services", labelTa: "சேவைகள்" },
    { href: "/12-kandams", labelEn: "Nadi Readings", labelTa: "12 காண்டங்கள்" },
    { href: "/online-reading", labelEn: "Online Reading", labelTa: "ஆன்லைன் நாடி" },
    { href: "/#testimonials", labelEn: "Testimonials", labelTa: "நற்சான்றுகள்" },
    { href: "/contact", labelEn: "Contact", labelTa: "தொடர்பு" },
  ];

  return (
    <header className="w-full z-50 sticky top-0 shadow-sm font-body">
      {/* 1. Reference Style Top Strip: Dark Wine (#321019) */}
      <div className="bg-[#321019] text-[#FFF5E6] text-xs py-2 px-4 sm:px-8 border-b border-[#D99A32]/30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left: Ancient Wisdom • Timeless Guidance */}
          <div className="flex items-center gap-2 text-[11px] sm:text-xs">
            <span className="text-[#D99A32] text-sm">🪷</span>
            <span className="font-medium text-[#F2DFC0]">
              {isEn ? "Ancient Wisdom • Timeless Guidance" : "பழங்கால ஞானம் • காலத்தால் அழியாத வழிகாட்டுதல்"}
            </span>
            <span className="hidden md:inline text-[#D99A32]/50">•</span>
            <span className="hidden md:inline text-[#FFF5E6]/80 text-[11px]">
              {CLIENT_DATA.centerNameEn} — Vaitheeswarankoil
            </span>
          </div>

          {/* Right: Phone Number & Mini Quick Action */}
          <div className="flex items-center gap-4 text-xs font-bold shrink-0">
            <a
              href={`tel:${CLIENT_DATA.primaryPhone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 text-[#F2DFC0] hover:text-[#D99A32] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D99A32]" />
              <span>{CLIENT_DATA.primaryPhone}</span>
            </a>
            <Link
              href="/online-reading"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#D99A32] text-[#4B101D] text-[11px] font-bold hover:bg-[#EBB152] transition-colors shadow-sm"
            >
              <span>{isEn ? "Book Consultation" : "ஜோதிடம் பதிவு"}</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>

      {/* 2. Main Navbar: Warm Ivory (#FFF5E6) */}
      <div className="px-4 sm:px-8 py-3 bg-[#FFF5E6] border-b border-[#D99A32]/25 shadow-sm">
        <nav className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
          
          {/* Reference Logo: Lotus Emblem + Brand Name */}
          <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0 flex-1 lg:flex-initial">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#D99A32] bg-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform text-[#D99A32] shrink-0">
              <span className="text-lg sm:text-xl">🪷</span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-heading text-base sm:text-xl font-bold tracking-tight text-[#4B101D] leading-tight group-hover:text-[#D99A32] transition-colors truncate">
                {isEn ? "Nadi Astrology" : "ஸ்ரீ அகத்திய மகா சிவ நாடி"}
              </span>
              <span className="hidden sm:block text-[10px] sm:text-[11px] text-[#6B4535] uppercase tracking-wider font-semibold truncate">
                {isEn ? "Know Your Destiny • Vaitheeswarankoil" : "நாடி ஜோதிட நிலையம் • வைத்தீஸ்வரன்கோயில்"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6 text-[13px] font-semibold text-[#6B4535]">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`transition-colors relative py-1 ${
                    isActive
                      ? "text-[#4B101D] font-bold"
                      : "text-[#6B4535] hover:text-[#4B101D]"
                  }`}
                >
                  <span>{isEn ? link.labelEn : link.labelTa}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4B101D] rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Language Switcher & Highlighted Book Consultation Button */}
          <div className="hidden sm:flex items-center space-x-3 shrink-0">
            {/* Language Toggle Pill */}
            <button
              onClick={toggleLanguage}
              type="button"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D99A32]/60 bg-white hover:bg-[#F2DFC0]/40 text-xs font-bold text-[#4B101D] transition-colors"
              title={isEn ? "Switch to Tamil (தமிழ்)" : "Switch to English"}
            >
              <Globe className="w-3.5 h-3.5 text-[#D99A32]" />
              <span>{isEn ? "தமிழ்" : "English"}</span>
            </button>

            {/* Reference Highlighted Book Consultation Button */}
            <Link
              href="/online-reading"
              className="btn-primary-burgundy inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider shadow-md"
            >
              <span>{isEn ? "Book Consultation" : "நாடி முன்பதிவு"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu & Language Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              type="button"
              className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-[#D99A32] bg-white text-[11px] font-bold text-[#4B101D]"
            >
              <span>{isEn ? "தமிழ்" : "EN"}</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#4B101D] hover:bg-[#F2DFC0]/50 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-[#D99A32]/30 space-y-1 bg-[#FFF5E6]">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
                    isActive
                      ? "text-[#4B101D] bg-[#F2DFC0]/60 font-black"
                      : "text-[#6B4535] hover:text-[#4B101D] hover:bg-white"
                  }`}
                >
                  {isEn ? link.labelEn : link.labelTa}
                </Link>
              );
            })}
            <div className="pt-2">
              <Link
                href="/online-reading"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary-burgundy w-full text-center py-2.5 px-4 block text-xs uppercase tracking-wider font-bold"
              >
                {isEn ? "Book Consultation" : "நாடி ஜோதிடம் பார்க்க"}
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
