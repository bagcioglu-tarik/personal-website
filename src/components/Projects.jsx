import { LanguageContext } from "@/contexts/LangContext";
import useContent from "@/hooks/useContent";
import { useContext } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function Projects() {
  const { data: content } = useContent();
  const { language } = useContext(LanguageContext);

  return (
    <section className="margins">
      <h2 className="md:pt-20.5 pt-16 pb-9 text-center text-3xl md:text-4xl">
        {content[language].projectsSection.title}
      </h2>
      <Carousel>
        <CarouselContent className="flex lg:justify-center pb-20">
          {content[language].projectsSection.projects.map((project, index) => (
            <CarouselItem key={index} className="lg:basis-1/2 basis-1/1">
              <article
                className="mx-auto relative max-w-125 sm:h-167 h-130 p-10 rounded-xl flex flex-col gap-6"
                style={{
                  backgroundColor:
                    content[language].projectsSection.cardColors[
                      index %
                        content[language].projectsSection.cardColors.length
                    ],
                }}
              >
                <h3 className="md:text-3xl text-2xl font-serif font-bold text-[oklch(0.3849_0.0149_325.86)]">
                  {project.title}
                </h3>

                <p className="sm:block hidden text-[oklch(0.3849_0.0149_325.86)]">
                  {project.description}
                </p>

                <ul className="flex flex-wrap gap-2 font-bold font-serif lowercase">
                  {project.tags.map((tag, tagIndex) => (
                    <li
                      className="px-4 py-2 bg-background rounded-full"
                      key={tagIndex}
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="absolute -bottom-10 right-0 text-[oklch(0.3849_0.0149_325.86)]">
                  <div className="flex justify-between gap-4 font-bold mb-5 px-10">
                    <a
                      className="hover:text-ring transition-[color] duration-300 ease-in-out"
                      href={project.githubLink}
                      target="_blank"
                    >
                      {content[language].projectsSection.viewOnGithub}
                    </a>
                    <a
                      className="hover:text-ring transition-[color] duration-300 ease-in-out"
                      href={project.appLink}
                      target="_blank"
                    >
                      {content[language].projectsSection.goToApp}
                    </a>
                  </div>

                  <img loading="lazy" src={project.image} alt={project.title} />
                </div>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="lg:hidden" />
        <CarouselNext className="lg:hidden" />
      </Carousel>
    </section>
  );
}
