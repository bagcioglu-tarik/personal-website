import { LanguageContext } from "@/contexts/LangContext";
import useContent from "@/hooks/useContent";
import { useContext } from "react";
import Deco from "./Deco";

export default function Skills() {
  const { data: content } = useContent();
  const { language } = useContext(LanguageContext);

  return (
    <section className="relative">
      <div className="relative margins">
        <Deco className="w-30.25 h-30.25 right-25 -top-15 rounded-full border-[#d9d9d9] border-20"></Deco>
        <h2 className="pt-20 md:pb-14 pb-8 text-center text-3xl md:text-4xl">
          {content[language].skillsSection.title}
        </h2>

        <div className="lg:flex justify-center md:pb-32.5 pb-25 grid md:grid-cols-3 grid-cols-2">
          {content[language].skillsSection.skills.map((skill, index) => (
            <div
              className="flex flex-col items-center justify-center p-4 gap-2.5 uppercase lg:text-2xl md:text-xl text-lg text-[#777] min-w-0"
              key={index}
            >
              <img
                className="aspect-square max-w-30 w-full"
                src={skill.icon}
                alt={skill.name}
              />
              <p>{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
      <Deco className="w-45.25 h-12.25 bg-[#525252] -left-12 bottom-12 rounded-full"></Deco>
    </section>
  );
}
