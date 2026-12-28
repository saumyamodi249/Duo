import Image from "next/image";

export function HistorySection() {
  return (
    <section className="relative mx-auto w-full max-w-[1440px] px-4 py-12 md:px-[50px] lg:py-30">
      <div className="relative flex flex-col lg:flex-row">
        {/* Left timeline column: vertical line + rotated year */}
        <div className="hidden lg:block lg:w-[220px] lg:shrink-0">
          <div className="absolute top-0 bottom-0 left-[170px] border-l border-burgundy" />
        </div>

        {/* Right content column */}
        <div className="flex-1 lg:pl-[120px]">
          <h2 className="text-[44px] font-medium leading-none tracking-[-0.01em] text-burgundy-dark md:text-[60px] lg:text-[74px]">
            Our history
          </h2>

          {/* First history item: 1879 - 1810 */}
          <div className="relative py-12 lg:py-30">
            {/* Rotated year + dot on the vertical line */}
            <div className="mb-6 flex items-center gap-4 lg:mb-0">
              <div className="text-[48px] font-medium leading-[0.9] tracking-[-0.01em] text-[#A9A497] lg:hidden">
                1879 - 1810
              </div>
            </div>

            <div className="pointer-events-none absolute top-1/2 -left-[340px] hidden -translate-y-1/2 items-center lg:flex">
              <div className="[writing-mode:vertical-rl] rotate-180 text-center text-[120px] font-medium leading-[0.9] tracking-[-0.01em] whitespace-nowrap text-[#A9A497] select-none">
                1879 - 1810
              </div>
            </div>

            <div className="absolute top-1/2 -left-[179px] hidden -translate-y-1/2 lg:flex">
              <div className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-burgundy bg-cream">
                <div className="h-[6px] w-[6px] rounded-full bg-burgundy" />
              </div>
            </div>

            <div className="flex flex-col gap-[30px] lg:flex-row lg:items-center lg:justify-between">
              <div className="flex max-w-[440px] flex-col gap-[30px]">
                <h3 className="text-[20px] font-medium leading-[1.4] tracking-[-0.01em] text-burgundy-dark lg:text-[24px]">
                  In the early 19th century, Jean-Baptiste Beheyt opened a
                  silversmith workshop in the picturesque town of Poperinge,
                  laying the foundations of the DUO story.
                </h3>

                <p className="text-[15px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text">
                  As the workshop gained recognition, Florimond Beheyt expanded
                  the family business by moving to Kortrijk, the commercial
                  centre of the region. There, he took over the historic Paret
                  family workshop, established in 1848, allowing the company to
                  grow while preserving its strong artisanal heritage.
                </p>

                <p className="text-[15px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text">
                  This new chapter marked the beginning of a long tradition of
                  craftsmanship, passion, and dedication to creating timeless
                  jewellery pieces.
                </p>
              </div>

              <div className="w-full shrink-0 lg:w-[424px]">
                <Image
                  src="/aboutus/history-1810.svg"
                  alt="Historic silversmith workshop 1810 - 1879"
                  width={424}
                  height={429}
                  className="h-auto w-full rounded-[12px] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Second history item: 1920 - 1890 */}
          <div className="relative py-12 lg:py-30">
            <div className="mb-6 flex items-center gap-4 lg:mb-0">
              <div className="text-[48px] font-medium leading-[0.9] tracking-[-0.01em] text-[#A9A497] lg:hidden">
                1920 - 1890
              </div>
            </div>

            <div className="pointer-events-none absolute top-1/2 -left-[340px] hidden -translate-y-1/2 items-center lg:flex">
              <div className="[writing-mode:vertical-rl] rotate-180 text-center text-[120px] font-medium leading-[0.9] tracking-[-0.01em] whitespace-nowrap text-[#A9A497] select-none">
                1920 - 1890
              </div>
            </div>

            <div className="absolute top-1/2 -left-[179px] hidden -translate-y-1/2 lg:flex">
              <div className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-burgundy bg-cream">
                <div className="h-[6px] w-[6px] rounded-full bg-burgundy" />
              </div>
            </div>

            <div className="mb-10 flex justify-center lg:mb-[60px] lg:justify-start lg:pl-[150px]">
              <Image
                src="/aboutus/history-craft.svg"
                alt="Goldsmith crafting ring by hand"
                width={165}
                height={193}
                className="h-[193px] w-[165px] rounded-[12px] object-cover"
              />
            </div>

            <div className="flex flex-col gap-[30px] lg:flex-row lg:items-center lg:justify-between">
              <div className="flex max-w-[440px] flex-col gap-[30px]">
                <h3 className="text-[20px] font-medium leading-[1.4] tracking-[-0.01em] text-burgundy-dark lg:text-[24px]">
                  With the arrival of a new generation, the Beheyt family
                  transformed their workshop into a leading name in the
                  jewellery industry.
                </h3>

                <p className="text-[15px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text">
                  Louis and Émile Beheyt founded the company “Les Frères Beheyt”
                  and helped shape a true golden era for the business. After
                  spending many years in Paris refining his craftsmanship and
                  creative vision, Louis brought new inspiration and expertise
                  to the company. Together with the commercial talent and
                  visionary mindset of his brother Émile, the family business
                  became a key player in the world of jewellery.
                </p>

                <p className="text-[15px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text">
                  Later, André and Albert Beheyt, sons of Louis, joined the
                  company after completing their training in Germany and Great
                  Britain. Carrying forward the family legacy, they successfully
                  led the business for many years while continuing to strengthen
                  its reputation for quality and craftsmanship.
                </p>
              </div>

              <div className="w-full shrink-0 lg:w-[424px]">
                <Image
                  src="/aboutus/history-1890.svg"
                  alt="Les Frères Beheyt workshop desk 1890 - 1920"
                  width={424}
                  height={300}
                  className="h-auto w-full rounded-[12px] object-cover"
                />
              </div>
            </div>

            <div className="mt-10 flex justify-center lg:mt-[60px] lg:justify-start lg:pl-[330px]">
              <Image
                src="/aboutus/history-1890-portrait.svg"
                alt="Beheyt family workshop archive"
                width={205}
                height={263}
                className="h-[263px] w-[205px] rounded-[12px] object-cover"
              />
            </div>
          </div>

          {/* Third history item: 1968 - 1955 */}
          <div className="relative py-12 lg:py-30">
            <div className="mb-6 flex items-center gap-4 lg:mb-0">
              <div className="text-[48px] font-medium leading-[0.9] tracking-[-0.01em] text-[#A9A497] lg:hidden">
                1968 - 1955
              </div>
            </div>

            <div className="pointer-events-none absolute top-1/2 -left-[340px] hidden -translate-y-1/2 items-center lg:flex">
              <div className="[writing-mode:vertical-rl] rotate-180 text-center text-[120px] font-medium leading-[0.9] tracking-[-0.01em] whitespace-nowrap text-[#A9A497] select-none">
                1968 - 1955
              </div>
            </div>

            <div className="absolute top-1/2 bottom-0 -left-[170px] hidden border-l border-track-bg lg:block" />

            <div className="absolute top-1/2 -left-[179px] hidden -translate-y-1/2 lg:flex">
              <div className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-burgundy bg-cream">
                <div className="h-[6px] w-[6px] rounded-full bg-burgundy" />
              </div>
            </div>

            <div className="flex flex-col gap-[30px] lg:flex-row lg:items-start lg:justify-between">
              <div className="flex max-w-[440px] flex-col gap-[30px]">
                <h3 className="text-[20px] font-medium leading-[1.4] tracking-[-0.01em] text-burgundy-dark lg:text-[24px]">
                  A new chapter began with the creation of SPRL Beheyt,
                  strengthening the company’s position in the growing jewellery
                  industry.
                </h3>

                <p className="text-[15px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text">
                  The Beheyt brothers partnered with Gilbert Sabbe, who took
                  charge of the commercial development of the company. Following
                  the passing of André Beheyt shortly after, Gilbert Sabbe
                  became the head of the business and continued to expand its
                  influence.
                </p>

                <p className="text-[15px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text">
                  As jewellery became one of the most important industries in the
                  Kortrijk region, Beheyt established itself as a market leader
                  in Belgium and Luxembourg. The company focused on sales and
                  distribution while production was carried out both at the
                  headquarters and through independent workshops.
                </p>

                <p className="text-[15px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text">
                  Over time, Beheyt jewellery reached international markets, with
                  exports extending to the Netherlands, Germany, France,
                  England, Switzerland, the United States, and Africa.
                </p>
              </div>

              <div className="w-full shrink-0 lg:mt-[20px] lg:w-[330px]">
                <Image
                  src="/aboutus/history-1955-ring.svg"
                  alt="SPRL Beheyt jewellery workshop 1955 - 1968"
                  width={330}
                  height={316}
                  className="h-auto w-full rounded-[12px] object-cover"
                />
              </div>
            </div>

            <div className="mt-10 flex justify-center lg:mt-[60px] lg:justify-start lg:pl-[90px]">
              <Image
                src="/aboutus/history-1955.svg"
                alt="Handcrafted gold diamond wedding ring"
                width={424}
                height={300}
                className="h-auto w-full max-w-[424px] rounded-[12px] object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
