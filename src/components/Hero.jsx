export default function Hero() {
    
    return (
        <section className="relative bg-(--secondary-background)">
                  <Deco className="w-54.25 h-14.75 bg-primary -right-25 top-100 rounded-full invisible sm:visible"></Deco>
                  <div className="margins">
                    <div className="flex flex-col-reverse md:flex-row gap-16">
                      <div className="md:flex-2">
                        <section className="relative z-1">
                          <p className="lg:text-3xl md:text-2xl text-xl mb-4">
                            {content[language].heroSection.greeting}
                          </p>
                          <h1
                            className="lg:text-5xl md:text-4xl text-3xl lg:leading-16 md:leading-12 leading-10"
                            dangerouslySetInnerHTML={{
                              __html: content[language].heroSection.intro,
                            }}
                          ></h1>
                          <Deco className="bg-primary lg:top-23 md:top-19.5 top-17.5 -left-3 rounded-sm lg:w-37 w-28 lg:h-7.75 h-5 -z-1"></Deco>
                        </section>
        
                        <div className="flex gap-4 mt-16 mb-6">
                          <a
                            href={content[language].heroSection.socials[0].link}
                            target="_blank"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              alt={content[language].heroSection.socials[0].alt_text}
                              width="37"
                              fill="currentColor"
                              className="bi bi-linkedin hover:scale-110 transition-transform duration-300 ease-in-out"
                              viewBox="0 0 16 16"
                            >
                              <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
                            </svg>
                          </a>
                          <a
                            href={content[language].heroSection.socials[1].link}
                            target="_blank"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              alt={content[language].heroSection.socials[1].alt_text}
                              width="37"
                              fill="currentColor"
                              className="bi bi-github hover:scale-110 transition-transform duration-300 ease-in-out "
                              viewBox="0 0 16 16"
                            >
                              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
                            </svg>
                          </a>
                        </div>
                      </div>
        
                      <figure className="flex justify-center pt-12 z-1 md:flex-1 md:min-w-70">
                        <div className="relative">
                          <img
                            className="w-85 aspect-square rounded-4xl object-cover shadow-[-20px_-20px_0] shadow-primary"
                            src={content[language].heroSection.profileImage}
                            alt="Profile"
                          />
                        </div>
                      </figure>
                    </div>
        
                    <div className="md:pb-16 pb-20">
                      <p
                        className="text-base md:text-lg"
                        dangerouslySetInnerHTML={{
                          __html: content[language].heroSection.ctaHTML.p1,
                        }}
                      />
                      <p
                        className="text-base md:text-lg bg-linear-to-r from-primary to-primary bg-no-repeat bg-bottom-left bg-size-[0_2px] md:hover:bg-size-[490px_2px] hover:bg-size-[210px_2px] transition-all duration-300 ease-in-out"
                        dangerouslySetInnerHTML={{
                          __html: content[language].heroSection.ctaHTML.p2,
                        }}
                      />
                    </div>
                  </div>
                </section>
    )
}