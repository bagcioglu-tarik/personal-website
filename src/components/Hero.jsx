import useLocalizedContent from "@/hooks/useLocalizedContent";
import Deco from "./Deco";
import { Typewriter } from "react-simple-typewriter";

export default function Hero() {
  const { heroSection } = useLocalizedContent()

  return (
    <section className="relative bg-(--secondary-background)">
      <Deco className="w-54.25 h-14.75 bg-primary -right-25 top-100 rounded-full invisible sm:visible"></Deco>
      <div className="margins">
        <div className="flex flex-col-reverse md:flex-row gap-16">
          <div className="md:flex-2">
            <section className="relative z-1">
              <p className="lg:text-3xl md:text-2xl text-xl mb-4">
                <Typewriter
                  cursor
                  cursorBlinking
                  cursorColor="var(--primary)"
                  delaySpeed={1500}
                  deleteSpeed={25}
                  loop={0}
                  typeSpeed={75}
                  words={[
                    heroSection.greeting.p1,
                    heroSection.greeting.p2,
                    heroSection.greeting.p3,
                  ]}
                />
              </p>
              <h1
                className="lg:text-5xl md:text-4xl text-3xl lg:leading-16 md:leading-12 leading-10"
                dangerouslySetInnerHTML={{
                  __html: heroSection.intro,
                }}
              ></h1>
              <Deco className="bg-primary lg:top-23 md:top-19.5 top-17.5 -left-3 rounded-sm lg:w-37 w-28 lg:h-7.75 h-5 -z-1"></Deco>
            </section>

            <div className="flex gap-4 mt-16 mb-6">
              {heroSection.socials.map((social, index) => (
                <a
                key={index}
                  href={social.link}
                  target="_blank"
                  aria-label={social.alt_text}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="37"
                    fill="currentColor"
                    className="bi hover:scale-110 transition-transform duration-300 ease-in-out"
                    viewBox="0 0 16 16"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}

          
            </div>
          </div>

          <figure className="flex justify-center pt-12 z-1 md:flex-1 md:min-w-70">
            <div className="relative">
              <img
                className="w-85 aspect-square rounded-4xl object-cover shadow-[-20px_-20px_0] shadow-primary"
                src={heroSection.profileImage}
                alt="Profile"
              />
            </div>
          </figure>
        </div>

        <div className="md:pb-16 pb-20">
          <p
            className="text-base md:text-lg"
            dangerouslySetInnerHTML={{
              __html: heroSection.ctaHTML.p1,
            }}
          />
          <p
            className="text-base md:text-lg bg-linear-to-r from-sidebar-primary to-primary bg-no-repeat bg-bottom-left bg-size-[0_2px] md:hover:bg-size-[490px_2px] hover:bg-size-[210px_2px] transition-all duration-300 ease-in-out"
            dangerouslySetInnerHTML={{
              __html: heroSection.ctaHTML.p2,
            }}
          />
        </div>
      </div>
    </section>
  );
}
