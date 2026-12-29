import Image from "next/image";

export function HistorySection() {
  return (
    <section className="relative mx-auto w-full max-w-360 px-2.5 py-20 md:px-12.5 lg:py-25">
      <div className="relative flex flex-col md:flex-row">
        {/* Tablet/Laptop vertical timeline line */}
        <div className="hidden md:block md:w-27.5 md:shrink-0 lg:w-55">
          <div className="absolute top-0 bottom-0 left-21.25 border-l border-burgundy lg:left-42.5" />
        </div>

        {/* Mobile vertical timeline line */}
        <div className="absolute top-18.5 bottom-0 left-2.25 border-l border-burgundy md:hidden" />

        {/* Right content column */}
        <div className="flex-1 md:pl-8.75 lg:pl-30">
          <h2 className="pl-7 text-[50px] font-medium text-hero-title text-burgundy-dark md:pl-0 md:text-[56px] lg:text-[74px]">
            Our history
          </h2>

          <div className="mt-10 space-y-20 md:mt-15 lg:space-y-25">
            {/* First history item: 1879 - 1810 */}
            <div className="relative pl-7 md:pl-0">
              {/* Mobile dot & year */}
              <div className="absolute top-4 left-0 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-burgundy bg-cream md:hidden">
                <div className="h-1.5 w-1.5 rounded-full bg-burgundy" />
              </div>
              <div className="mb-4.5 text-[50px] font-medium text-hero-title text-[#A9A497] md:hidden">
                1879 - 1810
              </div>

              {/* Tablet/Laptop rotated year & dot */}
              <div className="pointer-events-none absolute top-1/2 -left-36.25 hidden -translate-y-1/2 items-center md:flex lg:-left-85">
                <div className="[writing-mode:vertical-rl] rotate-180 text-center text-[64px] font-medium text-year-display whitespace-nowrap text-[#A9A497] select-none lg:text-[120px]">
                  1879 - 1810
                </div>
              </div>
              <div className="absolute top-1/2 -left-17.25 hidden -translate-y-1/2 md:flex lg:-left-44.75">
                <div className="flex h-4.5 w-4.5 items-center justify-center rounded-full border border-burgundy bg-cream">
                  <div className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                </div>
              </div>

              <div className="flex flex-col gap-7.5 md:flex-row md:items-center md:justify-between">
                <div className="flex max-w-110 flex-1 flex-col gap-6 md:min-w-0 lg:gap-7.5">
                  <h3 className="text-[18px] font-medium text-subheading text-burgundy-dark md:text-[18px] lg:text-[24px]">
                    In the early 19th century, Jean-Baptiste Beheyt opened a
                    silversmith workshop in the picturesque town of Poperinge,
                    laying the foundations of the DUO story.
                  </h3>

                  <p className="text-[16px] font-normal text-body text-muted-text md:text-[14px] lg:text-[15px]">
                    As the workshop gained recognition, Florimond Beheyt
                    expanded the family business by moving to Kortrijk, the
                    commercial centre of the region. There, he took over the
                    historic Paret family workshop, established in 1848,
                    allowing the company to grow while preserving its strong
                    artisanal heritage.
                  </p>

                  <p className="text-[16px] font-normal text-body text-muted-text md:text-[14px] lg:text-[15px]">
                    This new chapter marked the beginning of a long tradition of
                    craftsmanship, passion, and dedication to creating timeless
                    jewellery pieces.
                  </p>
                </div>

                <div className="flex w-full shrink-0 flex-col items-center gap-6 md:w-[38%] md:max-w-106 md:items-end lg:gap-7.5">
                  <Image
                    src="/moblie-img/about-history-1810.svg"
                    alt="Historic silversmith workshop 1810 - 1879"
                    width={309}
                    height={313}
                    className="h-auto w-full rounded-[12px] object-cover md:hidden"
                  />
                  <Image
                    src="/aboutus/history-1810.svg"
                    alt="Historic silversmith workshop 1810 - 1879"
                    width={424}
                    height={429}
                    className="hidden h-auto w-full rounded-[12px] object-cover md:block"
                  />
                  <Image
                    src="/aboutus/history-craft.svg"
                    alt="Goldsmith crafting ring by hand"
                    width={165}
                    height={193}
                    className="hidden h-35 w-30 rounded-[12px] object-cover md:block lg:h-48.25 lg:w-41.25"
                  />
                </div>
              </div>
            </div>

            {/* Second history item: 1920 - 1890 */}
            <div className="relative pl-7 md:pl-0">
              {/* Mobile dot & year */}
              <div className="absolute top-4 left-0 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-burgundy bg-cream md:hidden">
                <div className="h-1.5 w-1.5 rounded-full bg-burgundy" />
              </div>
              <div className="mb-4.5 text-[50px] font-medium text-hero-title text-[#A9A497] md:hidden">
                1920 - 1890
              </div>

              {/* Tablet/Laptop rotated year & dot */}
              <div className="pointer-events-none absolute top-1/2 -left-36.25 hidden -translate-y-1/2 items-center md:flex lg:-left-85">
                <div className="[writing-mode:vertical-rl] rotate-180 text-center text-[64px] font-medium text-year-display whitespace-nowrap text-[#A9A497] select-none lg:text-[120px]">
                  1920 - 1890
                </div>
              </div>
              <div className="absolute top-1/2 -left-17.25 hidden -translate-y-1/2 md:flex lg:-left-44.75">
                <div className="flex h-4.5 w-4.5 items-center justify-center rounded-full border border-burgundy bg-cream">
                  <div className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                </div>
              </div>

              <div className="flex flex-col gap-7.5 md:flex-row md:items-center md:justify-between">
                <div className="flex max-w-110 flex-1 flex-col gap-6 md:min-w-0 lg:gap-7.5">
                  <h3 className="text-[18px] font-medium text-subheading text-burgundy-dark md:text-[18px] lg:text-[24px]">
                    With the arrival of a new generation, the Beheyt family
                    transformed their workshop into a leading name in the
                    jewellery industry.
                  </h3>

                  <p className="text-[16px] font-normal text-body text-muted-text md:text-[14px] lg:text-[15px]">
                    Louis and Émile Beheyt founded the company “Les Frères
                    Beheyt” and helped shape a true golden era for the business.
                    After spending many years in Paris refining his
                    craftsmanship and creative vision, Louis brought new
                    inspiration and expertise to the company. Together with the
                    commercial talent and visionary mindset of his brother Émile,
                    the family business became a key player in the world of
                    jewellery.
                  </p>

                  <p className="text-[16px] font-normal text-body text-muted-text md:text-[14px] lg:text-[15px]">
                    Later, André and Albert Beheyt, sons of Louis, joined the
                    company after completing their training in Germany and Great
                    Britain. Carrying forward the family legacy, they
                    successfully led the business for many years while
                    continuing to strengthen its reputation for quality and
                    craftsmanship.
                  </p>
                </div>

                <div className="hidden w-full shrink-0 md:block md:w-[38%] md:max-w-106">
                  <Image
                    src="/aboutus/history-1890.svg"
                    alt="Les Frères Beheyt workshop desk 1890 - 1920"
                    width={424}
                    height={300}
                    className="h-auto w-full rounded-[12px] object-cover"
                  />
                </div>
              </div>

              {/* Mobile collage for 1920 - 1890 */}
              <div className="mt-7.5 flex flex-col md:hidden">
                <Image
                  src="/moblie-img/about-history-1890.svg"
                  alt="Les Frères Beheyt workshop desk 1890 - 1920"
                  width={309}
                  height={219}
                  className="ml-auto h-auto w-[92%] rounded-[12px] object-cover"
                />
                <Image
                  src="/moblie-img/about-history-1890-portrait.svg"
                  alt="Beheyt family workshop archive"
                  width={145}
                  height={186}
                  className="relative z-10 -mt-10 ml-[4%] h-auto w-[48%] rounded-[12px] object-cover"
                />
                <Image
                  src="/moblie-img/about-history-craft.svg"
                  alt="Goldsmith crafting ring by hand"
                  width={103}
                  height={121}
                  className="relative z-20 -mt-15 ml-[56%] h-auto w-[36%] rounded-[12px] object-cover"
                />
              </div>

              <div className="mt-12 hidden justify-start pl-30 md:flex lg:mt-15 lg:pl-82.5">
                <Image
                  src="/aboutus/history-1890-portrait.svg"
                  alt="Beheyt family workshop archive"
                  width={205}
                  height={263}
                  className="h-51.25 w-40 rounded-[12px] object-cover lg:h-65.75 lg:w-51.25"
                />
              </div>
            </div>

            {/* Third history item: 1968 - 1955 */}
            <div className="relative pl-7 md:pl-0">
              {/* Mobile line segment below last dot (#CDC8B8) + dot + year */}
              <div className="absolute top-6.25 bottom-0 left-2.25 border-l border-track-bg md:hidden" />
              <div className="absolute top-4 left-0 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-burgundy bg-cream md:hidden">
                <div className="h-1.5 w-1.5 rounded-full bg-burgundy" />
              </div>
              <div className="mb-4.5 text-[50px] font-medium text-hero-title text-[#A9A497] md:hidden">
                1968 - 1955
              </div>

              {/* Tablet/Laptop rotated year, grey line below dot, and dot */}
              <div className="pointer-events-none absolute top-1/2 -left-36.25 hidden -translate-y-1/2 items-center md:flex lg:-left-85">
                <div className="[writing-mode:vertical-rl] rotate-180 text-center text-[64px] font-medium text-year-display whitespace-nowrap text-[#A9A497] select-none lg:text-[120px]">
                  1968 - 1955
                </div>
              </div>
              <div className="absolute top-1/2 bottom-0 -left-15 hidden border-l border-track-bg md:block lg:-left-42.5" />
              <div className="absolute top-1/2 -left-17.25 hidden -translate-y-1/2 md:flex lg:-left-44.75">
                <div className="flex h-4.5 w-4.5 items-center justify-center rounded-full border border-burgundy bg-cream">
                  <div className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                </div>
              </div>

              <div className="flex flex-col gap-7.5 md:flex-row md:items-start md:justify-between">
                <div className="flex max-w-110 flex-1 flex-col gap-6 md:min-w-0 lg:gap-7.5">
                  <h3 className="text-[18px] font-medium text-subheading text-burgundy-dark md:text-[18px] lg:text-[24px]">
                    A new chapter began with the creation of SPRL Beheyt,
                    strengthening the company’s position in the growing
                    jewellery industry.
                  </h3>

                  <p className="text-[16px] font-normal text-body text-muted-text md:text-[14px] lg:text-[15px]">
                    The Beheyt brothers partnered with Gilbert Sabbe, who took
                    charge of the commercial development of the company.
                    Following the passing of André Beheyt shortly after, Gilbert
                    Sabbe became the head of the business and continued to
                    expand its influence.
                  </p>

                  <p className="text-[16px] font-normal text-body text-muted-text md:text-[14px] lg:text-[15px]">
                    As jewellery became one of the most important industries in
                    the Kortrijk region, Beheyt established itself as a market
                    leader in Belgium and Luxembourg. The company focused on
                    sales and distribution while production was carried out both
                    at the headquarters and through independent workshops.
                  </p>

                  <p className="text-[16px] font-normal text-body text-muted-text md:text-[14px] lg:text-[15px]">
                    Over time, Beheyt jewellery reached international markets,
                    with exports extending to the Netherlands, Germany, France,
                    England, Switzerland, the United States, and Africa.
                  </p>
                </div>

                <div className="hidden w-full shrink-0 md:block md:w-[34%] md:max-w-82.5">
                  <Image
                    src="/aboutus/history-1955-ring.svg"
                    alt="SPRL Beheyt jewellery workshop 1955 - 1968"
                    width={330}
                    height={316}
                    className="h-auto w-full rounded-[12px] object-cover"
                  />
                </div>
              </div>

              {/* Mobile collage for 1968 - 1955 */}
              <div className="mt-7.5 flex flex-col md:hidden">
                <Image
                  src="/moblie-img/about-history-1955.svg"
                  alt="Handcrafted gold diamond wedding ring"
                  width={309}
                  height={219}
                  className="h-auto w-[84%] rounded-[12px] object-cover"
                />
                <Image
                  src="/moblie-img/about-history-1955-workshop.svg"
                  alt="SPRL Beheyt jewellery workshop 1955 - 1968"
                  width={210}
                  height={201}
                  className="relative z-10 -mt-11.25 ml-auto h-auto w-[58%] rounded-[12px] object-cover"
                />
              </div>

              <div className="mt-12 hidden justify-start pl-10 md:flex lg:mt-15 lg:pl-22.5">
                <Image
                  src="/aboutus/history-1955.svg"
                  alt="Handcrafted gold diamond wedding ring"
                  width={424}
                  height={300}
                  className="h-auto w-full max-w-75 rounded-[12px] object-cover lg:max-w-106"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
