import useLocalizedContent from "@/hooks/useLocalizedContent"
import Deco from "./Deco";

export default function Footer() {
const { footerSection } = useLocalizedContent()  

  return (
    <footer>
      <section className="margins">
        <div className=" flex justify-center gap-12 md:py-20 py-12">
          <div className="relative">
            <h2
              dangerouslySetInnerHTML={{
                __html: footerSection.title,
              }}
              className="md:text-4xl text-3xl text-right font-medium md:leading-12 leading-9"
            ></h2>
            <Deco className="md:w-58 w-36 h-4 bg-[#82BBFF] md:right-12 right-4 md:top-8 top-15 md:rounded-xs rounded-sm -z-1"></Deco>
          </div>
          <nav>
            <ul className="md:text-xl text-lg font-medium cursor-pointer content-center">
              {footerSection.links.map((link, index) => (
                <li
                  className="max-sm:mb-2"
                  style={{
                    color: footerSection.linkColors[index],
                  }}
                  key={index}
                >
                  <a
                    className="hover:text-ring transition-[color] duration-200 ease-in-out"
                    href={link.url}
                    target="_blank"
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </footer>
  );
}
