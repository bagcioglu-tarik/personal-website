import { LanguageContext } from "@/contexts/LangContext";
import useContent from "@/hooks/useContent";
import { useContext } from "react";

export default function useLocalizedContent() {
  const { data } = useContent();
  const { language } = useContext(LanguageContext);

  return data[language];
}
