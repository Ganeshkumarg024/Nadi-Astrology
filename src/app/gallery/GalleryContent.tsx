"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Sparkles, Camera, Eye, X } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { GALLERY_ITEMS } from "../../data/translations";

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
    <div className="bg-warmIvory-100 min-h-screen">
      {/* 1. Page Header Banner */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-r from-[#1C0709] via-[#3E1418] to-[#1C0709] text-warmIvory-50 border-b-2 border-templeGold/50 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <Image
            src="/images/astrologer-library.jpeg"
            alt="Library"
            fill
            className="object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-black/50 border border-templeGold text-templeGold-bright text-xs font-bold uppercase tracking-wider mb-4">
            <Camera className="w-4 h-4 fill-current" />
            <span>{isEn ? "Sanctum Gallery" : "புகைப்பட கேலரி"}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-warmIvory-50">
            {isEn ? (
              <>
                Sanctum, Manuscripts &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright to-sacredSaffron-light">
                  Lineage Gallery
                </span>
              </>
            ) : (
              <>
                சன்னதி, ஓலைச்சுவடிகள் &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-templeGold-bright to-sacredSaffron-light">
                  ஜோதிட நிலைய புகைப்படங்கள்
                </span>
              </>
            )}
          </h1>
          <p className="mt-4 text-warmIvory-200 text-sm sm:text-base max-w-2xl mx-auto font-sans leading-relaxed">
            {isEn
              ? "A visual journey into our sacred temple shrine at North Madavilagam, Vaitheeswarankoil, our authentic Olai Chuvadi manuscripts, and chief astrologers."
              : "வைத்தீஸ்வரன்கோயில் வடக்கு மடவிளாகத்தில் அமைந்துள்ள எங்கள் ஆலயம், அரிய மூல ஓலைச்சுவடிகள் மற்றும் தலைமை ஜோதிடர்களின் புகைப்படங்கள்."}
          </p>
        </div>
      </section>

      {/* 2. Filter Pills */}
      <div className="sticky top-[86px] z-30 bg-warmIvory-50/95 backdrop-blur-md border-b border-templeGold/30 py-3 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-2 sm:gap-3 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? "bg-templeMaroon text-templeGold-bright border border-templeGold shadow-md"
                  : "bg-warmIvory-100 text-teakCharcoal hover:bg-warmIvory-200 border border-templeGold/30"
              }`}
            >
              {isEn ? cat.labelEn : cat.labelTa}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Photos Grid */}
      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() =>
                setLightboxItem({
                  image: item.image,
                  title: isEn ? item.titleEn : item.titleTa,
                  desc: isEn ? item.descEn : item.descTa,
                })
              }
              className="warm-3d-card rounded-2xl overflow-hidden group cursor-pointer hover:-translate-y-1 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] w-full bg-warmIvory-200 overflow-hidden">
                <Image
                  src={item.image}
                  alt={isEn ? item.titleEn : item.titleTa}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="p-3 rounded-full bg-templeMaroon/80 text-templeGold-bright border border-templeGold">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5 bg-warmIvory-50">
                <h3 className="font-display text-base sm:text-lg font-bold text-templeMaroon group-hover:text-sacredSaffron transition-colors">
                  {isEn ? item.titleEn : item.titleTa}
                </h3>
                <p className="mt-1 text-xs text-teakCharcoal-muted line-clamp-2 font-sans">
                  {isEn ? item.descEn : item.descTa}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-warmIvory-50 border-2 border-templeGold shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 text-white hover:bg-black"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-[55vh] sm:h-[65vh] w-full bg-black">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.title}
                fill
                className="object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 bg-warmIvory-50 border-t border-templeGold/30">
              <h3 className="font-display text-xl font-bold text-templeMaroon">
                {lightboxItem.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-teakCharcoal-muted font-sans">
                {lightboxItem.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
