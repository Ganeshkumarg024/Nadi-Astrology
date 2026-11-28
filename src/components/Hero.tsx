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
      className="relative min-h-[95vh] flex items-center overflow-hidden py-14 lg:py-24 bg-[#120204] text-white"
    >
      {/* 1. Full-Bleed Panoramic Custom Temple Banner Background */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <Image
          src="/images/hero-temple-astrologers-banner.jpg"
          alt="Vaitheeswarankoil Gopuram, Temple Tank & Chief Astrologers Banner"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_35%] opacity-55 scale-102"
        />
        {/* Layered Gradient: darker on the left for text readability, subtle translucent overlay on the right so the temple and astrologers shine */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(14, 2, 4, 0.96) 0%, rgba(24, 4, 8, 0.90) 42%, rgba(14, 2, 4, 0.65) 100%)",
          }}
        />
        {/* Subtle top & bottom vignette for seamless section transitions */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#100204]/80 via-transparent to-[#120204] pointer-events-none" />
        
        {/* Golden volumetric ambient glow */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-templeGold/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-sacredSaffron/15 rounded-full blur-[130px]" />
      </div>

      {/* 2. Main Hero Content Container (z-10) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
          
          {/* Left Column: Heading, Subtitle & Action CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Sacred Location Pill Badge (Without உ) */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/65 border border-templeGold/80 backdrop-blur-md shadow-lg">
              <span className="w-2 h-2 rounded-full bg-sacredSaffron-bright animate-ping" />
              <span className="text-xs font-black uppercase tracking-widest text-templeGold-bright">
                {isEn ? "Sri Murugan Thunai • Vaitheeswarankoil" : "ஸ்ரீ முருகன் துணை • வைத்தீஸ்வரன்கோயில்"}
              </span>
            </div>

            {/* Oversized High-Contrast Serif Headline */}
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.16] text-white drop-shadow-lg">
              {isEn ? (
                <>
                  Best Vaitheeswarankoil Nadi Jothidam —{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright via-[#FFD770] to-sacredSaffron-light">
                    Sri Agathiya Maha Siva Nadi
                  </span>
                </>
              ) : (
                <>
                  வைத்தீஸ்வரன்கோயில் தலைமை{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright via-[#FFD770] to-sacredSaffron-light">
                    அகத்திய மகா சிவ நாடி ஜோதிடம்
                  </span>
                </>
              )}
            </h1>

            {/* Subheadline with Pure High-Contrast Warm White Text */}
            <p className="text-warmIvory-50 text-sm sm:text-base lg:text-lg font-sans leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal drop-shadow-sm">
              {isEn ? (
                <>
                  Authored thousands of years ago by{" "}
                  <strong className="text-templeGold-bright font-bold">Sage Agathiyar</strong> and preserved
                  across 4 generations. Deciphered directly by Chief Nadi Astrologer{" "}
                  <strong className="text-templeGold-bright font-bold">Sri Ganesh Raja</strong> at North
                  Madavilagam, Vaitheeswarankoil. Genuine ancestral palm-leaf predictions & worldwide online
                  consultations.
                </>
              ) : (
                <>
                  அகத்திய மாமுனிவர் அருளிய மூல ஓலைச்சுவடிகளை, 4-ஆம் தலைமுறையாகப் பாதுகாத்து வரும் தலைமை
                  ஜோதிடர் <strong className="text-templeGold-bright font-bold">ஸ்ரீ கணேஷ் ராஜா</strong> அவர்களின்
                  நேரடி கைரேகை நாடி வாசிப்பு. வடக்கு மடவிளாகம், வைத்தீஸ்வரன்கோயில்.
                </>
              )}
            </p>

            {/* Dual High-Impact Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                  "Vanakkam Sri Ganesh Raja Guruji. I would like to consult Sri Agathiya Maha Siva Nadi Jothidam. Please guide me on submitting my thumb impression."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="warm-gold-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider font-black shadow-xl"
              >
                <MessageCircle className="w-5 h-5 fill-current text-templeMaroon-dark" />
                <span>{isEn ? "WhatsApp Consultation" : "வாட்ஸ்அப் ஆலோசனை"}</span>
              </a>

              <Link
                href="/12-kandams"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider font-extrabold bg-white/10 hover:bg-white/20 text-white border-2 border-templeGold/70 backdrop-blur-md transition-all shadow-lg"
              >
                <BookOpen className="w-4 h-4 text-templeGold-bright" />
                <span>{isEn ? "Explore 12 Kandams" : "12 காண்டங்கள் விளக்கம்"}</span>
              </Link>
            </div>

            {/* 3 High-Trust Badges */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
              <div className="p-3.5 rounded-xl bg-black/65 border border-templeGold/50 backdrop-blur-md flex items-center gap-3 shadow-md">
                <ShieldCheck className="w-6 h-6 text-templeGold-bright shrink-0" />
                <div>
                  <h4 className="text-xs font-black text-white">
                    {isEn ? "100% Genuine Grantha" : "100% மூல ஓலைச்சுவடி"}
                  </h4>
                  <p className="text-[11px] text-warmIvory-200">
                    {isEn ? "Sage Agathiyar Leaves" : "அகத்தியர் மூலச்சுவடி"}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/65 border border-templeGold/50 backdrop-blur-md flex items-center gap-3 shadow-md">
                <Award className="w-6 h-6 text-sacredSaffron-bright shrink-0" />
                <div>
                  <h4 className="text-xs font-black text-white">
                    {isEn ? "4th Gen Heritage" : "4-ஆம் தலைமுறை"}
                  </h4>
                  <p className="text-[11px] text-warmIvory-200">
                    {isEn ? "Vaitheeswarankoil Center" : "நேரடி பாரம்பரியம்"}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-black/65 border border-templeGold/50 backdrop-blur-md flex items-center gap-3 shadow-md">
                <Star className="w-6 h-6 text-templeGold-bright fill-templeGold-bright shrink-0" />
                <div>
                  <h4 className="text-xs font-black text-white">
                    {isEn ? "Worldwide Online" : "உலகளாவிய ஆன்லைன்"}
                  </h4>
                  <p className="text-[11px] text-warmIvory-200">
                    {isEn ? "High-Clarity Audio / Video" : "தெளிவான ஆடியோ & குறிப்பு"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Appointment Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Golden Ambient Aura */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-templeGold/20 via-sacredSaffron/20 to-transparent blur-xl pointer-events-none" />

              {/* Glass Quick Appointment Card */}
              <div className="rounded-3xl p-6 sm:p-7 bg-[#160408]/95 backdrop-blur-xl border-2 border-templeGold/80 shadow-2xl text-white relative z-10">
                
                {/* Card Header */}
                <div className="pb-4 border-b border-templeGold/40 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-widest text-sacredSaffron-light">
                      {isEn ? "Fast-Track Consultation" : "விரைவு முன்பதிவு"}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
                      {isEn ? "Quick Appointment" : "நாடி ஜோதிட சந்திப்பு"}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-templeMaroon border border-templeGold flex items-center justify-center text-templeGold-bright shadow-md">
                    <Sparkles className="w-5 h-5 fill-current" />
                  </div>
                </div>

                {/* Form Body */}
                <form onSubmit={handleQuickSubmit} className="mt-4 space-y-3.5 text-xs">
                  {/* Full Name */}
                  <div>
                    <label className="block text-[11px] font-bold text-warmIvory-100 uppercase mb-1">
                      {isEn ? "Your Full Name *" : "உங்கள் முழுப் பெயர் *"}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-templeGold absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={isEn ? "e.g. Ramesh Kumar" : "எ.கா. ரமேஷ் குமார்"}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/60 border border-templeGold/50 text-white placeholder-warmIvory-200/50 focus:outline-none focus:border-templeGold-bright text-xs"
                      />
                    </div>
                  </div>

                  {/* Phone / WhatsApp Number */}
                  <div>
                    <label className="block text-[11px] font-bold text-warmIvory-100 uppercase mb-1">
                      {isEn ? "WhatsApp Number (with Country Code) *" : "வாட்ஸ்அப் எண் *"}
                    </label>
                    <div className="relative">
                      <PhoneIcon className="w-4 h-4 text-templeGold absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 96776 22205"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/60 border border-templeGold/50 text-white placeholder-warmIvory-200/50 focus:outline-none focus:border-templeGold-bright text-xs"
                      />
                    </div>
                  </div>

                  {/* Gender Selection with Thumbprint Rule Reminder */}
                  <div>
                    <label className="block text-[11px] font-bold text-warmIvory-100 uppercase mb-1">
                      {isEn ? "Select Gender (Nadi Thumbprint Rule)" : "பாலினம் (கைரேகை விதி)"}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, gender: "male" })}
                        className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${
                          formData.gender === "male"
                            ? "bg-templeGold/30 border-templeGold-bright text-templeGold-bright font-black ring-1 ring-templeGold"
                            : "bg-black/40 border-templeGold/30 text-warmIvory-200 hover:bg-black/60"
                        }`}
                      >
                        <span className="text-xs font-bold">{isEn ? "Male (ஆண்)" : "ஆண்"}</span>
                        <span className="text-[10px] text-sacredSaffron-light mt-0.5 font-bold">
                          👉 {isEn ? "Right Thumb" : "வலது கைரேகை"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, gender: "female" })}
                        className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center justify-center ${
                          formData.gender === "female"
                            ? "bg-templeGold/30 border-templeGold-bright text-templeGold-bright font-black ring-1 ring-templeGold"
                            : "bg-black/40 border-templeGold/30 text-warmIvory-200 hover:bg-black/60"
                        }`}
                      >
                        <span className="text-xs font-bold">{isEn ? "Female (பெண்)" : "பெண்"}</span>
                        <span className="text-[10px] text-sacredSaffron-light mt-0.5 font-bold">
                          👉 {isEn ? "Left Thumb" : "இடது கைரேகை"}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Preferred Language */}
                  <div>
                    <label className="block text-[11px] font-bold text-warmIvory-100 uppercase mb-1">
                      {isEn ? "Preferred Consultation Language" : "ஆலோசனை மொழி"}
                    </label>
                    <div className="relative">
                      <Globe className="w-4 h-4 text-templeGold absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <select
                        value={formData.language}
                        onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0F0204] border border-templeGold/50 text-white focus:outline-none focus:border-templeGold text-xs cursor-pointer"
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
                      className="warm-gold-btn w-full py-3.5 px-4 rounded-xl text-xs uppercase tracking-wider font-black flex items-center justify-center gap-2 shadow-lg"
                    >
                      <Send className="w-4 h-4 fill-current text-templeMaroon-dark" />
                      <span>{isEn ? "Send Thumbprint on WhatsApp" : "வாட்ஸ்அப்பில் கைரேகை அனுப்புக"}</span>
                    </button>
                  </div>

                  {/* Reassurance Footer */}
                  <div className="pt-2 text-center text-[10px] text-warmIvory-200 flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>
                      {isEn
                        ? "100% Confidential • Direct reply by Sri Ganesh Raja"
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
