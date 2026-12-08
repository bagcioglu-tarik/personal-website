import useLocalizedContent from "@/hooks/useLocalizedContent"

export default function Card({index, project}) {
  const { projectsSection } = useLocalizedContent()

    return (
        <article
                className="mx-auto relative max-w-125 sm:h-167 h-130 p-10 rounded-xl flex flex-col gap-6"
                style={{
                  backgroundColor:
                    projectsSection.cardColors[
                      index %
                        projectsSection.cardColors.length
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
                      {projectsSection.viewOnGithub}
                    </a>
                    <a
                      className="hover:text-ring transition-[color] duration-300 ease-in-out"
                      href={project.appLink}
                      target="_blank"
                    >
                      {projectsSection.goToApp}
                    </a>
                  </div>

                  <img loading="lazy" src={project.image} alt={project.title} />
                </div>
              </article>
    )
}