import { useContext } from "react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { ThemeContext } from "@/contexts/ThemeContext";
import { LanguageContext } from "@/contexts/LangContext";
import Deco from "./Deco";
import useLocalizedContent from "@/hooks/useLocalizedContent";

export default function Header() {
  const { theme, setTheme } = useContext(ThemeContext);
  const { header } = useLocalizedContent()
  const { language, setLanguage } = useContext(LanguageContext);

  return (
    <header className=" bg-(--secondary-background) ">
      <Deco className="w-27.75 aspect-square left-[30%] -top-20 md:-top-12 rounded-full bg-[#d9d9d9]"></Deco>
      <div className="margins md:py-16 py-8 flex flex-row-reverse max-sm:justify-center">
        <div className="ml-3">
          <button
            data-testid="language-switch"
            aria-label={header.languageSwitch.ariaLabel}
            className="font-bold cursor-pointer hover:text-primary transition-[color] duration-300 ease-in-out"
            onClick={() => setLanguage(language === "en" ? "tr" : "en")}
            dangerouslySetInnerHTML={{
              __html: header.languageSwitch.language,
            }}
          />
        </div>

        <div className="flex items-center gap-2 border-r-2 border-secondary-foreground pr-3">
          <Switch
            data-testid="dark-mode-switch"
            id="dark-mode"
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            checked={theme === "light"}
          />
          <Label
            data-testid="dark-mode-label"
            htmlFor="dark-mode"
            className="cursor-pointer hover:text-primary transition-[color] duration-300 ease-in-out"
          >
            {
              header[
                theme === "dark" ? "darkMode" : "lightMode"
              ]
            }
          </Label>
        </div>
      </div>
    </header>
  );
}
