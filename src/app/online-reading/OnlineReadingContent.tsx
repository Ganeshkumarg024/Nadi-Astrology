"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, Fingerprint, Phone, CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import OnlineConsultationForm from "../../components/OnlineConsultationForm";
import { CLIENT_DATA } from "../../data/translations";

export default function OnlineReadingContent() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="bg-[#FFF5E6] min-h-screen font-body">
      {/* 1. Page Header Banner */}
      <section className="relative py-16 sm:py-24 bg-[#321019] text-[#FFF5E6] border-b border-[#D99A32]/30 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/backgrounds/06_palm_leaf_manuscript_diya.jpg"
            alt="Nadi Palm Leaf Manuscript with Diya"
            fill
            priority
            className="object-cover object-center opacity-70"
          />
          <div className="page-banner-overlay absolute inset-0" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B101D] border border-[#D99A32] text-[#D99A32] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Fingerprint className="w-3.5 h-3.5 fill-current" />
            <span>{isEn ? "Worldwide Online Booking" : "உலகளாவிய ஆன்லைன் முன்பதிவு"}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFF5E6] drop-shadow-md">
            {isEn ? (
              <>
                Online Nadi Reading & <br />
                <span className="text-[#D99A32]">Thumbprint Submission</span>
              </>
            ) : (
              <>
                ஆன்லைன் நாடி ஜோதிடம் & <br />
                <span className="text-[#D99A32]">கைரேகை அனுப்பும் வழிகாட்டி</span>
              </>
            )}
          </h1>
          <p className="mt-4 text-[#F2DFC0] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {isEn
              ? "Follow the simple 3-step thumbprint procedure to receive genuine palm leaf predictions from Chief Astrologer Sri Ganesh Raja wherever you are in the world."
              : "நீங்கள் உலகத்தின் எந்த மூலையில் இருந்தாலும், எளிய 3 நிலைகளில் கைரேகையை அனுப்பி உங்கள் ஓலைச்சுவடி பலன்களைப் பெறலாம்."}
          </p>
        </div>
      </section>

      {/* 2. Three Easy Steps to Take Your Thumbprint */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card-ivory p-6 bg-white text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#FFF5E6] border border-[#D99A32] text-[#4B101D] mx-auto flex items-center justify-center font-bold text-lg shadow-sm">
              1
            </div>
            <h3 className="font-heading text-lg font-bold text-[#4B101D]">
              {isEn ? "Gender Rule" : "பெருவிரல் விதி"}
            </h3>
            <p className="text-xs text-[#6B4535] leading-relaxed">
              {isEn
                ? "Right thumb impression for Male (Surya Nadi); Left thumb impression for Female (Chandra Nadi)."
                : "ஆண்களுக்கு வலது கை பெருவிரல் ரேகையும், பெண்களுக்கு இடது கை பெருவிரல் ரேகையும் சமர்ப்பிக்க வேண்டும்."}
            </p>
          </div>

          <div className="card-ivory p-6 bg-white text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#FFF5E6] border border-[#D99A32] text-[#4B101D] mx-auto flex items-center justify-center font-bold text-lg shadow-sm">
              2
            </div>
            <h3 className="font-heading text-lg font-bold text-[#4B101D]">
              {isEn ? "Clear Impression" : "தெளிவான ரேகை"}
            </h3>
            <p className="text-xs text-[#6B4535] leading-relaxed">
              {isEn
                ? "Apply blue or black ink and press firmly onto clean white paper without smudging."
                : "வெள்ளை காகிதத்தில் நீலம் அல்லது கருப்பு மையை வைத்து தெளிவான கைரேகையை பதிக்கவும்."}
            </p>
          </div>

          <div className="card-ivory p-6 bg-white text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-[#FFF5E6] border border-[#D99A32] text-[#4B101D] mx-auto flex items-center justify-center font-bold text-lg shadow-sm">
              3
            </div>
            <h3 className="font-heading text-lg font-bold text-[#4B101D]">
              {isEn ? "Send on WhatsApp" : "வாட்ஸ்அப்பில் அனுப்புக"}
            </h3>
            <p className="text-xs text-[#6B4535] leading-relaxed">
              {isEn
                ? `Take a clear well-lit photo and send to ${CLIENT_DATA.primaryPhone} along with your name and language.`
                : `கைரேகையை புகைப்படம் எடுத்து உங்கள் பெயர் மற்றும் மொழியுடன் ${CLIENT_DATA.primaryPhone} எண்ணிற்கு வாட்ஸ்அப்பில் அனுப்பவும்.`}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Form Section */}
      <section className="py-8 pb-20 max-w-4xl mx-auto px-4 sm:px-6">
        <OnlineConsultationForm />
      </section>
    </div>
  );
}
