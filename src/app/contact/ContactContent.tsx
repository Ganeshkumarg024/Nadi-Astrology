"use client";

import { localizedText } from "@/utils/localization";

import React from "react";
import Image from "next/image";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Train,
  Plane,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { CLIENT_DATA } from "../../data/translations";

export default function ContactContent() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  return (
    <div className="bg-[#FFF5E6] min-h-screen font-body">
      {/* 1. Page Header Banner */}
      <section className="relative py-16 sm:py-24 bg-[#321019] text-[#FFF5E6] border-b border-[#D99A32]/30 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/backgrounds/01_temple_gopuram_warm_cream.jpg"
            alt="Vaitheeswarankoil Temple Gopuram"
            fill
            priority
            className="object-cover object-center opacity-70"
          />
          <div className="page-banner-overlay absolute inset-0" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B101D] border border-[#D99A32] text-[#D99A32] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <MapPin className="w-3.5 h-3.5 fill-current" />
            <span>{localizedText(language, "Direct Location & Directions", "முகவரி & பயண வழிகாட்டி")}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFF5E6] drop-shadow-md">
            {isEn ? (
              <>
                Contact & Travel to <br />
                <span className="text-[#D99A32]">Vaitheeswarankoil Center</span>
              </>
            ) : (
              <>
                வைத்தீஸ்வரன்கோயில் தலைமை <br />
                <span className="text-[#D99A32]">நிலைய தொடர்பு & வழித்தடம்</span>
              </>
            )}
          </h1>
          <p className="mt-4 text-[#F2DFC0] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {localizedText(language, "Situated directly adjacent to the sacred Sri Vaidyanatha Swamy Temple at North Madavilagam, Vaitheeswarankoil.", "வைத்தீஸ்வரன்கோயில் ஸ்ரீ வைத்தியநாத சுவாமி திருக்கோயில் வடக்கு மடவிளாகத்தில் அமைந்துள்ள எங்கள் தலைமை நிலையம்.")}
          </p>
        </div>
      </section>

      {/* 2. Contact Details & Travel Grid */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left: Contact Card */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="card-ivory p-6 sm:p-8 bg-white space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#D99A32]">
                  {localizedText(language, "Headquarters Sanctum", "தலைமை நிலையம்")}
                </span>
                <h3 className="font-heading text-2xl font-bold text-[#4B101D] mt-1">
                  {localizedText(language, CLIENT_DATA.centerNameEn, CLIENT_DATA.centerNameTa)}
                </h3>
                <p className="text-xs font-semibold text-[#6B4535] mt-1">
                  Chief Nadi Astrologer: Sri Ganesh Raja
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-[#6B4535]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#D99A32] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#4B101D] block mb-0.5 font-bold">
                      {localizedText(language, "Address:", "முகவரி:")}
                    </strong>
                    <p className="leading-relaxed">
                      {localizedText(language, CLIENT_DATA.addressEn, CLIENT_DATA.addressTa)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-[#D99A32] shrink-0" />
                  <div>
                    <strong className="text-[#4B101D] block mb-0.5 font-bold">
                      {localizedText(language, "Helplines:", "தொலைபேசி:")}
                    </strong>
                    <div className="flex gap-2 font-bold text-[#4B101D]">
                      <a href={`tel:${CLIENT_DATA.primaryPhone.replace(/\s+/g, "")}`} className="hover:text-[#D99A32]">
                        {CLIENT_DATA.primaryPhone}
                      </a>
                      <span>|</span>
                      <a href={`tel:${CLIENT_DATA.secondaryPhone.replace(/\s+/g, "")}`} className="hover:text-[#D99A32]">
                        {CLIENT_DATA.secondaryPhone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#D99A32] shrink-0" />
                  <div>
                    <strong className="text-[#4B101D] block mb-0.5 font-bold">
                      {localizedText(language, "Email:", "மின்னஞ்சல்:")}
                    </strong>
                    <a href={`mailto:${CLIENT_DATA.email}`} className="text-[#4B101D] hover:text-[#D99A32] underline font-medium">
                      {CLIENT_DATA.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#D99A32] shrink-0" />
                  <div>
                    <strong className="text-[#4B101D] block mb-0.5 font-bold">
                      {localizedText(language, "Consultation Hours:", "நேரம்:")}
                    </strong>
                    <p>{localizedText(language, "7:00 AM – 8:30 PM (All 7 Days Open)", "காலை 7:00 – இரவு 8:30 வரை (7 நாட்களும்)")}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                    "Vanakkam Guruji, I am planning to visit your center in Vaitheeswarankoil."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary-burgundy w-full py-3 px-4 text-xs uppercase tracking-wider font-bold inline-flex items-center justify-center gap-2 shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Guruji</span>
                </a>
              </div>
            </div>

            {/* Travel Route Info */}
            <div className="card-ivory p-6 bg-white space-y-3 text-xs text-[#6B4535]">
              <div className="flex items-start gap-2.5">
                <Train className="w-4 h-4 text-[#D99A32] shrink-0 mt-0.5" />
                <p>
                  <strong className="text-[#4B101D]">Train:</strong> VDL Station (1.2 km) / Mayiladuthurai MV (14 km).
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <Plane className="w-4 h-4 text-[#D99A32] shrink-0 mt-0.5" />
                <p>
                  <strong className="text-[#4B101D]">Flight:</strong> Trichy TRZ (135 km) / Chennai MAA (250 km).
                </p>
              </div>
            </div>
          </div>

          {/* Right: Google Map */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="flex-1 rounded-3xl overflow-hidden border-2 border-[#D99A32]/50 shadow-xl bg-white flex flex-col min-h-[460px]">
              <div className="p-4 bg-[#321019] text-white flex items-center justify-between border-b border-[#D99A32]/30">
                <span className="text-xs font-bold uppercase tracking-wider text-[#D99A32]">
                  Google Maps Directions — North Madavilagam
                </span>
                <a
                  href="https://maps.google.com/?q=North+Madavilagam+Vaitheeswarankoil+Tamil+Nadu+609117"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-lg bg-[#D99A32] text-[#4B101D] font-bold text-xs uppercase hover:bg-[#EBB152] transition-colors"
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
      </section>
    </div>
  );
}
