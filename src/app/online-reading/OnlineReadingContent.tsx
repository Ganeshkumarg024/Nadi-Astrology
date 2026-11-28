"use client";

import React from "react";
import Image from "next/image";
import { Sparkles, Fingerprint, Phone, CheckCircle2, MessageCircle, HelpCircle, ShieldCheck } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import OnlineConsultationForm from "../../components/OnlineConsultationForm";
import { CLIENT_DATA } from "../../data/translations";

export default function OnlineReadingContent() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="bg-warmIvory-100 min-h-screen">
      {/* 1. Page Header Banner */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-r from-[#1C0709] via-[#3E1418] to-[#1C0709] text-warmIvory-50 border-b-2 border-templeGold/50 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <Image
            src="/images/astrologer-holding-bundle.jpeg"
            alt="Nadi Palm Leaf Bundle"
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/50 border border-templeGold text-templeGold-bright text-xs font-bold uppercase tracking-wider mb-4">
            <Fingerprint className="w-4 h-4 fill-current" />
            <span>{isEn ? "Worldwide Online Booking" : "உலகளாவிய ஆன்லைன் முன்பதிவு"}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-warmIvory-50">
            {isEn ? (
              <>
                Online Nadi Reading &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright to-sacredSaffron-light">
                  Thumbprint Submission
                </span>
              </>
            ) : (
              <>
                ஆன்லைன் நாடி ஜோதிடம் &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright to-sacredSaffron-light">
                  கைரேகை அனுப்பும் வழிகாட்டி
                </span>
              </>
            )}
          </h1>
          <p className="mt-4 text-warmIvory-200 text-sm sm:text-base max-w-2xl mx-auto font-sans leading-relaxed">
            {isEn
              ? "Follow the simple 3-step thumbprint procedure to receive genuine palm leaf predictions from Chief Astrologer Sri Ganesh Raja wherever you are in the world."
              : "நீங்கள் உலகத்தின் எந்த மூலையில் இருந்தாலும், எளிய 3 நிலைகளில் கைரேகையை அனுப்பி உங்கள் ஓலைச்சுவடி பலன்களைப் பெறலாம்."}
          </p>
        </div>
      </section>

      {/* 2. Three Easy Steps to Take Your Thumbprint */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="warm-3d-card rounded-2xl p-6 bg-warmIvory-50 border border-templeGold/40 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-templeMaroon text-templeGold-bright mx-auto flex items-center justify-center font-bold text-xl shadow-md">
              1
            </div>
            <h3 className="font-display text-lg font-bold text-templeMaroon">
              {isEn ? "Ink Impression on White Paper" : "வெள்ளைத்தாளில் கைரேகை பதித்தல்"}
            </h3>
            <p className="text-xs text-teakCharcoal-muted leading-relaxed font-sans">
              {isEn
                ? "Press your thumb on an ink pad (blue/black) or kumkum/turmeric paste, and gently press it on a plain white paper 2-3 times."
                : "நீலம் அல்லது கருப்பு மை அல்லது சந்தனம்/குங்குமம் தொட்டு, ஒரு சுத்தமான வெள்ளைத்தாளில் 2 அல்லது 3 முறை பதிய வைக்கவும்."}
            </p>
          </div>

          <div className="warm-3d-card rounded-2xl p-6 bg-warmIvory-50 border border-templeGold/40 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-templeMaroon text-templeGold-bright mx-auto flex items-center justify-center font-bold text-xl shadow-md">
              2
            </div>
            <h3 className="font-display text-lg font-bold text-templeMaroon">
              {isEn ? "Clear Mobile Photograph" : "தெளிவான மொபைல் புகைப்படம்"}
            </h3>
            <p className="text-xs text-teakCharcoal-muted leading-relaxed font-sans">
              {isEn
                ? "Take a clear, well-lit photo of the best thumbprint with your smartphone camera without glare or shadows."
                : "பதிந்த கைரேகைகளில் மிகத் தெளிவான ஒன்றை, நல்ல வெளிச்சத்தில் மொபைல் கேமரா மூலம் நிழல் விழாமல் புகைப்படம் எடுக்கவும்."}
            </p>
          </div>

          <div className="warm-3d-card rounded-2xl p-6 bg-warmIvory-50 border border-templeGold/40 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-templeMaroon text-templeGold-bright mx-auto flex items-center justify-center font-bold text-xl shadow-md">
              3
            </div>
            <h3 className="font-display text-lg font-bold text-templeMaroon">
              {isEn ? "Submit via WhatsApp" : "வாட்ஸ்அப்பில் அனுப்புதல்"}
            </h3>
            <p className="text-xs text-teakCharcoal-muted leading-relaxed font-sans">
              {isEn
                ? "Use the form below or send the photo directly to +91 96776 22205. Guruji personally searches the library matching your ridge pattern."
                : "கீழுள்ள படிவம் அல்லது வாட்ஸ்அப் (+91 96776 22205) எண்ணுக்கு அனுப்பவும். குருஜி உங்கள் சுவடியைத் தேடி எடுத்து அழைப்பார்."}
            </p>
          </div>
        </div>
      </section>

      {/* 3. Interactive Booking Form & Previewer */}
      <OnlineConsultationForm />

      {/* 4. Devotee Trust & Guarantee Strip */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl p-6 bg-warmIvory-50 border border-templeGold/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-10 h-10 text-emerald-600 shrink-0" />
            <div>
              <h4 className="font-display text-base font-bold text-templeMaroon">
                {isEn ? "100% Satisfaction & Genuine Verification" : "100% உண்மைத்தன்மை & நம்பகத்தன்மை"}
              </h4>
              <p className="text-xs text-teakCharcoal-muted font-sans">
                {isEn
                  ? "If your leaf is not found in the initial search, no false readings are ever given. We conduct extended searches across all preserved bundles."
                  : "உங்கள் சுவடி உடனடியாக கிடைக்கவில்லை எனில் பொய் பலன்கள் கூறப்படுவதில்லை. மறு ஆய்வு செய்து உண்மையான சுவடி மட்டுமே வாசிக்கப்படும்."}
              </p>
            </div>
          </div>
          <a
            href={`tel:${CLIENT_DATA.primaryPhone.replace(/\s+/g, "")}`}
            className="warm-gold-btn shrink-0 px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-bold"
          >
            {isEn ? "Direct Call: +91 96776 22205" : "நேரடி அழைப்பு"}
          </a>
        </div>
      </section>
    </div>
  );
}
