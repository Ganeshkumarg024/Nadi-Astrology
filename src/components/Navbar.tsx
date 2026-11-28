"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Globe, Menu, X, Sparkles, MessageCircle, ShieldCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function Navbar() {
  const { language, toggleLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isEn = language === "en";

  const navLinks = [
    { href: "/", labelEn: "Home", labelTa: "முகப்பு" },
    { href: "/about", labelEn: "About Lineage", labelTa: "எங்கள் பரம்பரை" },
    { href: "/12-kandams", labelEn: "12 Kandams", labelTa: "12 காண்டங்கள்" },
    { href: "/services", labelEn: "Services", labelTa: "சேவைகள்" },
    { href: "/online-reading", labelEn: "Online Reading", labelTa: "ஆன்லைன் நாடி" },
    { href: "/gallery", labelEn: "Sanctum Gallery", labelTa: "புகைப்படங்கள்" },
    { href: "/contact", labelEn: "Contact & Visit", labelTa: "தொடர்பு & வழி" },
  ];

  return (
    <header className="w-full z-50 sticky top-0 shadow-lg">
      {/* 1. Slim Warm Sacred Top Bar (Centered, without உ) */}
      <div className="bg-gradient-to-r from-templeMaroon-dark via-[#3A0D12] to-templeMaroon-dark text-warmIvory-50 text-[11px] sm:text-xs py-1.5 px-3 sm:px-6 border-b border-templeGold/40 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center relative gap-1.5 sm:gap-2">
          {/* Centered Sacred Invocation (Without உ) */}
          <div className="flex items-center justify-center text-center gap-2 font-medium tracking-wide">
            <span className="text-templeGold-bright font-bold tracking-wider">Sri Murugan Thunai</span>
            <span className="hidden sm:inline text-templeGold/50">•</span>
            <span className="hidden sm:inline text-warmIvory-100 font-serif text-[11px] tracking-wide">
              {CLIENT_DATA.centerNameEn} — Vaitheeswarankoil
            </span>
          </div>

          {/* Contact Numbers (Right-aligned on Desktop) */}
          <div className="md:absolute md:right-0 flex items-center gap-2 sm:gap-3 font-bold text-[11px] sm:text-xs shrink-0">
            <a
              href={`tel:${CLIENT_DATA.primaryPhone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1 text-templeGold-bright hover:text-white transition-colors"
              title="Call Primary Line"
            >
              <Phone className="w-3 h-3 text-sacredSaffron-light" />
              <span>{CLIENT_DATA.primaryPhone}</span>
            </a>
            <span className="hidden sm:inline text-templeGold/40">|</span>
            <a
              href={`tel:${CLIENT_DATA.secondaryPhone.replace(/\s+/g, "")}`}
              className="hidden sm:flex items-center gap-1 text-warmIvory-200 hover:text-templeGold-bright transition-colors"
              title="Call Secondary Line"
            >
              <span>{CLIENT_DATA.secondaryPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Warm Welcoming Temple Navbar (Single-Row Desktop Architecture) */}
      <div className="px-3 sm:px-6 py-2.5 bg-warmIvory-50/98 backdrop-blur-md border-b-2 border-templeGold/40 shadow-md">
        <nav className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Brand Logo & Title */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border-2 border-templeGold bg-gradient-to-br from-templeMaroon to-templeMaroon-dark flex items-center justify-center shadow-warm-maroon group-hover:scale-105 transition-transform">
              <span className="font-display text-templeGold-bright font-bold text-lg">ௐ</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-templeMaroon text-sm sm:text-base font-bold tracking-tight leading-tight group-hover:text-sacredSaffron transition-colors">
                {isEn ? "Sri Agathiya Maha Siva" : "ஸ்ரீ அகத்திய மகா சிவ"}
              </span>
              <span className="text-[11px] text-teakCharcoal font-serif tracking-wider font-semibold">
                {isEn ? "Nadi Jothida Nilayam" : "நாடி ஜோதிட நிலையம்"}
              </span>
              <span className="text-[9px] text-sacredSaffron-dark font-black tracking-tight">
                {isEn ? "Vaitheeswarankoil • Sri Ganesh Raja" : "வைத்தீஸ்வரன்கோயில் • ஸ்ரீ கணேஷ் ராஜா"}
              </span>
            </div>
          </Link>

          {/* Single-Row Desktop Navigation Links (No wrapping!) */}
          <div className="hidden xl:flex items-center space-x-1 lg:space-x-1.5 text-[11px] font-extrabold uppercase tracking-wider text-teakCharcoal whitespace-nowrap">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-2.5 py-1.5 rounded-lg transition-all relative group ${
                    isActive
                      ? "text-templeMaroon font-black bg-templeGold/20"
                      : "text-teakCharcoal hover:text-sacredSaffron hover:bg-warmIvory-200/80"
                  }`}
                >
                  <span>{isEn ? link.labelEn : link.labelTa}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-templeGold to-sacredSaffron rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Language Switcher & Warm Gold CTA Button */}
          <div className="hidden sm:flex items-center space-x-2.5 shrink-0">
            {/* Bilingual Toggle Pill */}
            <button
              onClick={toggleLanguage}
              type="button"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-templeGold bg-warmIvory-100 hover:bg-warmIvory-200 text-xs font-bold text-templeMaroon transition-all shadow-sm"
              title={isEn ? "Switch to Tamil (தமிழ்)" : "Switch to English"}
            >
              <Globe className="w-3.5 h-3.5 text-sacredSaffron" />
              <span>{isEn ? "தமிழ்" : "English"}</span>
            </button>

            {/* Quick Consultation CTA */}
            <Link
              href="/online-reading"
              className="warm-gold-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs uppercase tracking-wider shadow-sm font-black"
            >
              <Sparkles className="w-3.5 h-3.5 fill-current text-templeMaroon" />
              <span>{isEn ? "Book Consultation" : "ஜோதிடம் பதிவு"}</span>
            </Link>
          </div>

          {/* Mobile Menu & Language Toggle */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              type="button"
              className="flex items-center gap-1 px-2.5 py-1 rounded-full border border-templeGold bg-warmIvory-100 text-[11px] font-bold text-templeMaroon"
            >
              <span>{isEn ? "தமிழ்" : "EN"}</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-templeMaroon hover:bg-warmIvory-200 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden mt-3 pt-3 border-t border-templeGold/30 space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
                    isActive
                      ? "text-templeMaroon bg-templeGold/20 font-black"
                      : "text-teakCharcoal hover:text-sacredSaffron hover:bg-warmIvory-200"
                  }`}
                >
                  {isEn ? link.labelEn : link.labelTa}
                </Link>
              );
            })}
            <div className="pt-2 flex flex-col gap-2">
              <Link
                href="/online-reading"
                onClick={() => setMobileMenuOpen(false)}
                className="warm-gold-btn w-full text-center py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider font-black"
              >
                {isEn ? "Book Consultation" : "நாடி ஜோதிடம் பார்க்க"}
              </Link>
              <a
                href={`https://wa.me/${CLIENT_DATA.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2 px-4 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {CLIENT_DATA.primaryPhone}</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
