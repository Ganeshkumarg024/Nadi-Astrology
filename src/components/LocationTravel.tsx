"use client";

import { localizedText } from "@/utils/localization";

import React from "react";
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
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function LocationTravel() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  return (
    <section id="contact" className="relative py-20 sm:py-28 bg-[#140306] text-white border-b-2 border-templeGold/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/60 border border-templeGold text-templeGold-bright text-xs font-black uppercase tracking-widest mb-3 shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-sacredSaffron fill-current" />
            <span>{localizedText(language, "Visit Sacred Vaitheeswarankoil", "புனித ஸ்தலத்திற்கு வருகை")}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-white">
            {isEn ? (
              <>
                Center Location &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright via-[#FFD770] to-sacredSaffron-light">
                  Travel Guide
                </span>
              </>
            ) : (
              <>
                நிலைய அமைவிடம் &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright via-[#FFD770] to-sacredSaffron-light">
                  பயண வழிகாட்டி
                </span>
              </>
            )}
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-templeGold to-sacredSaffron mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-warmIvory-100 text-xs sm:text-sm md:text-base font-sans max-w-2xl mx-auto">
            {localizedText(language, "Situated directly adjacent to the sacred Sri Vaidyanatha Swamy Temple at North Madavilagam, Vaitheeswarankoil.", "வைத்தீஸ்வரன்கோயில் ஸ்ரீ வைத்தியநாத சுவாமி திருக்கோயில் வடக்கு மடவிளாகத்தில் அமைந்துள்ள எங்கள் தலைமை நிலையம்.")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Contact Details & Train/Air Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#1E0508]/95 border-2 border-templeGold/70 shadow-2xl space-y-5">
              <div>
                <span className="text-xs uppercase tracking-widest text-templeGold-bright font-black">
                  {localizedText(language, "Headquarters & Temple Sanctuary", "தலைமை நிலையம்")}
                </span>
                <h3 className="font-display text-2xl font-black text-white mt-1">
                  {localizedText(language, CLIENT_DATA.centerNameEn, CLIENT_DATA.centerNameTa)}
                </h3>
                <p className="text-xs sm:text-sm text-sacredSaffron-light font-bold mt-0.5">
                  Chief Astrologer: Sri Ganesh Raja (Nadi Jothidar)
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-warmIvory-100">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-templeGold-bright shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white block font-bold mb-0.5">
                      {localizedText(language, "Sacred Address:", "முகவரி:")}
                    </strong>
                    <p className="leading-relaxed">
                      {localizedText(language, CLIENT_DATA.addressEn, CLIENT_DATA.addressTa)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-templeGold-bright shrink-0" />
                  <div>
                    <strong className="text-white block font-bold mb-0.5">
                      {localizedText(language, "Direct Helpline:", "தொலைபேசி:")}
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
                    <strong className="text-white block font-bold mb-0.5">
                      {localizedText(language, "Official Email:", "மின்னஞ்சல்:")}
                    </strong>
                    <a href={`mailto:${CLIENT_DATA.email}`} className="text-warmIvory-100 hover:text-templeGold-bright underline font-semibold">
                      {CLIENT_DATA.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-templeGold-bright shrink-0" />
                  <div>
                    <strong className="text-white block font-bold mb-0.5">
                      {localizedText(language, "Consultation Timings:", "நேரம்:")}
                    </strong>
                    <p>{localizedText(language, "7:00 AM – 8:30 PM (All 7 Days Open)", "காலை 7:00 – இரவு 8:30 வரை (7 நாட்களும்)")}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                    "Vanakkam Guruji, I am planning to visit your center in Vaitheeswarankoil."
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
                  className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs uppercase tracking-wider font-bold bg-white/10 hover:bg-white/20 text-white border border-templeGold/60 transition-colors"
                >
                  <Phone className="w-4 h-4 text-templeGold-bright" />
                  <span>Direct Call</span>
                </a>
              </div>
            </div>

            {/* Travel Route Summary */}
            <div className="p-6 rounded-3xl bg-[#1E0508]/80 border border-templeGold/40 text-xs text-warmIvory-200 space-y-3">
              <div className="flex items-start gap-2.5">
                <Train className="w-4 h-4 text-templeGold-bright shrink-0 mt-0.5" />
                <p>
                  <strong className="text-white">Train:</strong> VDL Station (1.2 km) / Mayiladuthurai MV (14 km).
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Plane className="w-4 h-4 text-sacredSaffron-light shrink-0 mt-0.5" />
                <p>
                  <strong className="text-white">Flight:</strong> Trichy TRZ (135 km) / Chennai MAA (250 km).
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Google Map */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 rounded-3xl overflow-hidden border-2 border-templeGold/70 shadow-2xl bg-[#1A0508] flex flex-col min-h-[460px]">
              <div className="p-4 bg-gradient-to-r from-templeMaroon to-templeMaroon-dark text-white flex items-center justify-between border-b border-templeGold/40">
                <span className="text-xs font-black uppercase tracking-wider text-templeGold-bright">
                  Google Maps Directions — North Madavilagam
                </span>
                <a
                  href="https://maps.google.com/?q=North+Madavilagam+Vaitheeswarankoil+Tamil+Nadu+609117"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-lg bg-templeGold text-templeMaroon-dark font-black text-xs uppercase hover:bg-templeGold-bright transition-colors"
                >
                  Open in Maps
                </a>
              </div>

              <div className="flex-1 w-full relative min-h-[400px]">
                <iframe
                  title="Sri Agathiya Maha Siva Nadi Jothida Nilayam Google Map"
                  src={CLIENT_DATA.googleMapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "400px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
