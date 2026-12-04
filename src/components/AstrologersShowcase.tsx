"use client";

import { localizedText } from "@/utils/localization";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ArrowRight, MessageCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { CLIENT_DATA } from "../data/translations";

export default function AstrologersShowcase() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const astrologers = [
    {
      name: localizedText(language, "Sri Ganesh Raja", "ஸ்ரீ கணேஷ் ராஜா"),
      role: localizedText(language, "Chief Nadi Astrologer", "தலைமை நாடி ஜோதிடர்"),
      image: "/images/astrologers/sri-ganesh-raja-manuscript.png",
      rating: "4.9",
      reviews: localizedText(language, "2k+ reviews", "2,000+ பக்தர்கள்"),
      descEn: "4th generation hereditary palm-leaf reader deciphering Sage Agathiyar's divine verses directly.",
      descTa: "அகத்தியரின் மூல ஓலைச்சுவடிகளை நேரடியாக வாசித்து பலன் கூறும் 4-ஆம் தலைமுறை தலைமை ஜோதிடர்.",
    },
    {
      name: localizedText(language, "Sri Ganesh Raja", "ஸ்ரீ கணேஷ் ராஜா"),
      role: localizedText(language, "Senior Grantha Scholar", "முதுநிலை சுவடி பண்டிதர்"),
      image: "/images/astrologers/sri-ganesh-raja-senior-scholar.jpg",
      rating: "4.9",
      reviews: localizedText(language, "1k+ reviews", "1,000+ பக்தர்கள்"),
      descEn: "Master of 108 thumbprint classifications and Vaitheeswarankoil Shanthi Kandam pariharam rituals.",
      descTa: "108 பெருவிரல் கைரேகை சாஸ்திர நிபுணர் மற்றும் வைத்தீஸ்வரன்கோயில் பரிகார குரு.",
    },
  ];

  return (
    <section id="astrologers" className="py-16 sm:py-24 bg-[#FFF5E6] font-body border-b border-[#D99A32]/25 relative overflow-hidden">
      
      {/* Background Temple Silhouette from Reference Assets */}
      <div className="absolute left-0 top-0 bottom-0 w-full sm:w-1/2 opacity-55 pointer-events-none overflow-hidden">
        <Image
          src="/images/backgrounds/14_cream_temple_silhouette.jpg"
          alt="Ancient Temple Silhouette"
          fill
          sizes="50vw"
          className="object-cover object-right"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFF5E6]/20 to-[#FFF5E6]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Heading, Description & Button with Temple Backdrop */}
          <div className="lg:col-span-4 space-y-5 text-center lg:text-left">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#4B101D] leading-tight">
              {localizedText(language, "Meet Our Astrologers", "எங்கள் தலைமை ஜோதிடர்கள்")}
            </h2>

            <p className="text-sm sm:text-base text-[#6B4535] leading-relaxed">
              {localizedText(language, "Our team of experienced Nadi Astrologers brings you trusted guidance, blending ancient wisdom with modern understanding.", "தலைமுறை தலைமுறையாக போற்றிப் பாதுகாக்கப்படும் அகத்தியரின் ஓலைச்சுவடிகளை வாசித்து, உங்கள் வாழ்க்கைக்கு நல்வழி காட்டும் அனுபவமிக்க ஜோதிடர்கள்.")}
            </p>

            <div className="pt-2">
              <Link
                href="/about"
                className="btn-primary-burgundy inline-flex items-center gap-2 px-6 py-3 text-xs uppercase tracking-wider font-bold shadow-md"
              >
                <span>{localizedText(language, "Know More", "மேலும் அறிய")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Reference 2-Card Layout with Real Photographs */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {astrologers.map((astrologer, idx) => (
              <div
                key={idx}
                className="card-ivory overflow-hidden bg-white flex flex-col justify-between group hover:-translate-y-1.5 transition-all shadow-md"
              >
                {/* Photo Frame */}
                <div className="relative aspect-[4/4.5] w-full bg-[#FFF5E6] overflow-hidden border-b border-[#D99A32]/20">
                  <Image
                    src={astrologer.image}
                    alt={astrologer.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 40vw"
                    className={`object-cover ${idx === 0 ? "object-[center_34%]" : "object-[center_36%]"} group-hover:scale-105 transition-transform duration-500`}
                  />
                </div>

                {/* Info Container */}
                <div className="p-5 text-center space-y-2">
                  <h3 className="font-heading text-xl font-bold text-[#4B101D]">
                    {astrologer.name}
                  </h3>

                  <p className="text-xs font-semibold text-[#9A5B12] uppercase tracking-wider">
                    {astrologer.role}
                  </p>

                  <p className="text-xs text-[#6B4535] leading-relaxed line-clamp-2">
                    {localizedText(language, astrologer.descEn, astrologer.descTa)}
                  </p>

                  {/* Rating Stars from Reference */}
                  <div className="flex items-center justify-center gap-1.5 pt-1 text-xs">
                    <div className="flex text-[#D99A32]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-[#D99A32] text-[#D99A32]" />
                      ))}
                    </div>
                    <span className="font-bold text-[#4B101D]">{astrologer.rating}</span>
                    <span className="text-[#6B4535]/70 text-[11px]">({astrologer.reviews})</span>
                  </div>

                  {/* Consultation Direct Button */}
                  <div className="pt-3">
                    <a
                      href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${encodeURIComponent(
                        `Vanakkam, I would like to consult with ${astrologer.name} at Sri Agathiya Maha Siva Nadi Jothida Nilayam.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-[#D99A32] bg-[#FFF5E6] hover:bg-[#D99A32] hover:text-white text-[#4B101D] text-xs font-bold transition-all shadow-sm"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{localizedText(language, "WhatsApp Consultation", "வாட்ஸ்அப்பில் பேச")}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
