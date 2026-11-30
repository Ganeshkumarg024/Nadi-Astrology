"use client";

import React from "react";
import Image from "next/image";

interface PageHeroProps {
  bgImage: string;
  bgAlt: string;
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
}

export default function PageHero({
  bgImage,
  bgAlt,
  eyebrow,
  title,
  subtitle,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#FFF5E6] pt-14 pb-20 sm:pt-16 sm:pb-24 overflow-hidden font-body">
      {/* Subtle Background Image with Exact Same Warm Ivory & Gold Gradient */}
      <div className="page-hero-art absolute inset-0 z-0 pointer-events-none overflow-hidden opacity-60">
        <Image
          src={bgImage}
          alt={bgAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center [filter:saturate(1.14)_contrast(1.05)]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FFF5E6]/70 via-[#FFF5E6]/48 to-[#FFF5E6]/62" />
      </div>

      {/* Subtle Antique Gold Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#D99A32]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-block mb-3">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-[#D99A32]">
            {eyebrow}
          </span>
        </div>

        <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#4B101D] leading-[1.18] tracking-tight">
          {title}
        </h1>

        <p className="mt-4 text-[#6B4535] text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Curved Bottom Wave Divider matching Home Hero */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-20">
        <svg
          className="relative block w-full h-[36px] sm:h-[52px]"
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 36C360 72 1080 0 1440 36V72H0V36Z"
            fill="#FFF5E6"
          />
          <path
            d="M0 36C360 72 1080 0 1440 36"
            stroke="#D99A32"
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />
        </svg>
      </div>
    </section>
  );
}
