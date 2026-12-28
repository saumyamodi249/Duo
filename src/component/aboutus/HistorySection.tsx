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
        </div>
      </div>
    </section>
  );
}
