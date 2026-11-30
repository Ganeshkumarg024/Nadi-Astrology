"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ShieldCheck, CheckCircle2, MessageCircle, Star } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { MASTER_ASTROLOGERS, CLIENT_DATA } from "../../data/translations";

export default function AboutContent() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="bg-[#FFF5E6] min-h-screen font-body">
      {/* 1. Page Header Banner with Reference Golden Corridor & Silhouette */}
      <section className="relative py-16 sm:py-24 bg-[#321019] text-[#FFF5E6] border-b border-[#D99A32]/30 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/backgrounds/13_temple_corridor_golden_light.jpg"
            alt="Temple Corridor Golden Light"
            fill
            priority
            className="object-cover object-center opacity-70"
          />
          <div className="page-banner-overlay absolute inset-0" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B101D] border border-[#D99A32] text-[#D99A32] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 fill-current" />
            <span>{isEn ? "Lineage & Heritage" : "புனித பரம்பரை வரலாறு"}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFF5E6] drop-shadow-md">
            {isEn ? (
              <>
                About Sri Agathiya Maha Siva <br />
                <span className="text-[#D99A32]">Nadi Jothida Nilayam</span>
              </>
            ) : (
              <>
                ஸ்ரீ அகத்திய மகா சிவ நாடி <br />
                <span className="text-[#D99A32]">ஜோதிட நிலைய வரலாறு</span>
              </>
            )}
          </h1>
          <p className="mt-4 text-[#F2DFC0] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {isEn
              ? "Preserving the sacred palm leaves inscribed by Sage Agathiyar in Vaitheeswarankoil across four unbroken generations."
              : "அகத்திய மாமுனிவர் அருளிய மூல ஓலைச்சுவடிகளை நான்கு தலைமுறைகளாக போற்றிப் பாதுகாத்து வரும் வைத்தீஸ்வரன்கோயில் தலைமை பீடம்."}
          </p>
        </div>
      </section>

      {/* 2. The Lineage Story & Sage Agathiyar */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D99A32]">
              {isEn ? "The Ancient Tradition" : "தொன்மையான மரபு"}
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#4B101D] leading-tight">
              {isEn
                ? "Inscribed by Sage Agathiyar, Preserved in Vaitheeswarankoil"
                : "அகத்தியர் அருளிய ஞான சுவடிகள், வைத்தீஸ்வரன்கோயில் தலைமை பீடம்"}
            </h2>
            <p className="text-sm sm:text-base text-[#6B4535] leading-relaxed">
              {isEn
                ? "Thousands of years ago, the revered Siddha master Sage Agathiyar recorded the life trajectories of human souls on palmyra leaves using ancient poetic Tamil script (Vatteluthu). These sacred bundles were consecrated under traditional pujas and preserved by our family for four generations at North Madavilagam, Vaitheeswarankoil."
                : "முக்காலமும் உணர்ந்த அகத்திய முனிவர் மனித குலத்தின் நன்மைக்காக பனை ஓலைகளில் வட்டெழுத்தில் வடித்த அற்புத சாஸ்திரமே நாடி ஜோதிடம். இந்த புனித ஓலைச்சுவடிகள் நான்கு தலைமுறைகளாக எங்கள் குடும்பத்தினரால் வடக்கு மடவிளாக சன்னதியில் பாதுகாக்கப்பட்டு வருகிறது."}
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D99A32] shrink-0" />
                <span className="text-sm font-semibold text-[#4B101D]">
                  {isEn ? "100% Genuine Ancestral Palmyra Leaves" : "100% உண்மை மூல ஓலைச்சுவடிகள்"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D99A32] shrink-0" />
                <span className="text-sm font-semibold text-[#4B101D]">
                  {isEn ? "Direct Reading by Chief Astrologer Sri Ganesh Raja" : "தலைமை ஜோதிடர் ஸ்ரீ கணேஷ் ராஜாவின் நேரடி சுவடி வாசிப்பு"}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D99A32] shrink-0" />
                <span className="text-sm font-semibold text-[#4B101D]">
                  {isEn ? "Dedicated Temple Pariharam Remedies at Vaitheeswarankoil" : "வைத்தீஸ்வரன்கோயில் சன்னதி பரிகார வழிகாட்டுதல்"}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border-2 border-[#D99A32]/60 shadow-xl bg-white">
              <Image
                src="/images/backgrounds/06_palm_leaf_manuscript_diya.jpg"
                alt="Sage Agathiyar Palm Leaf Manuscript and Deepam"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Two Astrologers Profile Section */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#D99A32]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#4B101D]">
              {isEn ? "The Lineage Astrologers" : "எங்கள் தலைமை ஜோதிடர்கள்"}
            </h2>
            <p className="mt-2 text-sm text-[#6B4535]">
              {isEn
                ? "Every consultation is deciphered exclusively by these two master astrologers"
                : "அனைத்து பலன்களும் இந்த இரு தலைமை ஜோதிடர்களால் மட்டுமே நேரடியாக வழங்கப்படுகிறது"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MASTER_ASTROLOGERS.map((astrologer, idx) => (
              <div
                key={idx}
                className="card-ivory p-6 sm:p-8 flex flex-col justify-between group hover:-translate-y-1 transition-all"
              >
                <div className="space-y-4">
                  <div className="relative aspect-[4/4.5] w-full rounded-2xl overflow-hidden border border-[#D99A32]/40 bg-[#FFF5E6]">
                    <Image
                      src={astrologer.image}
                      alt={astrologer.nameEn}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover object-[center_28%]"
                    />
                  </div>

                  <div>
                    <span className="text-xs font-bold text-[#D99A32] uppercase tracking-wider block">
                      {isEn ? astrologer.titleEn : astrologer.titleTa}
                    </span>
                    <h3 className="font-heading text-2xl font-bold text-[#4B101D] mt-1">
                      {isEn ? astrologer.nameEn : astrologer.nameTa}
                    </h3>
                    <p className="text-xs font-semibold text-[#6B4535] mt-0.5">
                      {isEn ? astrologer.roleEn : astrologer.roleTa}
                    </p>
                    <p className="mt-3 text-xs sm:text-sm text-[#6B4535] leading-relaxed">
                      {isEn ? astrologer.descEn : astrologer.descTa}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#D99A32]/20 mt-6 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#4B101D]">
                    {isEn ? "Direct Consultation Available" : "நேரடி ஆலோசனை உண்டு"}
                  </span>
                  <a
                    href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                      `Vanakkam, I would like to consult with ${astrologer.nameEn} at Sri Agathiya Maha Siva Nadi Jothida Nilayam.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary-burgundy px-4 py-2 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
