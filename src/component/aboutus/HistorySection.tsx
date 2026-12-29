import Image from "next/image";
import { HISTORY_ITEMS, HISTORY_SECTION_TITLE } from "@/data/history";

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
          <h2 className="pl-7 text-[3.125rem] font-medium text-hero-title text-burgundy-dark md:pl-0 md:text-[3.5rem] lg:text-[4.625rem]">
            {HISTORY_SECTION_TITLE}
          </h2>

          <div className="mt-15 space-y-20 lg:space-y-25">
            {HISTORY_ITEMS.map((item) => (
              <div key={item.id} className="relative pl-7 md:pl-0">
                {/* Mobile line segment below last dot (#CDC8B8) + dot + year */}
                {item.isLast && (
                  <div className="absolute top-6.25 bottom-0 left-2.25 border-l border-track-bg md:hidden" />
                )}
                <div className="absolute top-4 left-0 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-burgundy bg-cream md:hidden">
                  <div className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                </div>
                <div className="mb-7.5 text-[3.125rem] font-medium text-hero-title text-history-year md:hidden">
                  {item.year}
                </div>

                {/* Tablet/Laptop rotated year, optional grey line below dot, and dot */}
                <div className="pointer-events-none absolute top-1/2 -left-36.25 hidden -translate-y-1/2 items-center md:flex lg:-left-85">
                  <div className="[writing-mode:vertical-rl] rotate-180 text-center text-[4rem] font-medium text-year-display whitespace-nowrap text-history-year select-none lg:text-[7.5rem]">
                    {item.year}
                  </div>
                </div>
                {item.isLast && (
                  <div className="absolute top-1/2 bottom-0 -left-15 hidden border-l border-track-bg md:block lg:-left-42.5" />
                )}
                <div className="absolute top-1/2 -left-17.25 hidden -translate-y-1/2 md:flex lg:-left-44.75">
                  <div className="flex h-4.5 w-4.5 items-center justify-center rounded-full border border-burgundy bg-cream">
                    <div className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                  </div>
                </div>

                <div
                  className={`flex flex-col gap-7.5 md:flex-row ${
                    item.desktopAlign === "start"
                      ? "md:items-start"
                      : "md:items-center"
                  } md:justify-between`}
                >
                  <div className="flex max-w-110 flex-1 flex-col gap-6 md:min-w-0 lg:gap-7.5">
                    <h3 className="text-lg font-medium text-subheading text-burgundy-dark lg:text-2xl">
                      {item.heading}
                    </h3>

                    {item.paragraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-base font-normal text-body text-muted-text md:text-sm lg:text-[0.9375rem]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {item.stackedImages && (
                    <div className="flex w-full shrink-0 flex-col items-center gap-6 md:w-[38%] md:max-w-106 md:items-end lg:gap-7.5">
                      {item.stackedImages.primary.mobileSrc && (
                        <Image
                          src={item.stackedImages.primary.mobileSrc}
                          alt={item.stackedImages.primary.alt}
                          width={
                            item.stackedImages.primary.mobileWidth ??
                            item.stackedImages.primary.width
                          }
                          height={
                            item.stackedImages.primary.mobileHeight ??
                            item.stackedImages.primary.height
                          }
                          className="h-auto w-full rounded-xl object-cover md:hidden"
                        />
                      )}
                      <Image
                        src={item.stackedImages.primary.src}
                        alt={item.stackedImages.primary.alt}
                        width={item.stackedImages.primary.width}
                        height={item.stackedImages.primary.height}
                        className="hidden h-auto w-full rounded-xl object-cover md:block"
                      />
                      <Image
                        src={item.stackedImages.secondary.src}
                        alt={item.stackedImages.secondary.alt}
                        width={item.stackedImages.secondary.width}
                        height={item.stackedImages.secondary.height}
                        className="hidden h-35 w-30 rounded-xl object-cover md:block lg:h-48.25 lg:w-41.25"
                      />
                    </div>
                  )}

                  {item.desktopRightImage && (
                    <div className={item.desktopRightImage.wrapperClassName}>
                      <Image
                        src={item.desktopRightImage.src}
                        alt={item.desktopRightImage.alt}
                        width={item.desktopRightImage.width}
                        height={item.desktopRightImage.height}
                        className="h-auto w-full rounded-xl object-cover"
                      />
                    </div>
                  )}
                </div>

                {item.mobileCollage && (
                  <div className="mt-7.5 flex flex-col md:hidden">
                    {item.mobileCollage.map((img) => (
                      <Image
                        key={img.src}
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        className={img.className}
                      />
                    ))}
                  </div>
                )}

                {item.desktopBottomImage && (
                  <div className={item.desktopBottomImage.wrapperClassName}>
                    <Image
                      src={item.desktopBottomImage.src}
                      alt={item.desktopBottomImage.alt}
                      width={item.desktopBottomImage.width}
                      height={item.desktopBottomImage.height}
                      className={item.desktopBottomImage.className}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
