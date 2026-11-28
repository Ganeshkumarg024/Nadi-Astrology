"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ShieldCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { MASTER_ASTROLOGERS, CLIENT_DATA } from "../../data/translations";

export default function AboutContent() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="bg-[#FAF3E3] min-h-screen">
      {/* 1. Page Header Banner with Ancient Temple Mandapam & Grantham Shelf Banner */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-r from-[#1C0709] via-[#3E1418] to-[#1C0709] text-warmIvory-50 border-b-2 border-templeGold/50 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-35 pointer-events-none">
          <Image
            src="/images/temple-mandapam-grantham-banner.jpg"
            alt="Ancient Temple Mandapam and Sacred Grantham Library"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1C0709]/80 via-transparent to-[#1C0709]" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 border border-templeGold text-templeGold-bright text-xs font-bold uppercase tracking-wider mb-4 shadow-lg">
            <Sparkles className="w-4 h-4 fill-current" />
            <span>{isEn ? "Lineage & Heritage" : "புனித பரம்பரை வரலாறு"}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white drop-shadow-md">
            {isEn ? (
              <>
                About Sri Agathiya Maha Siva{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright to-sacredSaffron-light">
                  Nadi Jothida Nilayam
                </span>
              </>
            ) : (
              <>
                ஸ்ரீ அகத்திய மகா சிவ நாடி{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright to-sacredSaffron-light">
                  ஜோதிட நிலைய வரலாறு
                </span>
              </>
            )}
          </h1>
          <p className="mt-4 text-warmIvory-100 text-sm sm:text-base max-w-2xl mx-auto font-sans leading-relaxed">
            {isEn
              ? "Preserving the sacred palm leaves inscribed by Sage Agathiyar and the Saptharishis in Vaitheeswarankoil across four unbroken generations."
              : "அகத்திய மாமுனிவர் அருளிய மூல ஓலைச்சுவடிகளை நான்கு தலைமுறைகளாக போற்றிப் பாதுகாத்து வரும் வைத்தீஸ்வரன்கோயில் தலைமை பீடம்."}
          </p>
        </div>
      </section>

      {/* 2. The Lineage Story & Sage Agathiyar */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-xs font-black uppercase tracking-widest text-sacredSaffron-dark">
              {isEn ? "The Ancient Tradition" : "தொன்மையான மரபு"}
            </span>
            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-templeMaroon leading-tight">
              {isEn ? (
                <>
                  Inscribed in Ancient Tamil Grantha by{" "}
                  <span className="warm-gold-text">Sage Agathiyar</span>
                </>
              ) : (
                <>
                  அகத்திய மாமுனிவர் அருளிய{" "}
                  <span className="warm-gold-text">திவ்ய மூலச்சுவடிகள்</span>
                </>
              )}
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-templeGold to-sacredSaffron rounded-full" />
            <p className="text-teakCharcoal-muted text-sm sm:text-base leading-relaxed font-sans">
              {isEn
                ? "Nadi Astrology (நாடி ஜோதிடம்) is an extraordinary divine science formulated by the supreme Tamil Siddhar, Sage Agathiyar, along with the Saptharishis. Through divine prescience, they inscribed the karmic timelines, past lives, present dilemmas, and future destinies of souls who would seek their guidance in this Kali Yuga."
                : "நாடி ஜோதிடம் என்பது தமிழ் சித்தர்களின் தலைசிறந்த குருவான அகத்திய மாமுனிவர் மற்றும் சப்தரிஷிகளால் அருளப்பட்ட உன்னத ஞானக் கலை. கலியுகத்தில் வழிகாட்டல் தேடி வரும் ஆன்மாக்களின் முற்பிறவி கர்ம வினைகள், தற்போதைய தடைகள் மற்றும் எதிர்கால பலன்களை வட்டெழுத்து செய்யுள்களாக வடித்து வைத்துள்ளனர்."}
            </p>
            <p className="text-teakCharcoal-muted text-sm sm:text-base leading-relaxed font-sans">
              {isEn
                ? "Our ancestral center at North Madavilagam, Vaitheeswarankoil, houses original palm leaves carefully maintained with sacred thailam herbal oils. Every leaf reading is a sacred spiritual communion between the seeker's thumbprint and the Muni's eternal verses."
                : "வைத்தீஸ்வரன்கோயில் வடக்கு மடவிளாகத்தில் அமைந்துள்ள எங்கள் நிலையத்தில், மூல ஓலைச்சுவடிகள் மூலிகை தைலங்கள் கொண்டு பத்திரமாக பாதுகாக்கப்பட்டு வருகின்றன. ஒவ்வொரு சுவடி வாசிப்பும் ஒரு தெய்வீக வழிபாடாகவே நிகழ்த்தப்படுகிறது."}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-templeGold text-xs font-bold text-templeMaroon shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-sacredSaffron" />
                <span>{isEn ? "Authentic Palm Leaves" : "மூல ஓலைச்சுவடிகள்"}</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-templeGold text-xs font-bold text-templeMaroon shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-sacredSaffron" />
                <span>{isEn ? "108 Thumbprint Classifications" : "108 கைரேகை பிரிவுகள்"}</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-templeGold text-xs font-bold text-templeMaroon shadow-sm">
                <CheckCircle2 className="w-4 h-4 text-sacredSaffron" />
                <span>{isEn ? "Vaitheeswarankoil Remedies" : "கோயில் பரிகாரங்கள்"}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-lg rounded-3xl overflow-hidden border-2 border-templeGold shadow-xl">
              <div className="relative h-[380px] sm:h-[440px] w-full">
                <Image
                  src="/images/sage-agathiyar-zodiac-banner.jpg"
                  alt="Sage Agathiyar writing palm leaves with celestial zodiac wheel"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-4 bg-gradient-to-r from-templeMaroon to-templeMaroon-dark text-warmIvory-50 text-center border-t border-templeGold">
                <p className="text-xs font-bold text-templeGold-bright">
                  {isEn ? "Sage Agathiyar transcribing destiny verses with celestial zodiac illumination" : "அகத்தியர் பெருமான் விண்மீன் ராசி மண்டல ஒளியில் சுவடி அருளும் திவ்ய காட்சி"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The Two Chief Astrologers Showcase */}
      <section className="py-16 sm:py-24 bg-white border-y-2 border-templeGold/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-templeMaroon text-templeGold-bright text-xs font-bold uppercase tracking-wider mb-3 shadow-md border border-templeGold">
              <ShieldCheck className="w-4 h-4 text-templeGold-bright" />
              <span>{isEn ? "Lineage Masters" : "நேரடி தலைமை ஜோதிடர்கள்"}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-templeMaroon">
              {isEn ? (
                <>
                  Our Lineage <span className="warm-gold-text">Chief Astrologers</span>
                </>
              ) : (
                <>
                  எங்கள் பரம்பரை <span className="warm-gold-text">தலைமை ஜோதிடர்கள்</span>
                </>
              )}
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-templeGold to-sacredSaffron mx-auto mt-4 rounded-full" />
            <p className="text-teakCharcoal-muted text-sm sm:text-base mt-4 font-sans">
              {isEn
                ? "Every leaf is personally searched, matched, and read by Sri Ganesh Raja or Sri S. G. Raja Swamy. No assistants, no junior interpreters."
                : "அனைத்து சுவடிகளும் ஸ்ரீ கணேஷ் ராஜா அல்லது மூத்த ஜோதிடர் ஸ்ரீ எஸ். ஜி. ராஜா சுவாமியால் மட்டுமே நேரடியாக வாசித்து அருளப்படுகிறது."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {MASTER_ASTROLOGERS.map((astrologer, idx) => (
              <div
                key={idx}
                className="bg-warmIvory-50 rounded-3xl overflow-hidden border-2 border-templeGold/70 shadow-xl flex flex-col justify-between group"
              >
                {/* Astrologer Photograph - Crystal Clear, Un-obscured */}
                <div className="relative aspect-[4/5] sm:h-[480px] w-full bg-warmIvory-200 overflow-hidden border-b-2 border-templeGold/40">
                  <Image
                    src={astrologer.image}
                    alt={isEn ? `${astrologer.nameEn} - Nadi Astrologer` : `${astrologer.nameTa}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority={idx === 0}
                    className="object-cover object-[center_28%] group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-templeMaroon/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-templeGold shadow-md flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-templeGold-bright fill-templeGold-bright" />
                    <span className="text-[11px] font-black text-templeGold-light uppercase tracking-wider">
                      {idx === 0
                        ? isEn ? "Chief Astrologer & Lineage Holder" : "தலைமை ஜோதிடர்"
                        : isEn ? "Senior Grantha Reader" : "முதுநிலை சுவடி பண்டிதர்"}
                    </span>
                  </div>
                </div>

                {/* Bio & Details Section */}
                <div className="p-6 sm:p-8 space-y-5 flex-grow flex flex-col justify-between bg-white">
                  <div>
                    <span className="text-xs font-black uppercase tracking-widest text-sacredSaffron-dark block mb-1">
                      {isEn ? astrologer.titleEn : astrologer.titleTa}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-templeMaroon">
                      {isEn ? astrologer.nameEn : astrologer.nameTa}
                    </h3>
                    <p className="text-xs sm:text-sm text-templeGold-dark font-bold mt-1">
                      {isEn ? astrologer.roleEn : astrologer.roleTa}
                    </p>

                    <p className="mt-4 text-teakCharcoal-muted text-sm sm:text-base leading-relaxed font-sans">
                      {isEn ? astrologer.descEn : astrologer.descTa}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-4">
                      {(isEn ? astrologer.badgesEn : astrologer.badgesTa).map((badge, bIdx) => (
                        <span
                          key={bIdx}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-warmIvory-100 border border-templeGold/50 text-templeMaroon text-xs font-bold"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-sacredSaffron" />
                          <span>{badge}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-templeGold/30 flex items-center justify-between">
                    <span className="text-xs font-semibold text-teakCharcoal">
                      {isEn ? "Direct Personal Reading" : "நேரடி ஆலோசனை உண்டு"}
                    </span>
                    <a
                      href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                        `Vanakkam Guruji, I am reading the About page and would like to consult with ${astrologer.nameEn}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="warm-gold-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-black shadow-md"
                    >
                      <MessageCircle className="w-4 h-4 fill-current text-templeMaroon-dark" />
                      <span>{isEn ? "WhatsApp Guruji" : "வாட்ஸ்அப்பில் பேசுக"}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Preservation & Sanctity Methodology */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-12 bg-white border-2 border-templeGold/70 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-templeMaroon text-templeGold-bright flex items-center justify-center font-bold text-xl shadow-md">
                1
              </div>
              <h3 className="font-display text-xl font-bold text-templeMaroon">
                {isEn ? "Herbal Oil Thailam Bath" : "மூலிகை தைலக் காப்பு"}
              </h3>
              <p className="text-xs sm:text-sm text-teakCharcoal-muted leading-relaxed font-sans">
                {isEn
                  ? "Every palm leaf is regularly anointed with sacred peacocks' oil, thailam herbs, and camphor to preserve the ancient Palmyra leaves from drying or breaking."
                  : "ஓலைச்சுவடிகள் உடையாமல் நீண்ட காலம் நிலைத்து நிற்க, பாரம்பரிய மூலிகை தைலங்கள் மற்றும் கற்பூரம் கொண்டு பராமரிக்கப்படுகிறது."}
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-templeMaroon text-templeGold-bright flex items-center justify-center font-bold text-xl shadow-md">
                2
              </div>
              <h3 className="font-display text-xl font-bold text-templeMaroon">
                {isEn ? "Silk Wraps & Wooden Boards" : "பட்டுத்துணி & பலகை பாதுகாப்பு"}
              </h3>
              <p className="text-xs sm:text-sm text-teakCharcoal-muted leading-relaxed font-sans">
                {isEn
                  ? "Manuscripts are bundled with carved teakwood boards and wrapped in auspicious red or saffron silk to maintain spiritual vibration and humidity control."
                  : "புனித சுவடிகள் தேக்கு மரப் பலகைகளுக்கு இடையில் வைக்கப்பட்டு, மங்களகரமான சிவப்பு/மஞ்சள் பட்டுத் துணியில் சுற்றப்பட்டு வைக்கப்படுகிறது."}
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-templeMaroon text-templeGold-bright flex items-center justify-center font-bold text-xl shadow-md">
                3
              </div>
              <h3 className="font-display text-xl font-bold text-templeMaroon">
                {isEn ? "Daily Temple Sanctum Puja" : "தினசரி மூலச்சுவடி பூஜை"}
              </h3>
              <p className="text-xs sm:text-sm text-teakCharcoal-muted leading-relaxed font-sans">
                {isEn
                  ? "Before every consultation, prayers are offered to Lord Vaidyanatha Swamy, Thaiyalnayaki Ambal, and Sage Agathiyar with deeparadhana and sacred flowers."
                  : "ஒவ்வொரு சுவடி வாசிப்பிற்கு முன்பும் வைத்தியநாத சுவாமி, தையல்நாயகி அம்பாள் மற்றும் அகத்திய முனிவருக்கு தீபாராதனை காட்டி துவங்கப்படுகிறது."}
              </p>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-templeGold/30 text-center">
            <Link
              href="/online-reading"
              className="warm-gold-btn inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl text-xs sm:text-sm uppercase tracking-wider font-black shadow-lg"
            >
              <Sparkles className="w-4 h-4 fill-current text-templeMaroon-dark" />
              <span>{isEn ? "Consult Your Palm Leaf Now" : "உங்கள் ஓலைச்சுவடியை அறிய முன்பதிவு செய்க"}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
