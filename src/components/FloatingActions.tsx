"use client";

import { localizedText } from "@/utils/localization";

import React, { useState, useEffect, useRef } from "react";
import { MessageCircle, Phone, ArrowUp } from "lucide-react";
import { CLIENT_DATA } from "../data/translations";
import { useLanguage } from "../context/LanguageContext";
import { onContactClick } from "./contactClicks";

export default function FloatingActions() {
  const { language } = useLanguage();
  const isEn = language !== "ta";

  const [showScrollTop, setShowScrollTop] = useState(false);
  const [whatsappMenuOpen, setWhatsappMenuOpen] = useState(false);
  const [callMenuOpen, setCallMenuOpen] = useState(false);
  const [isObstructingContent, setIsObstructingContent] = useState(false);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.addEventListener("click", onContactClick, true);
    return () => document.removeEventListener("click", onContactClick, true);
  }, []);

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

      <div className="pointer-events-auto flex flex-col items-end gap-2">
        {callMenuOpen && (
          <div
            className="w-[min(18rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-[#D99A32]/50 bg-white p-2 shadow-2xl"
            role="group"
            aria-label={localizedText(language, "Choose who to call", "யாரை அழைக்க வேண்டும் என்பதைத் தேர்வு செய்யவும்")}
          >
            {[
              {
                label: localizedText(language, "Chief Nadi Astrologer", "தலைமை நாடி ஜோதிடர்"),
                phone: CLIENT_DATA.primaryPhone,
              },
              {
                label: localizedText(language, "Senior Grantha Scholar", "மூத்த சுவடி ஆய்வாளர்"),
                phone: CLIENT_DATA.secondaryPhone,
              },
            ].map((contact) => (
              <a
                key={contact.phone}
                href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                className="flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-[#4B101D] transition-colors hover:bg-[#FFF5E6] focus-visible:outline-2 focus-visible:outline-[#D99A32]"
              >
                <span className="flex min-w-0 flex-col text-left">
                  <span className="text-xs font-bold">{contact.label}</span>
                  <span className="text-[11px] text-slate-600">{contact.phone}</span>
                </span>
                <Phone className="h-5 w-5 shrink-0 text-[#D99A32]" />
              </a>
            ))}
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            setCallMenuOpen((open) => !open);
            setWhatsappMenuOpen(false);
          }}
          aria-expanded={callMenuOpen}
          aria-haspopup="true"
          className="flex items-center gap-2 rounded-full border border-[#D99A32] bg-[#4B101D] p-2.5 font-bold text-[#FFF5E6] shadow-xl transition-all hover:scale-105 hover:bg-[#321019] sm:px-4 sm:py-2.5"
          title={localizedText(language, "Choose a number to call", "அழைக்க எண்ணைத் தேர்வு செய்யவும்")}
          aria-label={localizedText(language, "Choose a number to call", "அழைக்க எண்ணைத் தேர்வு செய்யவும்")}
        >
          <Phone className="h-4 w-4 text-[#D99A32]" />
          <span className="hidden text-xs font-bold uppercase tracking-wider sm:inline">
            {localizedText(language, "Call Center", "அழைக்க")}
          </span>
        </button>
      </div>

      <div className="pointer-events-auto flex flex-col items-end gap-2">
        {whatsappMenuOpen && (
          <div
            className="w-[min(18rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-emerald-200 bg-white p-2 shadow-2xl"
            role="group"
            aria-label={localizedText(language, "Choose who to message on WhatsApp", "யாருக்கு WhatsApp செய்தி அனுப்ப வேண்டும் என்பதைத் தேர்வு செய்யவும்")}
          >
            {[
              {
                label: localizedText(language, "Chief Nadi Astrologer", "தலைமை நாடி ஜோதிடர்"),
                phone: CLIENT_DATA.primaryPhone,
                number: CLIENT_DATA.whatsappNumber,
              },
              {
                label: localizedText(language, "Senior Grantha Scholar", "மூத்த சுவடி ஆய்வாளர்"),
                phone: CLIENT_DATA.secondaryPhone,
                number: CLIENT_DATA.secondaryWhatsappNumber,
              },
            ].map((contact) => (
              <a
                key={contact.number}
                href={`https://wa.me/${contact.number}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-xl px-3 py-3 text-[#173E32] transition-colors hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-emerald-700"
              >
                <span className="flex min-w-0 flex-col text-left">
                  <span className="text-xs font-bold">{contact.label}</span>
                  <span className="text-[11px] text-slate-600">{contact.phone}</span>
                </span>
                <MessageCircle className="h-5 w-5 shrink-0 text-emerald-700" />
              </a>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setWhatsappMenuOpen((open) => !open);
            setCallMenuOpen(false);
          }}
          aria-expanded={whatsappMenuOpen}
          aria-haspopup="true"
          className="relative flex items-center gap-2.5 rounded-full bg-emerald-700 p-3 font-bold text-white shadow-2xl transition-all hover:scale-105 hover:bg-emerald-600 sm:px-5 sm:py-3.5"
          title={localizedText(language, "Choose a WhatsApp contact", "WhatsApp தொடர்பைத் தேர்வு செய்யவும்")}
          aria-label={localizedText(language, "Choose a WhatsApp contact", "WhatsApp தொடர்பைத் தேர்வு செய்யவும்")}
        >
          <span className="absolute -right-1 -top-1 flex h-4 w-4" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-4 w-4 rounded-full bg-emerald-500"></span>
          </span>
          <MessageCircle className="h-5 w-5 fill-current sm:h-6 sm:w-6" />
          <span className="hidden flex-col text-left sm:flex">
            <span className="text-xs font-black uppercase leading-none tracking-wider">
              {localizedText(language, "WhatsApp Reading", "வாட்ஸ்அப் ஆலோசனை")}
            </span>
            <span className="text-[10px] font-medium text-emerald-200">
              {localizedText(language, "Choose a reader", "ஜோதிடரைத் தேர்வு செய்யவும்")}
            </span>
          </span>
        </button>
      </div>
    </div>
  );
}
