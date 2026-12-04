"use client";

import { localizedText } from "@/utils/localization";

import React, { useState } from "react";
import Image from "next/image";
import { Camera, Eye, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { GALLERY_ITEMS } from "../../data/translations";
import PageHero from "../../components/PageHero";

export default function GalleryContent() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxItem, setLightboxItem] = useState<{
    image: string;
    title: string;
    desc: string;
  } | null>(null);

  const categories = [
    { id: "all", labelEn: "All Photographs", labelTa: "அனைத்தும்" },
    { id: "astrologers", labelEn: "Chief Astrologers", labelTa: "தலைமை ஜோதிடர்கள்" },
    { id: "manuscripts", labelEn: "Palm Leaf Manuscripts", labelTa: "மூல ஓலைச்சுவடிகள்" },
    { id: "reading", labelEn: "Sacred Readings", labelTa: "சுவடி வாசிப்பு" },
    { id: "temple", labelEn: "Temple Sanctum", labelTa: "கோயில் சன்னதி" },
    { id: "center", labelEn: "Our Center", labelTa: "எங்கள் நிலையம்" },
  ];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  return (
    <div className="bg-[#FFF5E6] min-h-screen font-body">
      {/* 1. Page Header Banner */}
      <section className="relative py-16 sm:py-24 bg-[#321019] text-[#FFF5E6] border-b border-[#D99A32]/30 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <Image
            src="/images/backgrounds/08_cream_temple_lamp_background.jpg"
            alt="Sanctum Library"
            fill
            priority
            className="object-cover object-center opacity-70"
          />
          <div className="page-banner-overlay absolute inset-0" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B101D] border border-[#D99A32] text-[#D99A32] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Camera className="w-3.5 h-3.5 fill-current" />
            <span>{localizedText(language, "Sanctum Gallery", "புகைப்பட கேலரி")}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFF5E6] drop-shadow-md">
            {localizedText(language, "Sanctum, Manuscripts & Lineage Gallery", "சன்னதி, ஓலைச்சுவடிகள் & புகைப்பட கேலரி")}
          </h1>
          <p className="mt-4 text-[#F2DFC0] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {localizedText(language, "Photographic glimpse into our North Madavilagam library, ancestral palm leaves, and sacred pujas.", "வடக்கு மடவிளாக நூலகம், மூல ஓலைச்சுவடிகள் மற்றும் பாரம்பரிய சுவடி வாசிப்பின் புகைப்படங்கள்.")}
          </p>
        </div>
      </section>

      <section className="bg-[#FFF9EF] py-8 sm:py-10 border-b border-[#D99A32]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B56D16]">
            {localizedText(language, "A living palm-leaf tradition", "வாழும் ஓலைச்சுவடி மரபு")}
          </p>
          <h2 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-[#4B101D]">
            {localizedText(language, "What is Nadi Jothidam?", "நாடி ஜோதிடம் என்றால் என்ன?")}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#6B4535]">
            {localizedText(language, "Nadi Jothidam is a traditional form of Tamil astrology associated with palm-leaf manuscripts attributed to sages. At our center, a reader helps seekers look for a matching leaf using their thumb impression, then explains the verses and available guidance in a personal consultation.", "நாடி ஜோதிடம் என்பது முனிவர்களால் எழுதப்பட்டதாகக் கருதப்படும் ஓலைச்சுவடிகளுடன் தொடர்புடைய பாரம்பரியத் தமிழ் ஜோதிட முறையாகும். எங்கள் நிலையத்தில், கைரேகையின் அடிப்படையில் பொருந்தும் சுவடியைத் தேடி, அதிலுள்ள பாடல்களையும் வழிகாட்டுதலையும் தனிப்பட்ட ஆலோசனையில் விளக்குகிறோம்.")}
          </p>
        </div>
      </section>

      {/* 2. Filter Pills */}
      <section className="py-8 bg-white border-b border-[#D99A32]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat.id
                  ? "btn-primary-burgundy shadow-sm"
                  : "bg-[#FFF5E6] text-[#4B101D] border border-[#D99A32]/40"
              }`}
            >
              {localizedText(language, cat.labelEn, cat.labelTa)}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Photo Grid */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                setLightboxItem({
                  image: item.image,
                  title: localizedText(language, item.titleEn, item.titleTa),
                  desc: localizedText(language, item.descEn, item.descTa),
                })
              }
              aria-label={`${localizedText(language, "Open photograph:", "புகைப்படத்தைத் திறக்கவும்:")} ${localizedText(language, item.titleEn, item.titleTa)}`}
              className="card-ivory overflow-hidden bg-white cursor-pointer group hover:-translate-y-1.5 transition-all shadow-sm text-left"
            >
              <div
                className={`relative w-full overflow-hidden bg-[#321019]/[0.04] ${
                  item.mediaShape === "square"
                    ? "aspect-square"
                    : item.mediaShape === "portrait"
                      ? "aspect-[3/4]"
                      : item.mediaShape === "document"
                        ? "aspect-[4/5] bg-[#f4ead8]"
                        : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={localizedText(language, item.titleEn, item.titleTa)}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-contain group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#321019]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Eye className="w-8 h-8 text-[#D99A32]" />
                </div>
              </div>
              <div className="p-4 text-center">
                <h3 className="font-heading text-base font-bold text-[#4B101D]">
                  {localizedText(language, item.titleEn, item.titleTa)}
                </h3>
                <p className="text-xs text-[#6B4535] mt-1 line-clamp-2">
                  {localizedText(language, item.descEn, item.descTa)}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          data-modal-open="true"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-5 max-w-5xl w-full border-2 border-[#D99A32] shadow-2xl relative cursor-default space-y-3"
          >
            <button
              onClick={() => setLightboxItem(null)}
              aria-label={localizedText(language, "Close image preview", "பட முன்னோட்டத்தை மூடு")}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#FFF5E6] hover:bg-[#D99A32] text-[#4B101D] transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative h-[min(72vh,760px)] w-full rounded-2xl overflow-hidden bg-[#321019]">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.title}
                fill
                className="object-contain"
              />
            </div>
            <div className="pt-2">
              <h3 className="font-heading text-xl font-bold text-[#4B101D]">
                {lightboxItem.title}
              </h3>
              <p className="text-xs text-[#6B4535] mt-1 leading-relaxed">
                {lightboxItem.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
