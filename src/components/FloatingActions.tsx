"use client";

import { localizedText } from "@/utils/localization";

import React, { useState, useEffect, useRef } from "react";
import { MessageCircle, Phone, ArrowUp } from "lucide-react";
import { CLIENT_DATA } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";

export default function FloatingActions() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isObstructingContent, setIsObstructingContent] = useState(false);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const actions = actionsRef.current;
    if (!actions) return;

    let frame = 0;
    const checkOverlap = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const actionsRect = actions.getBoundingClientRect();
        const modalOpen = document.querySelector('[data-modal-open="true"]') !== null;
        const contentOverlap = Array.from(
          document.querySelectorAll<HTMLElement>("main .card-ivory, main a, main button"),
        ).some((element) => {
          if (actions.contains(element)) return false;
          const rect = element.getBoundingClientRect();
          return rect.width > 0 && rect.height > 0 &&
            rect.right > actionsRect.left && rect.left < actionsRect.right &&
            rect.bottom > actionsRect.top && rect.top < actionsRect.bottom;
        });

        setIsObstructingContent(modalOpen || contentOverlap);
      });
    };

    const observer = new MutationObserver(checkOverlap);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-modal-open"] });
    window.addEventListener("scroll", checkOverlap, { passive: true });
    window.addEventListener("resize", checkOverlap, { passive: true });
    checkOverlap();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", checkOverlap);
      window.removeEventListener("resize", checkOverlap);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappMessage = encodeURIComponent(
    "Vanakkam Sri Ganesh Raja Guruji. I would like to consult Sri Agathiya Nadi Jothidam."
  );

  return (
    <div ref={actionsRef} data-floating-actions="true" aria-hidden={isObstructingContent || undefined} className={`fixed bottom-4 right-3 sm:bottom-6 sm:right-5 z-40 flex flex-col items-end gap-2 sm:gap-3 pointer-events-none transition-opacity duration-150 ${isObstructingContent ? "pointer-events-none opacity-0" : "opacity-100"}`}>
      {/* Scroll to top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          type="button"
          className="pointer-events-auto p-2.5 sm:p-3 rounded-full bg-[#4B101D] border border-[#D99A32] text-[#D99A32] hover:bg-[#321019] transition-all shadow-xl hover:scale-110"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Call Button */}
      <a
        href={`tel:${CLIENT_DATA.primaryPhone.replace(/\s+/g, "")}`}
        className="pointer-events-auto flex items-center gap-2 bg-[#4B101D] border border-[#D99A32] text-[#FFF5E6] hover:bg-[#321019] font-bold p-2.5 sm:px-4 sm:py-2.5 rounded-full shadow-xl transition-all transform hover:scale-105"
        title="Call Astrologer"
        aria-label="Call Astrologer"
      >
        <Phone className="w-4 h-4 text-[#D99A32]" />
        <span className="hidden sm:inline text-xs uppercase font-bold tracking-wider">
          {localizedText(language, "Call Center", "அழைக்க")}
        </span>
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={`https://wa.me/${CLIENT_DATA.whatsappNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto relative group flex items-center gap-2.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold p-3 sm:px-5 sm:py-3.5 rounded-full shadow-2xl transition-all transform hover:scale-105"
        title="WhatsApp Astrologer"
        aria-label="WhatsApp Astrologer"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
        </span>
        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 fill-current" />
        <div className="hidden sm:flex flex-col text-left">
          <span className="text-xs uppercase font-black tracking-wider leading-none">
            {localizedText(language, "WhatsApp Reading", "வாட்ஸ்அப் ஆலோசனை")}
          </span>
          <span className="text-[10px] text-emerald-200 font-medium">
            {CLIENT_DATA.primaryPhone}
          </span>
        </div>
      </a>
    </div>
  );
}
