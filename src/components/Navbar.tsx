"use client";

import { localizedText } from "@/utils/localization";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Globe, Menu, X, ArrowRight } from "lucide-react";
import { useLanguage, SUPPORTED_LANGUAGES } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function Navbar() {
  const { language, setLanguage } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const isEn = language !== "ta";

  const navLinks = [
    { href: "/", labelEn: "Home", labelTa: "முகப்பு" },
    { href: "/about", labelEn: "About", labelTa: "எங்களை பற்றி" },
    { href: "/services", labelEn: "Services", labelTa: "சேவைகள்" },
    { href: "/12-kandams", labelEn: "Nadi Readings", labelTa: "12 காண்டங்கள்" },
    { href: "/#testimonials", labelEn: "Testimonials", labelTa: "நற்சான்றுகள்" },
    { href: "/gallery", labelEn: "Gallery", labelTa: "புகைப்படங்கள்" },
    { href: "/blog", labelEn: "Blog", labelTa: "கட்டுரைகள்" },
    { href: "/contact", labelEn: "Contact", labelTa: "தொடர்பு" },
  ];

  return (
    <header className="w-full z-50 sticky top-0 shadow-sm font-body">
      {/* 1. Reference Style Top Strip: Dark Wine (#321019) */}
      <div className="bg-[#321019] text-[#FFF5E6] text-xs py-2 px-4 sm:px-8 border-b border-[#D99A32]/30">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3 lg:justify-between">
          {/* Left: Ancient Wisdom • Timeless Guidance */}
          <div className="hidden lg:flex min-w-0 items-center gap-2 text-[11px] sm:text-xs">
            <span className="text-[#D99A32] text-sm">🪷</span>
            <span className="font-medium text-[#F2DFC0] truncate">
              {localizedText(language, "Ancient Wisdom • Timeless Guidance", "பழங்கால ஞானம் • காலத்தால் அழியாத வழிகாட்டுதல்")}
            </span>
            <span className="hidden xl:inline text-[#D99A32]/50">•</span>
            <span className="hidden xl:inline truncate text-[#FFF5E6]/80 text-[11px]">
              {CLIENT_DATA.centerNameEn} — Vaitheeswarankoil
            </span>
          </div>

          {/* Right: Phone Number & Mini Quick Action */}
          <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 sm:gap-x-4 text-[11px] sm:text-xs font-bold whitespace-nowrap">
            <a
              href={`tel:${CLIENT_DATA.primaryPhone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 text-[#F2DFC0] hover:text-[#D99A32] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D99A32]" />
              <span>{CLIENT_DATA.primaryPhone}</span>
            </a>
            <a
              href={`tel:${CLIENT_DATA.secondaryPhone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 text-[#F2DFC0] hover:text-[#D99A32] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#D99A32]" />
              <span>{CLIENT_DATA.secondaryPhone}</span>
            </a>
            <Link
              href="/online-reading"
              className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#D99A32] text-[#4B101D] text-[11px] font-bold hover:bg-[#EBB152] transition-colors shadow-sm"
            >
              <span>{localizedText(language, "Book Consultation", "ஜோதிடம் பதிவு")}</span>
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
                {localizedText(language, "Nadi Astrology", "ஸ்ரீ அகத்திய மகா சிவ நாடி")}
              </span>
              <span className="hidden sm:block text-[10px] sm:text-[11px] text-[#6B4535] uppercase tracking-wider font-semibold truncate">
                {localizedText(language, "Know Your Destiny", "நாடி ஜோதிட நிலையம்")}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-6 text-[13px] font-semibold text-[#6B4535]">
            {navLinks.map((link) => {
              const targetPath = link.href.split("#")[0].replace(/\/$/, "") || "/";
              const currentPath = pathname.replace(/\/$/, "") || "/";
              const isActive = !link.href.includes("#") && (currentPath === targetPath || currentPath.startsWith(`${targetPath}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`site-nav-link group/nav relative py-1 ${isActive ? "is-active" : ""}`}
                >
                  <span>{localizedText(language, link.labelEn, link.labelTa)}</span>
                  <span aria-hidden="true" className="site-nav-link__underline" />
                </Link>
              );
            })}
          </div>

          {/* Language Switcher */}
          <div className="hidden lg:flex items-center shrink-0">
            <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D99A32]/60 bg-white hover:bg-[#F2DFC0]/40 text-xs font-bold text-[#4B101D] transition-colors">
              <Globe className="w-3.5 h-3.5 text-[#D99A32]" />
              <span className="sr-only">Language</span>
              <select aria-label="Language" value={language} onChange={(event) => setLanguage(event.target.value as typeof language)} className="max-w-[100px] bg-transparent outline-none cursor-pointer">
                {SUPPORTED_LANGUAGES.map(({ code, nativeName }) => <option key={code} value={code}>{nativeName}</option>)}
              </select>
            </label>

          </div>

          {/* Mobile Menu & Language Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <label className="flex items-center gap-1 px-2 py-1.5 rounded-full border border-[#D99A32] bg-white text-[11px] font-bold text-[#4B101D]">
              <Globe className="w-3 h-3 text-[#D99A32]" />
              <span className="sr-only">Language</span>
              <select aria-label="Language" value={language} onChange={(event) => setLanguage(event.target.value as typeof language)} className="max-w-[66px] bg-transparent outline-none cursor-pointer">
                {SUPPORTED_LANGUAGES.map(({ code, nativeName }) => <option key={code} value={code}>{nativeName}</option>)}
              </select>
            </label>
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
              const targetPath = link.href.split("#")[0].replace(/\/$/, "") || "/";
              const currentPath = pathname.replace(/\/$/, "") || "/";
              const isActive = !link.href.includes("#") && (currentPath === targetPath || currentPath.startsWith(`${targetPath}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`mobile-nav-link block px-3 py-2 rounded-lg text-xs font-bold transition-colors ${
                    isActive
                      ? "text-[#4B101D] bg-[#F2DFC0]/60 font-black"
                      : "text-[#6B4535] hover:text-[#4B101D] hover:bg-white"
                  }`}
                >
                  {localizedText(language, link.labelEn, link.labelTa)}
                </Link>
              );
            })}
            <div className="pt-2">
              <Link
                href="/online-reading"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-primary-burgundy w-full text-center py-2.5 px-4 block text-xs uppercase tracking-wider font-bold"
              >
                {localizedText(language, "Book Consultation", "நாடி ஜோதிடம் பார்க்க")}
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
