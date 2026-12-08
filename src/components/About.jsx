import Deco from "./Deco";
import useLocalizedContent from "@/hooks/useLocalizedContent"

export default function About() {
  const { profileSection } = useLocalizedContent()

  return (
    <section className="relative bg-(--secondary-background) ">
      <div className="pb-18">
        <h2 className="md:pt-20 pt-16 md:pb-14 pb-12 text-center text-3xl md:text-4xl">
          {profileSection.title}
        </h2>

        <div className="margins flex flex-col lg:flex-row gap-14">
          <section className="md:min-w-125 min-w-0 bg-background px-10 md:text-lg text-base rounded-4xl shadow-[8px_8px_0_rgba(82,82,82,0.5)]">
            <h3 className="font-serif md:text-2xl text-xl py-9 text-sidebar-primary">
              {profileSection.basicInfo.title}
            </h3>
            <ul className="flex flex-col gap-4 pb-9">
              {profileSection.basicInfo.items.map(
                (item, index) => (
                  <li
                    className="md:grid grid-cols-[165px_1fr] gap-5.5"
                    key={index}
                  >
                    <p className="font-bold">{item.label}</p>{" "}
                    <p>{item.value}</p>
                  </li>
                ),
              )}
            </ul>
          </section>

          <section className="flex items-center">
            <div className="relative flex flex-col justify-center gap-6 h-fit z-1 md:text-lg text-base">
              <h3 className="font-serif md:text-2xl text-xl">
                {profileSection.aboutMe.title}
              </h3>
              <Deco className="w-22.5 h-4.5 bg-[#82BBFF] -left-3 md:top-5 top-4 rounded-sm -z-1"></Deco>             
              {profileSection.aboutMe.paragraphs.map((paragraph, index) => (
                 <p key={index}>{paragraph}</p>
              ))}
            </div>
          </section>
        </div>
      </div>
      <Deco className="w-30.25 h-30.25 -right-10 -top-8 rounded-full border-primary border-20"></Deco>
    </section>
  );
}
