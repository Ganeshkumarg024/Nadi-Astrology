"use client";

import { localizedText } from "@/utils/localization";

import React from "react";
import Image from "next/image";
import { Sparkles, Scroll, CheckCircle2, Shield, HeartHandshake, PhoneCall } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function AboutSection() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-[#18080A] text-ivory border-b border-gold24k/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-crimson-dark border border-gold24k/50 text-gold24k text-xs font-extrabold uppercase tracking-widest mb-3 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-saffron fill-saffron" />
            <span>{localizedText(language, "Lineage & Sacred History", "புனித வரலாறு & குரு பரம்பரை")}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-ivory">
            {isEn ? (
              <>
                The Heritage of{" "}
                <span className="gold-text-metallic underline decoration-gold24k/60 decoration-4 underline-offset-8">
                  Sage Agathiyar
                </span>
              </>
            ) : (
              <>
                அகத்திய மாமுனிவரின்{" "}
                <span className="gold-text-metallic underline decoration-gold24k/60 decoration-4 underline-offset-8">
                  திவ்ய சுவடி பரம்பரை
                </span>
              </>
            )}
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-gold24k to-saffron mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-ivory/80 text-base sm:text-lg font-sans">
            {localizedText(language, "Preserving the sacred palm leaves inscribed by Sage Agathiyar and the Saptharishis in Vaitheeswarankoil for generations.", "அகத்தியர் பெருமான் அருளிய ஞான ஓலைச்சுவடிகளை தலைமுறை தலைமுறையாக போற்றிப் பாதுகாத்து அருளும் தெய்வீக பீடம்.")}
          </p>
        </div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: 4-Photo 3D Mosaic */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="relative h-64 sm:h-72 rounded-3xl overflow-hidden border-2 border-gold24k/60 shadow-3d-gold">
                <Image
                  src="/images/astrologers/sri-ganesh-raja-senior-scholar.jpg"
                  alt="Senior Master Astrologer reading ancient palm leaf manuscripts"
                  fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-85" />
                <p className="absolute bottom-3 left-3 text-gold24k text-xs font-bold font-display">
                  {localizedText(language, "Senior Master Astrologer", "முதுநிலை நாடி ஜோதிடர்")}
                </p>
              </div>

              <div className="relative h-48 sm:h-56 rounded-3xl overflow-hidden border-2 border-gold24k/60 shadow-3d-gold">
                <Image
                  src="/images/astrologer-holding-bundle.jpeg"
                  alt="Chief Astrologer holding sacred palm-leaf bundle"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-85" />
                <p className="absolute bottom-3 left-3 text-gold24k text-xs font-bold font-display">
                  {localizedText(language, "Authentic Palm-Leaf Grantha", "பூர்வீக ஓலைச்சுவடி கட்டு")}
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-6">
              <div className="relative h-48 sm:h-56 rounded-3xl overflow-hidden border-2 border-gold24k/60 shadow-3d-gold">
                <Image
                  src="/images/palm-leaf-study.jpeg"
                  alt="Reading palm leaves on silk table with brass lamps"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-85" />
                <p className="absolute bottom-3 left-3 text-gold24k text-xs font-bold font-display">
                  {localizedText(language, "Sacred Temple Sanctum Reading", "சுவடி பாராயணம்")}
                </p>
              </div>

              <div className="relative h-64 sm:h-72 rounded-3xl overflow-hidden border-2 border-gold24k/60 shadow-3d-gold">
                <Image
                  src="/images/astrologers/sri-ganesh-raja-manuscript.png"
                  alt="Chief Astrologer Sri Ganesh Raja"
                  fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-85" />
                <p className="absolute bottom-3 left-3 text-gold24k text-xs font-bold font-display">
                  {localizedText(language, "Sri Ganesh Raja", "ஸ்ரீ கணேஷ் ராஜா")}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Lineage Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-crimson-dark/50 border-2 border-gold24k/60 shadow-2xl backdrop-blur-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-saffron to-gold24k text-obsidian flex items-center justify-center font-bold shadow-md">
                  <Scroll className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-black text-ivory">
                    {localizedText(language, "The Divine Vision of Sage Agathiyar", "அகத்தியரின் தீர்க்க ஞானம்")}
                  </h3>
                  <p className="text-xs text-gold24k-light font-bold">
                    {localizedText(language, "Eternal Knowledge Written on Palmyra Leaves", "ஆயிரம் ஆண்டுகள் அழியா பனை ஓலை ரகசியங்கள்")}
                  </p>
                </div>
              </div>

              <p className="text-ivory/80 leading-relaxed text-sm sm:text-base font-sans">
                {isEn ? (
                  <>
                    Nadi Astrology is a profound cosmic record penned by enlightened Maharishis like <strong>Sage Agathiyar</strong>. Endowed with <em>Trikala Gnana</em> (knowledge of past, present, and future), the Rishis foresaw that you would seek their guidance at this precise phase in your life.
                  </>
                ) : (
                  <>
                    நாடி ஜோதிடம் என்பது சாதாரண கணிப்பு அல்ல; முக்காலமும் உணர்ந்த <strong>அகத்திய பெருமான்</strong> மற்றும் சப்தரிஷிகளால் மனித குலத்தின் நன்மைக்காக அருளப்பட்ட திவ்ய ஞானப் பெட்டகம்.
                  </>
                )}
              </p>

              <p className="text-ivory/80 leading-relaxed text-sm sm:text-base font-sans">
                {isEn ? (
                  <>
                    At <strong>Sri Agathiya Maha Siva Nadi Jothida Nilayam</strong>, Chief Nadi Astrologer <strong>Sri Ganesh Raja</strong> maintains the pure sanctity of this spiritual practice. With rigorous training in ancient Vattezhuthu Tamil script, he interprets the rhythmic poetic verses and guides seekers through sincere temple remedies at Vaitheeswarankoil.
                  </>
                ) : (
                  <>
                    <strong>ஸ்ரீ அகத்திய மகா சிவ நாடி ஜோதிட நிலையத்தில்</strong> தலைமை ஜோதிடர் <strong>ஸ்ரீ கணேஷ் ராஜா</strong>, பழைமையான வட்டெழுத்து தமிழ் சுவடிகளை அதன் புனிதம் கெடாமல் வாசித்து, தெளிவான விளக்கங்களுடனும், வைத்தீஸ்வரன்கோயில் பரிகார வழிகாட்டல்களுடனும் பக்தர்களுக்கு அருள் வழிகாட்டுகிறார்.
                  </>
                )}
              </p>

              {/* Lineage Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-gold24k shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-ivory">
                    {localizedText(language, "No details asked prior to reading", "முன்கூட்டியே எந்த விபரமும் தேவையில்லை")}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-gold24k shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-ivory">
                    {localizedText(language, "Complete confidentiality & trust", "100% ரகசியம் & நம்பகத்தன்மை")}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-gold24k shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-ivory">
                    {localizedText(language, "Full audio recording provided", "முழுமையான ஆடியோ பதிவு")}
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-gold24k shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-ivory">
                    {localizedText(language, "Direct Pariharams in Vaitheeswarankoil", "நேரடி கோயில் பரிகாரங்கள்")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
