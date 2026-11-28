"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MessageCircle,
  BookOpen,
  Sparkles,
  ShieldCheck,
  Star,
  Award,
  Send,
  CheckCircle2,
  User,
  Phone as PhoneIcon,
  Globe,
  Compass,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function Hero() {
  const { language } = useLanguage();
  const isEn = language === "en";

  // Quick Appointment Form state
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    gender: "male", // default male: right thumb
    language: "Tamil",
  });

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const thumbRule =
      formData.gender === "male"
        ? "Right Thumb (ஆண்களுக்கு வலது கைரேகை)"
        : "Left Thumb (பெண்களுக்கு இடது கைரேகை)";
    const message = `Vanakkam Sri Ganesh Raja Guruji (Sri Agathiya Maha Siva Nadi Jothida Nilayam).%0A%0A*New Consultation Request:*%0A- *Name:* ${
      formData.name || "Seeker"
    }%0A- *Phone:* ${formData.phone || "Not provided"}%0A- *Thumb Impression:* ${thumbRule}%0A- *Preferred Language:* ${
      formData.language
    }%0A%0APlease let me know the leaf search process and consultation timing.`;
    window.open(`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <section
      id="home"
      className="relative min-h-[96vh] flex items-center overflow-hidden py-16 lg:py-24 bg-[#21080F] text-[#FFF9ED]"
    >
      {/* 1. Cinematic Temple Background + Ancient Palm Leaf Overlays */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <Image
          src="/images/hero-temple-astrologers-banner.jpg"
          alt="Divine Heritage - Vaitheeswarankoil Gopuram, Temple Tank & Astrologers"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%] opacity-45 scale-102"
        />
        {/* Deep Burgundy & Royal Maroon Cinematic Atmosphere Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(33, 8, 15, 0.96) 0%, rgba(59, 16, 24, 0.88) 45%, rgba(33, 8, 15, 0.95) 100%)",
          }}
        />

        {/* Floating Subtle Golden Dust Particles */}
        <div className="absolute top-1/4 left-1/6 w-2 h-2 rounded-full bg-[#E8C77E] animate-float-particle" />
        <div className="absolute top-1/3 left-1/3 w-1.5 h-1.5 rounded-full bg-[#D6A64C] animate-float-particle [animation-delay:2s]" />
        <div className="absolute bottom-1/4 right-1/4 w-2.5 h-2.5 rounded-full bg-[#E8C77E] animate-float-particle [animation-delay:3.5s]" />
        <div className="absolute top-1/2 right-1/6 w-1.5 h-1.5 rounded-full bg-[#B85C36] animate-float-particle [animation-delay:1.5s]" />

        {/* Ambient Volumetric Lighting */}
        <div className="absolute top-1/4 left-1/4 w-[550px] h-[550px] bg-[#D6A64C]/12 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-[#B85C36]/15 rounded-full blur-[130px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#21080F]/80 via-transparent to-[#21080F] pointer-events-none" />
      </div>

      {/* 2. Main Content Container (z-10) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Heading, Refined Description & 3 Master CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Sacred Location Pill Badge (Centered on mobile, clean left on desktop, without உ) */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-black/60 border border-[#D6A64C]/70 backdrop-blur-md shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#D6A64C] animate-ping" />
              <span className="text-xs font-black uppercase tracking-widest text-[#E8C77E]">
                {isEn ? "Sri Murugan Thunai • Vaitheeswarankoil" : "ஸ்ரீ முருகன் துணை • வைத்தீஸ்வரன்கோயில்"}
              </span>
            </div>

            {/* Master Headline */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.16] text-[#FFF9ED] drop-shadow-md">
              {isEn ? (
                <>
                  Discover Your Destiny Through the Ancient Wisdom of{" "}
                  <span className="gold-metallic-text">
                    Sri Agathiya Nadi Jothidam
                  </span>
                </>
              ) : (
                <>
                  அகத்திய மாமுனிவரின் திவ்ய வாக்கு —{" "}
                  <span className="gold-metallic-text">
                    வைத்தீஸ்வரன்கோயில் மூல நாடி ஜோதிடம்
                  </span>
                </>
              )}
            </h1>

            {/* Refined Description */}
            <p className="text-[#F8F0DF]/90 text-sm sm:text-base lg:text-lg font-sans leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
              {isEn ? (
                <>
                  Preserved across four generations at North Madavilagam, Vaitheeswarankoil. Deciphered directly by Chief Nadi Astrologer{" "}
                  <strong className="text-[#E8C77E] font-semibold">Sri Ganesh Raja</strong> from Sage Agathiyar's original Palmyra manuscripts. Uncover your soul's karmic timeline, past life deeds, and divine remedies.
                </>
              ) : (
                <>
                  வைத்தீஸ்வரன்கோயில் வடக்கு மடவிளாகத்தில் 4-ஆம் தலைமுறையாகப் பாதுகாக்கப்பட்டு வரும் மூல ஓலைச்சுவடிகள். தலைமை ஜோதிடர்{" "}
                  <strong className="text-[#E8C77E] font-semibold">ஸ்ரீ கணேஷ் ராஜா</strong> அவர்களின் நேரடி கைரேகை சுவடி வாசிப்பு மற்றும் வைத்தீஸ்வரன்கோயில் பரிகாரங்கள்.
                </>
              )}
            </p>

            {/* 3 Master CTA Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              {/* CTA 1: Discover Your Nadi Reading */}
              <Link
                href="/online-reading"
                className="luxury-gold-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider font-extrabold shadow-lg"
              >
                <Compass className="w-4 h-4 fill-current text-[#21080F]" />
                <span>{isEn ? "Discover Your Nadi Reading" : "நாடி வாசிப்பை அறிய"}</span>
              </Link>

              {/* CTA 2: Meet Our Gurus */}
              <a
                href="#astrologers"
                className="luxury-burgundy-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider font-bold shadow-md"
              >
                <User className="w-4 h-4 text-[#E8C77E]" />
                <span>{isEn ? "Meet Our Gurus" : "குருமார்களை அறிய"}</span>
              </a>

              {/* CTA 3: Contact via WhatsApp */}
              <a
                href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                  "Vanakkam Sri Ganesh Raja Guruji. I would like to consult Sri Agathiya Nadi Jothidam."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider font-bold bg-emerald-700/90 hover:bg-emerald-600 text-white border border-emerald-400/40 shadow-md transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>{isEn ? "Contact via WhatsApp" : "வாட்ஸ்அப் தொடர்பு"}</span>
              </a>
            </div>

            {/* 3 Luxury Trust Pills */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              <div className="p-3.5 rounded-xl bg-black/50 border border-[#D6A64C]/40 backdrop-blur-md flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#E8C77E] shrink-0" />
                <div>
                  <h4 className="text-xs font-black text-[#FFF9ED]">
                    {isEn ? "100% Genuine Grantha" : "100% மூல ஓலைச்சுவடி"}
                  </h4>
                  <p className="text-[11px] text-[#F8F0DF]/75 font-sans">
                    {isEn ? "Sage Agathiyar Leaves" : "அகத்தியர் மூலச்சுவடி"}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/50 border border-[#D6A64C]/40 backdrop-blur-md flex items-center gap-3">
                <Award className="w-5 h-5 text-[#E8C77E] shrink-0" />
                <div>
                  <h4 className="text-xs font-black text-[#FFF9ED]">
                    {isEn ? "4th Gen Lineage" : "4-ஆம் தலைமுறை"}
                  </h4>
                  <p className="text-[11px] text-[#F8F0DF]/75 font-sans">
                    {isEn ? "North Madavilagam" : "நேரடி பாரம்பரியம்"}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/50 border border-[#D6A64C]/40 backdrop-blur-md flex items-center gap-3">
                <Star className="w-5 h-5 text-[#E8C77E] fill-[#E8C77E] shrink-0" />
                <div>
                  <h4 className="text-xs font-black text-[#FFF9ED]">
                    {isEn ? "Worldwide Consultations" : "உலகளாவிய ஆன்லைன்"}
                  </h4>
                  <p className="text-[11px] text-[#F8F0DF]/75 font-sans">
                    {isEn ? "High-Clarity Audio & Video" : "தெளிவான ஆடியோ & குறிப்பு"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Floating Consultation Form */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Subtle Gold Ambient Halo */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#D6A64C]/20 via-[#B85C36]/15 to-transparent blur-2xl pointer-events-none" />

              {/* Glassmorphic Consultation Card */}
              <div className="rounded-3xl p-6 sm:p-7 bg-[#21080F]/95 backdrop-blur-xl border-2 border-[#D6A64C]/70 shadow-2xl text-[#FFF9ED] relative z-10">
                
                {/* Card Header */}
                <div className="pb-4 border-b border-[#D6A64C]/30 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-[#E8C77E]">
                      {isEn ? "Fast-Track Consultation" : "விரைவு முன்பதிவு"}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FFF9ED] mt-0.5">
                      {isEn ? "Quick Consultation" : "நாடி ஜோதிட சந்திப்பு"}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#3B1018] border border-[#D6A64C] flex items-center justify-center text-[#E8C77E] shadow-md">
                    <Sparkles className="w-5 h-5 fill-current" />
                  </div>
                </div>

                {/* Form Body */}
                <form onSubmit={handleQuickSubmit} className="mt-4 space-y-3.5 text-xs">
                  {/* Full Name */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[#F8F0DF] uppercase mb-1">
                      {isEn ? "Your Full Name *" : "உங்கள் முழுப் பெயர் *"}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#D6A64C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={isEn ? "e.g. Ramesh Kumar" : "எ.கா. ரமேஷ் குமார்"}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/60 border border-[#D6A64C]/40 text-[#FFF9ED] placeholder-[#F8F0DF]/40 focus:outline-none focus:border-[#E8C77E] text-xs"
                      />
                    </div>
                  </div>

                  {/* Phone / WhatsApp Number */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[#F8F0DF] uppercase mb-1">
                      {isEn ? "WhatsApp Number (with Country Code) *" : "வாட்ஸ்அப் எண் *"}
                    </label>
                    <div className="relative">
                      <PhoneIcon className="w-4 h-4 text-[#D6A64C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 96776 22205"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/60 border border-[#D6A64C]/40 text-[#FFF9ED] placeholder-[#F8F0DF]/40 focus:outline-none focus:border-[#E8C77E] text-xs"
                      />
                    </div>
                  </div>

                  {/* Gender Selection with Thumbprint Rule Reminder */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[#F8F0DF] uppercase mb-1">
                      {isEn ? "Select Gender (Nadi Thumbprint Rule)" : "பாலினம் (கைரேகை விதி)"}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, gender: "male" })}
                        className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${
                          formData.gender === "male"
                            ? "bg-[#D6A64C]/25 border-[#E8C77E] text-[#E8C77E] font-black ring-1 ring-[#D6A64C]"
                            : "bg-black/40 border-[#D6A64C]/30 text-[#F8F0DF]/80 hover:bg-black/60"
                        }`}
                      >
                        <span className="text-xs font-bold">{isEn ? "Male (ஆண்)" : "ஆண்"}</span>
                        <span className="text-[10px] text-[#E8C77E] mt-0.5 font-bold">
                          👉 {isEn ? "Right Thumb" : "வலது கைரேகை"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, gender: "female" })}
                        className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${
                          formData.gender === "female"
                            ? "bg-[#D6A64C]/25 border-[#E8C77E] text-[#E8C77E] font-black ring-1 ring-[#D6A64C]"
                            : "bg-black/40 border-[#D6A64C]/30 text-[#F8F0DF]/80 hover:bg-black/60"
                        }`}
                      >
                        <span className="text-xs font-bold">{isEn ? "Female (பெண்)" : "பெண்"}</span>
                        <span className="text-[10px] text-[#E8C77E] mt-0.5 font-bold">
                          👉 {isEn ? "Left Thumb" : "இடது கைரேகை"}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Preferred Language */}
                  <div>
                    <label className="block text-[11px] font-semibold text-[#F8F0DF] uppercase mb-1">
                      {isEn ? "Preferred Consultation Language" : "ஆலோசனை மொழி"}
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 text-[#D6A64C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        value={formData.language}
                        onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#16040A] border border-[#D6A64C]/40 text-[#FFF9ED] focus:outline-none focus:border-[#E8C77E] text-xs cursor-pointer"
                      >
                        <option value="Tamil">Tamil (தமிழ்)</option>
                        <option value="English">English</option>
                        <option value="Telugu">Telugu (తెలుగు)</option>
                        <option value="Hindi">Hindi (हिंदी)</option>
                        <option value="Kannada">Kannada (ಕನ್ನಡ)</option>
                      </select>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="luxury-gold-btn w-full py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider font-black flex items-center justify-center gap-2 shadow-lg"
                    >
                      <Send className="w-4 h-4 fill-current text-[#21080F]" />
                      <span>{isEn ? "Send Thumbprint on WhatsApp" : "வாட்ஸ்அப்பில் கைரேகை அனுப்புக"}</span>
                    </button>
                  </div>

                  {/* Reassurance Footer */}
                  <div className="pt-2 text-center text-[10px] text-[#F8F0DF]/75 flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>
                      {isEn
                        ? "100% Confidential • Direct reading by Sri Ganesh Raja"
                        : "ரகசியம் பாதுகாக்கப்படுகிறது • ஸ்ரீ கணேஷ் ராஜாவின் நேரடி பதில்"}
                    </span>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
