"use client";

import { localizedText } from "@/utils/localization";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageCircle, Youtube, Facebook, Instagram } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function Footer() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  return (
    <footer className="bg-[#321019] text-[#FFF5E6] font-body border-t border-[#D99A32]/30 relative overflow-hidden">
      
      {/* Background Celestial Texture from Reference Assets */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/backgrounds/07_dark_celestial_burgundy_texture.jpg"
          alt="Dark Celestial Burgundy Texture"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#240008]/80 via-[#321019]/72 to-[#240008]/82" />
      </div>

      {/* Main Footer Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Column 1: Brand & Logo */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border border-[#D99A32] bg-[#4B101D] flex items-center justify-center text-[#D99A32] text-xl shadow-sm">
                🪷
              </div>
              <div className="flex flex-col">
                <span className="font-heading text-lg font-bold text-[#FFF5E6]">
                  {localizedText(language, "Nadi Astrology", "ஸ்ரீ அகத்திய மகா சிவ நாடி")}
                </span>
                <span className="text-[10px] text-[#D99A32] uppercase tracking-wider font-semibold">
                  {localizedText(language, "Know Your Destiny", "நாடி ஜோதிட நிலையம்")}
                </span>
              </div>
            </Link>

            <p className="text-xs text-[#F2DFC0]/80 leading-relaxed max-w-sm">
              {localizedText(language, "Preserving authentic palm-leaf manuscripts inscribed by Sage Agathiyar in Vaitheeswarankoil. Providing worldwide personal audio, video, and in-person consultations.", "அகத்தியர் பெருமான் அருளிய ஞான ஓலைச்சுவடிகளை போற்றிப் பாதுகாத்து, உலக மக்களுக்கு வழிகாட்டும் உன்னத ஆன்மீக பீடம்.")}
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2 text-[#F2DFC0]">
              <a
                href={`https://wa.me/${CLIENT_DATA.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#D99A32]/40 bg-[#4B101D] flex items-center justify-center hover:bg-[#D99A32] hover:text-[#321019] transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#D99A32]/40 bg-[#4B101D] flex items-center justify-center hover:bg-[#D99A32] hover:text-[#321019] transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#D99A32]/40 bg-[#4B101D] flex items-center justify-center hover:bg-[#D99A32] hover:text-[#321019] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/ganeshraja6417/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-[#D99A32]/40 bg-[#4B101D] flex items-center justify-center hover:bg-[#D99A32] hover:text-[#321019] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-heading text-sm font-bold text-[#D99A32] uppercase tracking-wider">
              {localizedText(language, "Quick Links", "பக்கங்கள்")}
            </h4>
            <ul className="space-y-2 text-xs text-[#F2DFC0]/90">
              <li>
                <Link href="/" className="hover:text-[#D99A32] transition-colors">
                  {localizedText(language, "Home", "முகப்பு")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#D99A32] transition-colors">
                  {localizedText(language, "About Us", "எங்களை பற்றி")}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#D99A32] transition-colors">
                  {localizedText(language, "Services", "சேவைகள்")}
                </Link>
              </li>
              <li>
                <Link href="/12-kandams" className="hover:text-[#D99A32] transition-colors">
                  {localizedText(language, "12 Kandams", "12 காண்டங்கள்")}
                </Link>
              </li>
              <li>
                <Link href="/online-reading" className="hover:text-[#D99A32] transition-colors">
                  {localizedText(language, "Online Reading", "ஆன்லைன் நாடி")}
                </Link>
              </li>
              <li>
                <Link href="/vaitheeswaran-koil-siva-nadi-jothidam" className="hover:text-[#D99A32] transition-colors">
                  Siva Nadi in Vaitheeswaran Koil
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D99A32] transition-colors">
                  {localizedText(language, "Contact", "தொடர்பு")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-sm font-bold text-[#D99A32] uppercase tracking-wider">
              {localizedText(language, "Our Services", "எங்கள் சேவைகள்")}
            </h4>
            <ul className="space-y-2 text-xs text-[#F2DFC0]/90">
              <li>
                <Link href="/12-kandams" className="hover:text-[#D99A32] transition-colors">
                  {localizedText(language, "Nadi Reading (Olai Chuvadi)", "ஓலைச்சுவடி வாசிப்பு")}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#D99A32] transition-colors">
                  {localizedText(language, "Kundli & Horoscope Analysis", "ஜாதக கணிப்பு")}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#D99A32] transition-colors">
                  {localizedText(language, "Career & Business Nadi", "தொழில் & உத்தியோகம்")}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#D99A32] transition-colors">
                  {localizedText(language, "Marriage & Compatibility", "திருமண பொருத்தம்")}
                </Link>
              </li>
              <li>
                <Link href="/12-kandams" className="hover:text-[#D99A32] transition-colors">
                  {localizedText(language, "Shanthi Kandam (Remedies)", "சாந்தி காண்ட பரிகாரம்")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-heading text-sm font-bold text-[#D99A32] uppercase tracking-wider">
              {localizedText(language, "Contact Us", "முகவரி & தொடர்பு")}
            </h4>
            
            <div className="space-y-2.5 text-xs text-[#F2DFC0]/90">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#D99A32] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  No. 18/26 A, North Madavilagam, Vaitheeswarankoil, Tamil Nadu – 609117
                </span>
              </div>

              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-[#D99A32] shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-1">
                  <a href={`tel:${CLIENT_DATA.primaryPhone.replace(/\s+/g, "")}`} className="hover:text-[#D99A32]">
                    {CLIENT_DATA.primaryPhone}
                  </a>
                  <a href={`tel:${CLIENT_DATA.secondaryPhone.replace(/\s+/g, "")}`} className="hover:text-[#D99A32]">
                    {CLIENT_DATA.secondaryPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#D99A32] shrink-0" />
                <a href={`mailto:${CLIENT_DATA.email}`} className="hover:text-[#D99A32]">
                  {CLIENT_DATA.email}
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${CLIENT_DATA.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-[11px] uppercase tracking-wider transition-colors shadow-sm"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Guruji</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#240A11] py-4 px-4 border-t border-[#D99A32]/20 text-[11px] text-[#F2DFC0]/70 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            © {new Date().getFullYear()} Nadi Astrology. {CLIENT_DATA.centerNameEn}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[#D99A32] transition-colors">
              Privacy Policy
            </Link>
            <span>•</span>
            <Link href="/terms-and-conditions" className="hover:text-[#D99A32] transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>

    </footer>
  );
}
