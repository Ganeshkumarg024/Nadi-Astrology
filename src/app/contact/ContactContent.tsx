"use client";

import React from "react";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Train,
  Plane,
  Bus,
  Sparkles,
  MessageCircle,
  Navigation,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { CLIENT_DATA } from "../../data/translations";

export default function ContactContent() {
  const { language } = useLanguage();
  const isEn = language === "en";

  return (
    <div className="bg-warmIvory-100 min-h-screen">
      {/* 1. Page Header Banner */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-r from-[#1C0709] via-[#3E1418] to-[#1C0709] text-warmIvory-50 border-b-2 border-templeGold/50 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <Image
            src="/images/astrologer-temple-gopuram.jpeg"
            alt="Temple Gopuram"
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/50 border border-templeGold text-templeGold-bright text-xs font-bold uppercase tracking-wider mb-4">
            <MapPin className="w-4 h-4 fill-current" />
            <span>{isEn ? "Direct Location & Directions" : "முகவரி & பயண வழிகாட்டி"}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-warmIvory-50">
            {isEn ? (
              <>
                Contact & Travel to{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright to-sacredSaffron-light">
                  Vaitheeswarankoil Center
                </span>
              </>
            ) : (
              <>
                வைத்தீஸ்வரன்கோயில் தலைமை{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright to-sacredSaffron-light">
                  நிலைய தொடர்பு & வழித்தடம்
                </span>
              </>
            )}
          </h1>
          <p className="mt-4 text-warmIvory-200 text-sm sm:text-base max-w-2xl mx-auto font-sans leading-relaxed">
            {isEn
              ? "Visit Sri Agathiya Maha Siva Nadi Jothida Nilayam directly at North Madavilagam or connect via phone and WhatsApp for consultation."
              : "அருள்மிகு வைத்தியநாத சுவாமி திருக்கோயில் வடக்கு மடவிளாகத்தில் அமைந்துள்ள எங்கள் நிலையத்திற்கு வருகை தர அல்லது தொலைபேசியில் அழைக்க."}
          </p>
        </div>
      </section>

      {/* 2. Main Contact Grid: Details + Interactive Map */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Official Contact Card */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-templeMaroon-dark via-templeMaroon to-templeMaroon-dark text-warmIvory-50 border-2 border-templeGold shadow-warm-maroon space-y-5">
              <div>
                <span className="text-xs uppercase tracking-widest text-templeGold-bright font-black">
                  {isEn ? "Ancestral Headquarters" : "தலைமை நிலையம்"}
                </span>
                <h2 className="font-display text-2xl font-black text-warmIvory-50 mt-1">
                  {isEn ? CLIENT_DATA.centerNameEn : CLIENT_DATA.centerNameTa}
                </h2>
                <p className="text-xs sm:text-sm text-sacredSaffron-light font-bold mt-0.5">
                  Chief Astrologer: Sri Ganesh Raja (Nadi Jothidar)
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-warmIvory-100">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-templeGold-bright shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-warmIvory-50 block font-bold mb-0.5">
                      {isEn ? "Full Sacred Address:" : "முகவரி:"}
                    </strong>
                    <p className="leading-relaxed">
                      {isEn ? CLIENT_DATA.addressEn : CLIENT_DATA.addressTa}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-templeGold-bright shrink-0" />
                  <div>
                    <strong className="text-warmIvory-50 block font-bold mb-0.5">
                      {isEn ? "Direct Helpline Numbers:" : "தொலைபேசி எண்கள்:"}
                    </strong>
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
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-templeGold-bright shrink-0" />
                  <div>
                    <strong className="text-warmIvory-50 block font-bold mb-0.5">
                      {isEn ? "Official Email:" : "மின்னஞ்சல்:"}
                    </strong>
                    <a href={`mailto:${CLIENT_DATA.email}`} className="text-warmIvory-100 hover:text-templeGold-bright underline font-semibold">
                      {CLIENT_DATA.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-templeGold-bright shrink-0" />
                  <div>
                    <strong className="text-warmIvory-50 block font-bold mb-0.5">
                      {isEn ? "Consultation Hours:" : "நேரம்:"}
                    </strong>
                    <p>{isEn ? "7:00 AM – 8:30 PM (All 7 Days Open)" : "காலை 7:00 – இரவு 8:30 வரை (தினமும்)"}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                    "Vanakkam Guruji, I am planning to visit your center at North Madavilagam, Vaitheeswarankoil."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="warm-gold-btn flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-black shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-current text-templeMaroon-dark" />
                  <span>WhatsApp Guruji</span>
                </a>

                <a
                  href={`tel:${CLIENT_DATA.primaryPhone.replace(/\s+/g, "")}`}
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-bold bg-white/10 hover:bg-white/20 text-warmIvory-50 border border-templeGold/60 transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Direct Call</span>
                </a>
              </div>
            </div>

            {/* Travel Guide Card */}
            <div className="p-6 rounded-3xl bg-warmIvory-50 border border-templeGold/40 shadow-sm space-y-4">
              <h3 className="font-display text-lg font-bold text-templeMaroon flex items-center gap-2">
                <Navigation className="w-5 h-5 text-sacredSaffron" />
                <span>{isEn ? "How to Reach by Train & Flight" : "ரயில் & விமானப் பயண வழிகாட்டி"}</span>
              </h3>

              <div className="space-y-3 text-xs text-teakCharcoal-muted font-sans">
                <div className="flex items-start gap-3">
                  <Train className="w-4 h-4 text-sacredSaffron shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-teakCharcoal block font-bold">
                      {isEn ? "By Train:" : "ரயில் மார்க்கம்:"}
                    </strong>
                    <p>
                      {isEn
                        ? "Vaitheeswarankoil Railway Station (VDL) is 1.2 km away (5 mins by auto). Major junction Mayiladuthurai (MV) is 14 km (20 mins by bus or taxi)."
                        : "வைத்தீஸ்வரன்கோயில் ரயில் நிலையம் (VDL) 1.2 கி.மீ தொலைவு (ஆட்டோவில் 5 நிமிடம்). மயிலாடுதுறை சந்திப்பு (MV) 14 கி.மீ தொலைவு."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Plane className="w-4 h-4 text-sacredSaffron shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-teakCharcoal block font-bold">
                      {isEn ? "By Flight:" : "விமான மார்க்கம்:"}
                    </strong>
                    <p>
                      {isEn
                        ? "Nearest airport is Tiruchirappalli International Airport (TRZ) — 135 km (approx 3 hours by cab). Chennai Airport (MAA) is 250 km (approx 5.5 hours)."
                        : "திருச்சி சர்வதேச விமான நிலையம் (TRZ) 135 கி.மீ தூரம் (காரில் 3 மணி நேரம்). சென்னை விமான நிலையம் (MAA) 250 கி.மீ தூரம்."}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Bus className="w-4 h-4 text-sacredSaffron shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-teakCharcoal block font-bold">
                      {isEn ? "By Road / Bus:" : "பேருந்து மார்க்கம்:"}
                    </strong>
                    <p>
                      {isEn
                        ? "Frequent direct buses run from Sirkazhi, Mayiladuthurai, Chidambaram, Kumbakonam, Thanjavur, and Chennai CMBT."
                        : "சீர்காழி, மயிலாடுதுறை, சிதம்பரம், கும்பகோணம் மற்றும் சென்னையிலிருந்து நேரடி பேருந்து வசதிகள் உள்ளன."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Google Maps Embed Card */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 rounded-3xl overflow-hidden border-2 border-templeGold shadow-warm-gold bg-warmIvory-50 flex flex-col">
              <div className="p-4 sm:p-5 bg-gradient-to-r from-templeMaroon to-templeMaroon-dark text-warmIvory-50 flex items-center justify-between border-b border-templeGold">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-templeGold-bright">
                    Google Maps Real-Time Navigation
                  </span>
                  <h3 className="font-display text-base sm:text-lg font-bold text-warmIvory-50">
                    No. 18/26 A, North Madavilagam, Vaitheeswarankoil
                  </h3>
                </div>
                <a
                  href="https://maps.google.com/?q=North+Madavilagam+Vaitheeswarankoil+Tamil+Nadu+609117"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-templeGold text-templeMaroon-dark font-black text-xs uppercase tracking-wider hover:bg-templeGold-bright transition-colors"
                >
                  Open Maps
                </a>
              </div>

              {/* Map iFrame */}
              <div className="flex-1 min-h-[420px] sm:min-h-[500px] w-full relative">
                <iframe
                  title="Sri Agathiya Maha Siva Nadi Jothida Nilayam Google Map"
                  src={CLIENT_DATA.googleMapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "450px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              <div className="p-4 bg-warmIvory-50 border-t border-templeGold/30 flex items-center justify-between text-xs text-teakCharcoal-muted">
                <span>Landmark: Beside Lord Vaidyanatha Swamy North Temple Gate</span>
                <span className="font-bold text-templeMaroon">Pin: 609117</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
