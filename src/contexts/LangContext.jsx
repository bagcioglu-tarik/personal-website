import useLocalStorage from "@/hooks/useLocalStorage";
import { createContext } from "react";

export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
const [language, setLanguage] = useLocalStorage('language', navigator?.language?.split("-")[0] == "tr" ? "tr" : "en" )
  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}
