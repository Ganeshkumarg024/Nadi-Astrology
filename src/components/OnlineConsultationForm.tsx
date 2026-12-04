"use client";

import { localizedText } from "@/utils/localization";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  Sparkles,
  Fingerprint,
  Upload,
  MessageCircle,
  CheckCircle,
  User,
  Phone,
  Globe,
  MapPin,
  Calendar,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function OnlineConsultationForm() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const [gender, setGender] = useState<"male" | "female">("male");
  const [fullName, setFullName] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredLang, setPreferredLang] = useState("Tamil");
  const [mode, setMode] = useState<"online" | "in_person">("online");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const languageNames = { en: "English", ta: "Tamil", hi: "Hindi", te: "Telugu", ml: "Malayalam" } as const;
    setPreferredLang(languageNames[language]);
  }, [language]);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const genderText = gender === "male" ? "Male (Right Thumb)" : "Female (Left Thumb)";
    const modeText = mode === "online" ? "Online Consultation (Audio/Video)" : "In-Person Visit at Vaitheeswarankoil";

    const message = `*Sri Agathiya Maha Siva Nadi Jothidam Consultation Booking*
----------------------------------------
*Name:* ${fullName || "Seeker"}
*Gender & Thumb:* ${genderText}
${dob ? `*DOB:* ${dob}\n` : ""}*WhatsApp:* ${phone}
*Preferred Language:* ${preferredLang}
*Mode:* ${modeText}
${query ? `*Query:* ${query}\n` : ""}*Thumbprint Attached:* ${fileName ? "Yes (Attached in WhatsApp)" : "Sending directly in chat"}
----------------------------------------
*Center:* Sri Agathiya Maha Siva Nadi Jothida Nilayam
*Chief Astrologer:* Sri Ganesh Raja, Vaitheeswarankoil`;

    const encoded = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encoded}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <section id="consultation" className="relative py-20 sm:py-28 bg-warmIvory-100 text-teakCharcoal border-b border-templeGold/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-warmIvory-200 border border-templeGold text-templeMaroon text-xs font-extrabold uppercase tracking-widest mb-3 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-sacredSaffron fill-sacredSaffron" />
            <span>{localizedText(language, "Online & In-Person Reading", "நேரடி & ஆன்லைன் முன்பதிவு")}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-templeMaroon">
            {isEn ? (
              <>
                Book Your Leaf Search With{" "}
                <span className="warm-gold-text underline decoration-templeGold/60 decoration-4 underline-offset-8">
                  Complete Confidence
                </span>
              </>
            ) : (
              <>
                முழு நம்பிக்கையுடன் உங்கள்{" "}
                <span className="warm-gold-text underline decoration-templeGold/60 decoration-4 underline-offset-8">
                  சுவடி முன்பதிவு
                </span>
              </>
            )}
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-templeGold to-sacredSaffron mx-auto mt-4 rounded-full" />
          <p className="mt-4 text-teakCharcoal-muted text-base sm:text-lg font-sans">
            {localizedText(language, "Submit your thumbprint photo below. Instantly generate your consultation dossier and connect directly with Chief Astrologer Sri Ganesh Raja on WhatsApp.", "உங்கள் பெருவிரல் ரேகையை கீழே பதிவு செய்து, நேரடியாக தலைமை ஜோதிடர் ஸ்ரீ கணேஷ் ராஜாவிடம் ஆலோசனையை தொடங்குங்கள்.")}
          </p>
        </div>

        {/* High-Contrast Warm 3D Split Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          {/* Left Column: Visual Thumb Guide & Trust Card */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-templeMaroon to-templeMaroon-dark text-warmIvory-50 border-2 border-templeGold shadow-warm-maroon">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sacredSaffron to-templeGold text-templeMaroon flex items-center justify-center font-bold shadow-md">
                  <Fingerprint className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-warmIvory-50">
                    {localizedText(language, "Visual Thumb Guide", "கைரேகை பதிவு முறை")}
                  </h3>
                  <p className="text-xs text-templeGold-light font-medium">
                    {localizedText(language, "Vedic Shastra Guidelines", "அகத்திய நாடி சாஸ்திர நியதி")}
                  </p>
                </div>
              </div>

              {/* Gender Visual Rule Cards */}
              <div className="space-y-3.5">
                <div className="p-4 rounded-2xl bg-black/25 border border-templeGold/40 backdrop-blur-md">
                  <span className="text-[11px] font-black uppercase text-sacredSaffron-light tracking-wider block mb-1">
                    {localizedText(language, "FOR MEN / ஆண்களுக்கு", "ஆண்களுக்கு")}
                  </span>
                  <p className="font-serif text-base font-bold text-warmIvory-50">
                    {localizedText(language, "RIGHT Thumb Impression", "வலது கை பெருவிரல் ரேகை")}
                  </p>
                  <p className="text-xs text-warmIvory-200 mt-0.5">
                    {localizedText(language, "Surya Nadi (Solar Vitality & Wisdom)", "சூரிய நாடி தத்துவத்தை குறிக்கிறது")}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/25 border border-templeGold/40 backdrop-blur-md">
                  <span className="text-[11px] font-black uppercase text-sacredSaffron-light tracking-wider block mb-1">
                    {localizedText(language, "FOR WOMEN / பெண்களுக்கு", "பெண்களுக்கு")}
                  </span>
                  <p className="font-serif text-base font-bold text-warmIvory-50">
                    {localizedText(language, "LEFT Thumb Impression", "இடது கை பெருவிரல் ரேகை")}
                  </p>
                  <p className="text-xs text-warmIvory-200 mt-0.5">
                    {localizedText(language, "Chandra Nadi (Lunar Intuition & Grace)", "சந்திர நாடி தத்துவத்தை குறிக்கிறது")}
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-black/20 border border-templeGold/30 text-xs text-warmIvory-100 space-y-2">
                <p className="font-bold text-templeGold-light">
                  {localizedText(language, "Simple 3-Step Preparation:", "3 எளிய வழிமுறைகள்:")}
                </p>
                <p>1. Press thumb lightly on stamp ink pad (blue/black).</p>
                <p>2. Stamp clearly on plain white paper without smudging.</p>
                <p>3. Take a sharp mobile photo and upload below or send on WhatsApp.</p>
              </div>
            </div>

            <div className="pt-6 border-t border-templeGold/30 flex items-center justify-between text-xs font-bold text-warmIvory-50">
              <span>{localizedText(language, "Direct WhatsApp Line:", "வாட்ஸ்அப் எண்:")}</span>
              <span className="text-templeGold-bright">{CLIENT_DATA.primaryPhone}</span>
            </div>
          </div>

          {/* Right Column: Form Inputs & WhatsApp Submit */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="warm-3d-card p-6 sm:p-8 rounded-3xl space-y-5"
            >
              {/* Gender Selector */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-templeMaroon mb-2">
                  {localizedText(language, "1. Select Gender (Mandatory Rule)", "1. பாலினம் தேர்வு செய்க (முக்கிய விதி)")}
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setGender("male")}
                    className={`flex items-center justify-center gap-2 p-3.5 rounded-2xl border-2 font-bold text-sm transition-all ${
                      gender === "male"
                        ? "warm-maroon-btn border-templeGold shadow-md"
                        : "bg-warmIvory-50 text-teakCharcoal border-templeGold/40 hover:bg-warmIvory-100"
                    }`}
                  >
                    <User className="w-4 h-4" />
                    <span>{localizedText(language, "Male (Right Thumb)", "ஆண் (வலது ரேகை)")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setGender("female")}
                    className={`flex items-center justify-center gap-2 p-3.5 rounded-2xl border-2 font-bold text-sm transition-all ${
                      gender === "female"
                        ? "warm-maroon-btn border-templeGold shadow-md"
                        : "bg-warmIvory-50 text-teakCharcoal border-templeGold/40 hover:bg-warmIvory-100"
                    }`}
                  >
                    <User className="w-4 h-4" />
                    <span>{localizedText(language, "Female (Left Thumb)", "பெண் (இடது ரேகை)")}</span>
                  </button>
                </div>
              </div>

              {/* Full Name & WhatsApp Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-teakCharcoal mb-1.5">
                    {localizedText(language, "Full Name", "முழு பெயர்")} *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3.5 top-3.5 text-templeGold-dark" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={localizedText(language, "Your Name", "உங்கள் பெயர்")}
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-warmIvory-50 border border-templeGold/50 focus:border-templeMaroon text-sm text-teakCharcoal outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-teakCharcoal mb-1.5">
                    {localizedText(language, "WhatsApp Number", "வாட்ஸ்அப் எண்")} *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3.5 top-3.5 text-templeGold-dark" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-warmIvory-50 border border-templeGold/50 focus:border-templeMaroon text-sm text-teakCharcoal outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Language & Mode */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-teakCharcoal mb-1.5">
                    {localizedText(language, "Preferred Language", "விளக்க மொழி")}
                  </label>
                  <select
                    value={preferredLang}
                    onChange={(e) => setPreferredLang(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-warmIvory-50 border border-templeGold/50 focus:border-templeMaroon text-sm text-teakCharcoal outline-none"
                  >
                    <option value="Tamil">தமிழ் (Tamil)</option>
                    <option value="English">English</option>
                    <option value="Hindi">हिंदी (Hindi)</option>
                    <option value="Telugu">తెలుగు (Telugu)</option>
                    <option value="Malayalam">മലയാളം (Malayalam)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-teakCharcoal mb-1.5">
                    {localizedText(language, "Consultation Mode", "ஆலோசனை முறை")}
                  </label>
                  <select
                    value={mode}
                    onChange={(e) => setMode(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl bg-warmIvory-50 border border-templeGold/50 focus:border-templeMaroon text-sm text-teakCharcoal outline-none"
                  >
                    <option value="online">Online (Audio / Video Call)</option>
                    <option value="in_person">In-Person (Visit Vaitheeswarankoil)</option>
                  </select>
                </div>
              </div>

              {/* Thumbprint Upload Dropzone */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-templeMaroon mb-1.5">
                  {localizedText(language, `Upload ${gender === "male" ? "RIGHT" : "LEFT"} Thumb Impression Photo`, `${gender === "male" ? "வலது" : "இடது"} பெருவிரல் ரேகை புகைப்பட பதிவேற்றம்`)}
                </label>
                <div className="relative border-2 border-dashed border-templeGold rounded-2xl p-5 bg-warmIvory-50 hover:bg-warmIvory-100 text-center cursor-pointer transition-colors">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  {previewImage ? (
                    <div className="flex flex-col items-center">
                      <div className="relative w-24 h-24 rounded-lg overflow-hidden border-2 border-templeGold mb-2 shadow-sm">
                        <Image src={previewImage} alt="Thumb preview" fill className="object-cover" />
                      </div>
                      <p className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" />
                        <span>{fileName}</span>
                      </p>
                      <p className="text-[10px] text-teakCharcoal-light">Click to change photo</p>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <Upload className="mx-auto h-8 w-8 text-sacredSaffron" />
                      <p className="text-xs font-bold text-templeMaroon">
                        {localizedText(language, "Click or drag thumbprint photo here", "கைரேகை புகைப்படத்தை பதிவேற்ற கிளிக் செய்யவும்")}
                      </p>
                      <p className="text-[10px] text-teakCharcoal-light">JPG, PNG, WebP up to 10MB</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="warm-gold-btn w-full py-4 px-6 rounded-2xl text-templeMaroon-dark font-black text-sm uppercase tracking-wider shadow-lg flex items-center justify-center gap-2.5 transition-transform transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <MessageCircle className="w-5 h-5 fill-current text-templeMaroon" />
                <span>
                  {localizedText(language, "Continue on WhatsApp (+91 96776 22205)", "வாட்ஸ்அப்பில் தொடர்ந்து பேசவும்")}
                </span>
              </button>

              <p className="text-[11px] text-center text-teakCharcoal-light">
                {localizedText(language, "🔒 Your thumb impression & details remain 100% sacred, private & confidential.", "🔒 உங்கள் கைரேகையும் விபரங்களும் 100% ரகசியமாக பாதுகாக்கப்படும்.")}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
