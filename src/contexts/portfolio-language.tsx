"use client";

import { createContext, useContext, useState } from "react";

type Language = "es" | "en";
type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function PortfolioLanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("es");

  return (
    <LanguageContext.Provider value={{
      language,
      setLanguage,
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function usePortfolioLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("usePortfolioLanguage requires PortfolioLanguageProvider");
  return context;
}
