import { createContext, useCallback, useContext, useEffect, useState } from "react";
import englishTranslations from "./English";
import khmerTranslations from "./Khmer";

const LANGUAGE_STORAGE_KEY = "kta_admin_language";

const translations = {
  en: englishTranslations,
  km: khmerTranslations,
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() =>
    localStorage.getItem(LANGUAGE_STORAGE_KEY) === "en" ? "en" : "km"
  );

  useEffect(() => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const t = useCallback(
    (key) => {
      if (typeof key !== "string") return key;
      return translations[language]?.[key] ?? translations.km[key] ?? key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}