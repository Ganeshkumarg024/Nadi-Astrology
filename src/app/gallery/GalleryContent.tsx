"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Camera, Eye, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { GALLERY_ITEMS } from "../../data/translations";
import PageHero from "../../components/PageHero";

export default function GalleryContent() {
  const { language } = useLanguage();
  const isEn = language === "en";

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
    { id: "temple", labelEn: "Temple Sanctum", labelTa: "கோயில் சன்னதி" },
  ];

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  return (
    <div className="bg-[#FFF5E6] min-h-screen font-body">
      {/* 1. Page Header Banner */}
      <section className="relative py-16 sm:py-24 bg-[#321019] text-[#FFF5E6] border-b border-[#D99A32]/30 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none">
          <Image
            src="/images/backgrounds/08_cream_temple_lamp_background.jpg"
            alt="Sanctum Library"
            fill
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#321019]/80" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4B101D] border border-[#D99A32] text-[#D99A32] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Camera className="w-3.5 h-3.5 fill-current" />
            <span>{isEn ? "Sanctum Gallery" : "புகைப்பட கேலரி"}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#FFF5E6] drop-shadow-md">
            {isEn ? (
              <>
                Sanctum, Manuscripts & <br />
                <span className="text-[#D99A32]">Lineage Gallery</span>
              </>
            ) : (
              <>
                சன்னதி, ஓலைச்சுவடிகள் & <br />
                <span className="text-[#D99A32]">புகைப்பட கேலரி</span>
              </>
            )}
          </h1>
          <p className="mt-4 text-[#F2DFC0] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {isEn
              ? "Photographic glimpse into our North Madavilagam library, ancestral palm leaves, and sacred pujas."
              : "வடக்கு மடவிளாக நூலகம், மூல ஓலைச்சுவடிகள் மற்றும் பாரம்பரிய சுவடி வாசிப்பின் புகைப்படங்கள்."}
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
              {isEn ? cat.labelEn : cat.labelTa}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Photo Grid */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={idx}
              onClick={() =>
                setLightboxItem({
                  image: item.image,
                  title: isEn ? item.titleEn : item.titleTa,
                  desc: isEn ? item.descEn : item.descTa,
                })
              }
              className="card-ivory overflow-hidden bg-white cursor-pointer group hover:-translate-y-1.5 transition-all shadow-sm"
            >
              <div className="relative aspect-[4/3] w-full bg-[#FFF5E6] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.titleEn}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-108 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#321019]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Eye className="w-8 h-8 text-[#D99A32]" />
                </div>
              </div>
              <div className="p-4 text-center">
                <h3 className="font-heading text-base font-bold text-[#4B101D]">
                  {isEn ? item.titleEn : item.titleTa}
                </h3>
                <p className="text-xs text-[#6B4535] mt-1 line-clamp-1">
                  {isEn ? item.descEn : item.descTa}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-5 max-w-2xl w-full border-2 border-[#D99A32] shadow-2xl relative cursor-default space-y-3"
          >
            <button
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-[#FFF5E6] hover:bg-[#D99A32] text-[#4B101D] transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#FFF5E6]">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.title}
                fill
                className="object-cover"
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
