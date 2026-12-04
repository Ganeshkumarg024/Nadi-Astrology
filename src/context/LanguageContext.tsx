"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Language } from "../types";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
}

export const SUPPORTED_LANGUAGES: { code: Language; label: string; nativeName: string }[] = [
  { code: "en", label: "English", nativeName: "English" },
  { code: "ta", label: "Tamil", nativeName: "தமிழ்" },
  { code: "hi", label: "Hindi", nativeName: "हिन्दी" },
  { code: "te", label: "Telugu", nativeName: "తెలుగు" },
  { code: "ml", label: "Malayalam", nativeName: "മലയാളം" },
];

export const isSupportedLanguage = (value: string | null): value is Language =>
  SUPPORTED_LANGUAGES.some(({ code }) => code === value);

const LanguageContext = createContext<LanguageContextType>({
  language: "en",
  toggleLanguage: () => {},
  setLanguage: () => {},
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("preferred_lang");
    if (isSupportedLanguage(saved)) {
      // Rehydrate the persisted choice after hydration so the static English
      // server markup remains deterministic and doesn't mismatch the client.
      setLanguageState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguageState((prev) => {
      const index = SUPPORTED_LANGUAGES.findIndex(({ code }) => code === prev);
      const next = SUPPORTED_LANGUAGES[(index + 1) % SUPPORTED_LANGUAGES.length].code;
      localStorage.setItem("preferred_lang", next);
      return next;
    });
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("preferred_lang", lang);
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
