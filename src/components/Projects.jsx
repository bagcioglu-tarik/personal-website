import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Card from "./Card";
import useLocalizedContent from "@/hooks/useLocalizedContent";

export default function Projects() {
  const { projectsSection } = useLocalizedContent()

  return (
    <section className="margins">
      <h2 className="md:pt-20.5 pt-16 pb-9 text-center text-3xl md:text-4xl">
        {projectsSection.title}
      </h2>
      <Carousel>
        <CarouselContent className="flex lg:justify-center pb-20">

          {projectsSection.projects.map((project, index) => (
            <CarouselItem key={index} className="lg:basis-1/2 basis-1/1">

              <Card index={index} project={project} />

            </CarouselItem>
          ))}
          
        </CarouselContent>
        <CarouselPrevious className="lg:hidden" />
        <CarouselNext className="lg:hidden" />
      </Carousel>
    </section>
  );
}
