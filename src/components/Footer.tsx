"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, Sparkles, MessageCircle, ShieldCheck } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function Footer() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <footer className="bg-gradient-to-b from-[#1E0507] via-[#2A080C] to-[#120304] text-warmIvory-50 border-t-2 border-templeGold/50">
      {/* Upper Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Invocation */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-templeGold-bright font-display font-bold text-lg">Sri Murugan Thunai</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-black text-warmIvory-50 leading-tight">
              {isEn ? CLIENT_DATA.centerNameEn : CLIENT_DATA.centerNameTa}
            </h3>

            <p className="text-sacredSaffron-light text-sm font-bold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-templeGold-bright shrink-0" />
              <span>
                {isEn ? `Chief Nadi Astrologer: Sri Ganesh Raja` : `தலைமை நாடி ஜோதிடர்: ஸ்ரீ கணேஷ் ராஜா`}
              </span>
            </p>

            <p className="text-xs sm:text-sm text-warmIvory-200/90 leading-relaxed max-w-md font-sans">
              {isEn
                ? "Preserving authentic palm-leaf manuscripts inscribed by Sage Agathiyar and the Saptharishis in Vaitheeswarankoil. Dedicated to serving seekers globally through authentic in-person and worldwide online audio/video consultations."
                : "அகத்தியர் பெருமான் மற்றும் சப்தரிஷிகள் அருளிய ஞான ஓலைச்சுவடிகளை போற்றிப் பாதுகாத்து, உலக மக்களுக்கு வழிகாட்டும் உன்னத ஆன்மீக பீடம். நேரடி மற்றும் ஆன்லைன் ஆலோசனை."}
            </p>

            <div className="pt-2 flex flex-col gap-2">
              <p className="flex items-center gap-2 text-templeGold-bright text-xs font-bold">
                <Clock className="w-4 h-4 text-sacredSaffron shrink-0" />
                <span>{isEn ? "Open Daily: 7:00 AM – 8:30 PM (IST)" : "தினமும்: காலை 7:00 – இரவு 8:30 வரை"}</span>
              </p>
              <p className="flex items-center gap-2 text-warmIvory-200 text-xs">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {isEn
                    ? "Consultations exclusively by Sri Ganesh Raja & Senior Master"
                    : "ஸ்ரீ கணேஷ் ராஜா மற்றும் மூத்த ஜோதிடரின் நேரடி சுவடி வாசிப்பு"}
                </span>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-display text-sm font-bold text-templeGold-bright uppercase tracking-wider border-b border-templeGold/30 pb-2">
              {isEn ? "Explore Pages" : "பக்கங்கள்"}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-medium text-warmIvory-100">
              <li>
                <Link href="/" className="hover:text-templeGold-bright transition-colors">
                  {isEn ? "Home / Sacred Sanctum" : "முகப்பு"}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-templeGold-bright transition-colors">
                  {isEn ? "About Us & Lineage Masters" : "எங்கள் பரம்பரை வரலாறு"}
                </Link>
              </li>
              <li>
                <Link href="/12-kandams" className="hover:text-templeGold-bright transition-colors">
                  {isEn ? "12 Kandams & Shanthi Pariharam" : "12 காண்டங்கள் & பரிகாரம்"}
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-templeGold-bright transition-colors">
                  {isEn ? "Consultation Services" : "ஆலோசனை சேவைகள்"}
                </Link>
              </li>
              <li>
                <Link href="/online-reading" className="hover:text-templeGold-bright transition-colors">
                  {isEn ? "Online Thumbprint Booking" : "ஆன்லைன் கைரேகை பதிவு"}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-templeGold-bright transition-colors">
                  {isEn ? "Sanctum & Palm-Leaf Gallery" : "ஓலைச்சுவடி புகைப்படங்கள்"}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-templeGold-bright transition-colors">
                  {isEn ? "Contact & Travel Route" : "தொடர்பு & வழித்தடம்"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-display text-sm font-bold text-templeGold-bright uppercase tracking-wider border-b border-templeGold/30 pb-2">
              {isEn ? "Vaitheeswarankoil Center" : "முகவரி & தொடர்பு"}
            </h4>

            <div className="space-y-3 text-xs sm:text-sm text-warmIvory-100">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sacredSaffron-light shrink-0 mt-1" />
                <span className="leading-relaxed">
                  {isEn ? CLIENT_DATA.addressEn : CLIENT_DATA.addressTa}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-templeGold-bright shrink-0" />
                <div className="flex flex-wrap gap-2 text-templeGold-bright font-bold">
                  <a href={`tel:${CLIENT_DATA.primaryPhone.replace(/\s+/g, "")}`} className="hover:underline">
                    {CLIENT_DATA.primaryPhone}
                  </a>
                  <span className="text-templeGold/50">|</span>
                  <a href={`tel:${CLIENT_DATA.secondaryPhone.replace(/\s+/g, "")}`} className="hover:underline">
                    {CLIENT_DATA.secondaryPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-templeGold-bright shrink-0" />
                <a href={`mailto:${CLIENT_DATA.email}`} className="text-warmIvory-100 hover:text-templeGold-bright underline font-semibold">
                  {CLIENT_DATA.email}
                </a>
              </div>

              <div className="p-3 rounded-xl bg-black/40 border border-templeGold/40 text-xs">
                <p className="text-templeGold-bright font-bold mb-1">
                  {isEn ? "Consultation Languages:" : "விளக்க மொழிகள்:"}
                </p>
                <p className="text-warmIvory-200">
                  Tamil (தமிழ்), English, Telugu (తెలుగు), Hindi (हिंदी), Kannada (ಕನ್ನಡ)
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                    "Vanakkam Sri Ganesh Raja Guruji. I would like to book a Nadi reading session."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Guruji (+91 96776 22205)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-black/75 py-4 px-4 border-t border-templeGold/30 text-xs text-warmIvory-200/80 text-center">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <p>
            © {new Date().getFullYear()} {CLIENT_DATA.centerNameEn}. All Rights Reserved.
          </p>
          <p className="flex items-center justify-center gap-1">
            <span>Authentic Heritage Agathiya Nadi Jothidam at</span>
            <span className="text-templeGold-bright font-semibold">North Madavilagam, Vaitheeswarankoil</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
