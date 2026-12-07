import useLocalStorage from "@/hooks/useLocalStorage";
import { createContext, useEffect } from "react";

export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useLocalStorage(
    "language",
    navigator?.language?.split("-")[0] == "tr" ? "tr" : "en",
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
