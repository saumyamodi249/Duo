import Image from "next/image";

export function HistorySection() {
  return (
    <section className="relative mx-auto w-full max-w-[1440px] px-2.5 py-[80px] md:px-[50px] lg:py-[100px]">
      <div className="relative flex flex-col md:flex-row">
        {/* Tablet/Laptop vertical timeline line */}
        <div className="hidden md:block md:w-[110px] md:shrink-0 lg:w-[220px]">
          <div className="absolute top-0 bottom-0 left-[85px] border-l border-burgundy lg:left-[170px]" />
        </div>

        {/* Mobile vertical timeline line */}
        <div className="absolute top-[74px] bottom-0 left-[9px] border-l border-burgundy md:hidden" />

        {/* Right content column */}
        <div className="flex-1 md:pl-[35px] lg:pl-[120px]">
          <h2 className="pl-[28px] text-[50px] font-medium leading-none tracking-[-0.01em] text-burgundy-dark md:pl-0 md:text-[56px] lg:text-[74px]">
            Our history
          </h2>

          <div className="mt-[40px] space-y-[80px] md:mt-[60px] lg:space-y-[100px]">
            {/* First history item: 1879 - 1810 */}
            <div className="relative pl-[28px] md:pl-0">
              {/* Mobile dot & year */}
              <div className="absolute top-[16px] left-0 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-burgundy bg-cream md:hidden">
                <div className="h-[6px] w-[6px] rounded-full bg-burgundy" />
              </div>
              <div className="mb-[18px] text-[50px] font-medium leading-none tracking-[-0.01em] text-[#A9A497] md:hidden">
                1879 - 1810
              </div>

              {/* Tablet/Laptop rotated year & dot */}
              <div className="pointer-events-none absolute top-1/2 -left-[145px] hidden -translate-y-1/2 items-center md:flex lg:-left-[340px]">
                <div className="[writing-mode:vertical-rl] rotate-180 text-center text-[64px] font-medium leading-[0.9] tracking-[-0.01em] whitespace-nowrap text-[#A9A497] select-none lg:text-[120px]">
                  1879 - 1810
                </div>
              </div>
              <div className="absolute top-1/2 -left-[69px] hidden -translate-y-1/2 md:flex lg:-left-[179px]">
                <div className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-burgundy bg-cream">
                  <div className="h-[6px] w-[6px] rounded-full bg-burgundy" />
                </div>
              </div>

              <div className="flex flex-col gap-[30px] md:flex-row md:items-center md:justify-between">
                <div className="flex max-w-[440px] flex-1 flex-col gap-[24px] md:min-w-0 lg:gap-[30px]">
                  <h3 className="text-[18px] font-medium leading-[1.4] tracking-[-0.01em] text-burgundy-dark md:text-[18px] lg:text-[24px]">
                    In the early 19th century, Jean-Baptiste Beheyt opened a
                    silversmith workshop in the picturesque town of Poperinge,
                    laying the foundations of the DUO story.
                  </h3>

                  <p className="text-[16px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text md:text-[14px] lg:text-[15px]">
                    As the workshop gained recognition, Florimond Beheyt
                    expanded the family business by moving to Kortrijk, the
                    commercial centre of the region. There, he took over the
                    historic Paret family workshop, established in 1848,
                    allowing the company to grow while preserving its strong
                    artisanal heritage.
                  </p>

                  <p className="text-[16px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text md:text-[14px] lg:text-[15px]">
                    This new chapter marked the beginning of a long tradition of
                    craftsmanship, passion, and dedication to creating timeless
                    jewellery pieces.
                  </p>
                </div>

                <div className="flex w-full shrink-0 flex-col items-center gap-[24px] md:w-[38%] md:max-w-[424px] md:items-end lg:gap-[30px]">
                  <Image
                    src="/aboutus/history-1810.svg"
                    alt="Historic silversmith workshop 1810 - 1879"
                    width={424}
                    height={429}
                    className="h-auto w-full rounded-[12px] object-cover"
                  />
                  <Image
                    src="/aboutus/history-craft.svg"
                    alt="Goldsmith crafting ring by hand"
                    width={165}
                    height={193}
                    className="hidden h-[140px] w-[120px] rounded-[12px] object-cover md:block lg:h-[193px] lg:w-[165px]"
                  />
                </div>
              </div>
            </div>

            {/* Second history item: 1920 - 1890 */}
            <div className="relative pl-[28px] md:pl-0">
              {/* Mobile dot & year */}
              <div className="absolute top-[16px] left-0 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-burgundy bg-cream md:hidden">
                <div className="h-[6px] w-[6px] rounded-full bg-burgundy" />
              </div>
              <div className="mb-[18px] text-[50px] font-medium leading-none tracking-[-0.01em] text-[#A9A497] md:hidden">
                1920 - 1890
              </div>

              {/* Tablet/Laptop rotated year & dot */}
              <div className="pointer-events-none absolute top-1/2 -left-[145px] hidden -translate-y-1/2 items-center md:flex lg:-left-[340px]">
                <div className="[writing-mode:vertical-rl] rotate-180 text-center text-[64px] font-medium leading-[0.9] tracking-[-0.01em] whitespace-nowrap text-[#A9A497] select-none lg:text-[120px]">
                  1920 - 1890
                </div>
              </div>
              <div className="absolute top-1/2 -left-[69px] hidden -translate-y-1/2 md:flex lg:-left-[179px]">
                <div className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-burgundy bg-cream">
                  <div className="h-[6px] w-[6px] rounded-full bg-burgundy" />
                </div>
              </div>

              <div className="flex flex-col gap-[30px] md:flex-row md:items-center md:justify-between">
                <div className="flex max-w-[440px] flex-1 flex-col gap-[24px] md:min-w-0 lg:gap-[30px]">
                  <h3 className="text-[18px] font-medium leading-[1.4] tracking-[-0.01em] text-burgundy-dark md:text-[18px] lg:text-[24px]">
                    With the arrival of a new generation, the Beheyt family
                    transformed their workshop into a leading name in the
                    jewellery industry.
                  </h3>

                  <p className="text-[16px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text md:text-[14px] lg:text-[15px]">
                    Louis and Émile Beheyt founded the company “Les Frères
                    Beheyt” and helped shape a true golden era for the business.
                    After spending many years in Paris refining his
                    craftsmanship and creative vision, Louis brought new
                    inspiration and expertise to the company. Together with the
                    commercial talent and visionary mindset of his brother Émile,
                    the family business became a key player in the world of
                    jewellery.
                  </p>

                  <p className="text-[16px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text md:text-[14px] lg:text-[15px]">
                    Later, André and Albert Beheyt, sons of Louis, joined the
                    company after completing their training in Germany and Great
                    Britain. Carrying forward the family legacy, they
                    successfully led the business for many years while
                    continuing to strengthen its reputation for quality and
                    craftsmanship.
                  </p>
                </div>

                <div className="hidden w-full shrink-0 md:block md:w-[38%] md:max-w-[424px]">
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
              <div className="mt-[30px] flex flex-col md:hidden">
                <Image
                  src="/aboutus/history-1890.svg"
                  alt="Les Frères Beheyt workshop desk 1890 - 1920"
                  width={424}
                  height={300}
                  className="ml-auto h-auto w-[92%] rounded-[12px] object-cover"
                />
                <Image
                  src="/aboutus/history-1890-portrait.svg"
                  alt="Beheyt family workshop archive"
                  width={205}
                  height={263}
                  className="relative z-10 -mt-[40px] ml-[4%] h-auto w-[48%] rounded-[12px] object-cover"
                />
                <Image
                  src="/aboutus/history-craft.svg"
                  alt="Goldsmith crafting ring by hand"
                  width={165}
                  height={193}
                  className="relative z-20 -mt-[60px] ml-[56%] h-auto w-[36%] rounded-[12px] object-cover"
                />
              </div>

              <div className="mt-[48px] hidden justify-start pl-[120px] md:flex lg:mt-[60px] lg:pl-[330px]">
                <Image
                  src="/aboutus/history-1890-portrait.svg"
                  alt="Beheyt family workshop archive"
                  width={205}
                  height={263}
                  className="h-[205px] w-[160px] rounded-[12px] object-cover lg:h-[263px] lg:w-[205px]"
                />
              </div>
            </div>

            {/* Third history item: 1968 - 1955 */}
            <div className="relative pl-[28px] md:pl-0">
              {/* Mobile line segment below last dot (#CDC8B8) + dot + year */}
              <div className="absolute top-[25px] bottom-0 left-[9px] border-l border-track-bg md:hidden" />
              <div className="absolute top-[16px] left-0 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-burgundy bg-cream md:hidden">
                <div className="h-[6px] w-[6px] rounded-full bg-burgundy" />
              </div>
              <div className="mb-[18px] text-[50px] font-medium leading-none tracking-[-0.01em] text-[#A9A497] md:hidden">
                1968 - 1955
              </div>

              {/* Tablet/Laptop rotated year, grey line below dot, and dot */}
              <div className="pointer-events-none absolute top-1/2 -left-[145px] hidden -translate-y-1/2 items-center md:flex lg:-left-[340px]">
                <div className="[writing-mode:vertical-rl] rotate-180 text-center text-[64px] font-medium leading-[0.9] tracking-[-0.01em] whitespace-nowrap text-[#A9A497] select-none lg:text-[120px]">
                  1968 - 1955
                </div>
              </div>
              <div className="absolute top-1/2 bottom-0 -left-[60px] hidden border-l border-track-bg md:block lg:-left-[170px]" />
              <div className="absolute top-1/2 -left-[69px] hidden -translate-y-1/2 md:flex lg:-left-[179px]">
                <div className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-burgundy bg-cream">
                  <div className="h-[6px] w-[6px] rounded-full bg-burgundy" />
                </div>
              </div>

              <div className="flex flex-col gap-[30px] md:flex-row md:items-start md:justify-between">
                <div className="flex max-w-[440px] flex-1 flex-col gap-[24px] md:min-w-0 lg:gap-[30px]">
                  <h3 className="text-[18px] font-medium leading-[1.4] tracking-[-0.01em] text-burgundy-dark md:text-[18px] lg:text-[24px]">
                    A new chapter began with the creation of SPRL Beheyt,
                    strengthening the company’s position in the growing
                    jewellery industry.
                  </h3>

                  <p className="text-[16px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text md:text-[14px] lg:text-[15px]">
                    The Beheyt brothers partnered with Gilbert Sabbe, who took
                    charge of the commercial development of the company.
                    Following the passing of André Beheyt shortly after, Gilbert
                    Sabbe became the head of the business and continued to
                    expand its influence.
                  </p>

                  <p className="text-[16px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text md:text-[14px] lg:text-[15px]">
                    As jewellery became one of the most important industries in
                    the Kortrijk region, Beheyt established itself as a market
                    leader in Belgium and Luxembourg. The company focused on
                    sales and distribution while production was carried out both
                    at the headquarters and through independent workshops.
                  </p>

                  <p className="text-[16px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text md:text-[14px] lg:text-[15px]">
                    Over time, Beheyt jewellery reached international markets,
                    with exports extending to the Netherlands, Germany, France,
                    England, Switzerland, the United States, and Africa.
                  </p>
                </div>

                <div className="hidden w-full shrink-0 md:block md:w-[34%] md:max-w-[330px]">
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
              <div className="mt-[30px] flex flex-col md:hidden">
                <Image
                  src="/aboutus/history-1955.svg"
                  alt="Handcrafted gold diamond wedding ring"
                  width={424}
                  height={300}
                  className="h-auto w-[84%] rounded-[12px] object-cover"
                />
                <Image
                  src="/aboutus/history-1955-ring.svg"
                  alt="SPRL Beheyt jewellery workshop 1955 - 1968"
                  width={330}
                  height={316}
                  className="relative z-10 -mt-[45px] ml-auto h-auto w-[58%] rounded-[12px] object-cover"
                />
              </div>

              <div className="mt-[48px] hidden justify-start pl-[40px] md:flex lg:mt-[60px] lg:pl-[90px]">
                <Image
                  src="/aboutus/history-1955.svg"
                  alt="Handcrafted gold diamond wedding ring"
                  width={424}
                  height={300}
                  className="h-auto w-full max-w-[300px] rounded-[12px] object-cover lg:max-w-[424px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
