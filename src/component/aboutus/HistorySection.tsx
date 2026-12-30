"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { HISTORY_ITEMS, HISTORY_SECTION_TITLE } from "@/data/history";
import { useHistoryTimeline } from "@/hooks/useHistoryTimeline";
import {
  getHistoryImageClipMotion,
  getHistoryImageZoomMotion,
  getHistoryParagraphMotion,
  HISTORY_DESKTOP_YEAR_MOTION,
  HISTORY_DOT_MOTION,
  HISTORY_ITEM_HEADING_MOTION,
  HISTORY_MOBILE_YEAR_MOTION,
  HISTORY_TITLE_MOTION,
} from "@/animation/aboutus";

export function HistorySection() {
  const { timelineRef, prefersReducedMotion, lineScaleY } =
    useHistoryTimeline();

  return (
    <section className="relative mx-auto w-full max-w-360 px-2.5 py-20 md:px-12.5 lg:py-25">
      <div ref={timelineRef} className="relative flex flex-col md:flex-row">
        {/* Tablet/Laptop vertical timeline line (track + scroll-drawn fill) */}
        <div className="hidden md:block md:w-27.5 md:shrink-0 lg:w-55">
          <div className="absolute top-0 bottom-0 left-21.25 w-px bg-track-bg lg:left-42.5" />
          <motion.div
            style={{ scaleY: prefersReducedMotion ? 1 : lineScaleY }}
            className="absolute top-0 bottom-0 left-21.25 w-px origin-top bg-burgundy lg:left-42.5"
          />
        </div>

        {/* Mobile vertical timeline line (track + scroll-drawn fill) */}
        <div className="absolute top-18.5 bottom-0 left-2.25 w-px bg-track-bg md:hidden" />
        <motion.div
          style={{ scaleY: prefersReducedMotion ? 1 : lineScaleY }}
          className="absolute top-18.5 bottom-0 left-2.25 w-px origin-top bg-burgundy md:hidden"
        />

        {/* Right content column */}
        <div className="flex-1 md:pl-8.75 lg:pl-30">
          <motion.h2
            {...HISTORY_TITLE_MOTION}
            className="pl-7 text-[3.125rem] font-medium text-hero-title text-burgundy-dark md:pl-0 md:text-[3.5rem] lg:text-[4.625rem]"
          >
            {HISTORY_SECTION_TITLE}
          </motion.h2>

          <div className="mt-15 space-y-20 lg:space-y-25">
            {HISTORY_ITEMS.map((item) => (
              <div key={item.id} className="relative pl-7 md:pl-0">
                {/* Mobile line segment below last dot (#CDC8B8) + dot + year */}
                {item.isLast && (
                  <div className="absolute top-6.25 bottom-0 left-2.25 z-10 border-l border-track-bg md:hidden" />
                )}
                <motion.div
                  {...HISTORY_DOT_MOTION}
                  className="absolute top-4 left-0 z-20 flex h-4.5 w-4.5 items-center justify-center rounded-full border border-burgundy bg-cream md:hidden"
                >
                  <div className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                </motion.div>
                <motion.div
                  {...HISTORY_MOBILE_YEAR_MOTION}
                  className="mb-7.5 text-[3.125rem] font-medium text-hero-title text-history-year md:hidden"
                >
                  {item.year}
                </motion.div>

                {/* Tablet/Laptop rotated year, optional grey line below dot, and dot */}
                <div className="pointer-events-none absolute top-1/2 -left-36.25 hidden -translate-y-1/2 items-center md:flex lg:-left-85">
                  <motion.div
                    {...HISTORY_DESKTOP_YEAR_MOTION}
                    className="[writing-mode:vertical-rl] rotate-180 text-center text-[4rem] font-medium text-year-display whitespace-nowrap text-history-year select-none lg:text-[7.5rem]"
                  >
                    {item.year}
                  </motion.div>
                </div>
                {item.isLast && (
                  <div className="absolute top-1/2 bottom-0 -left-15 z-10 hidden border-l border-track-bg md:block lg:-left-42.5" />
                )}
                <div className="absolute top-1/2 -left-17.25 z-20 hidden -translate-y-1/2 md:flex lg:-left-44.75">
                  <motion.div
                    {...HISTORY_DOT_MOTION}
                    className="flex h-4.5 w-4.5 items-center justify-center rounded-full border border-burgundy bg-cream"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-burgundy" />
                  </motion.div>
                </div>

                <div
                  className={`flex flex-col gap-7.5 md:flex-row ${
                    item.desktopAlign === "start"
                      ? "md:items-start"
                      : "md:items-center"
                  } md:justify-between`}
                >
                  <div className="flex max-w-110 flex-1 flex-col gap-6 md:min-w-0 lg:gap-7.5">
                    <motion.h3
                      {...HISTORY_ITEM_HEADING_MOTION}
                      className="text-lg font-medium text-subheading text-burgundy-dark lg:text-2xl"
                    >
                      {item.heading}
                    </motion.h3>

                    {item.paragraphs.map((paragraph, index) => (
                      <motion.p
                        key={index}
                        {...getHistoryParagraphMotion(index)}
                        className="text-base font-normal text-body text-muted-text md:text-sm lg:text-[0.9375rem]"
                      >
                        {paragraph}
                      </motion.p>
                    ))}
                  </div>

                  {item.stackedImages && (
                    <div className="flex w-full shrink-0 flex-col items-center gap-6 md:w-[38%] md:max-w-106 md:items-end lg:gap-7.5">
                      <motion.div
                        {...getHistoryImageClipMotion(0.16)}
                        className="w-full overflow-hidden rounded-xl"
                      >
                        <motion.div
                          {...getHistoryImageZoomMotion(1.07, 0.16)}
                          className="w-full"
                        >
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
                        </motion.div>
                      </motion.div>

                      <motion.div
                        {...getHistoryImageClipMotion(0.3)}
                        className="hidden h-35 w-30 overflow-hidden rounded-xl md:block lg:h-48.25 lg:w-41.25"
                      >
                        <motion.div
                          {...getHistoryImageZoomMotion(1.08, 0.3)}
                          className="h-full w-full"
                        >
                          <Image
                            src={item.stackedImages.secondary.src}
                            alt={item.stackedImages.secondary.alt}
                            width={item.stackedImages.secondary.width}
                            height={item.stackedImages.secondary.height}
                            className="h-full w-full object-cover"
                          />
                        </motion.div>
                      </motion.div>
                    </div>
                  )}

                  {item.desktopRightImage && (
                    <div className={item.desktopRightImage.wrapperClassName}>
                      <motion.div
                        {...getHistoryImageClipMotion(0.18)}
                        className="w-full overflow-hidden rounded-xl"
                      >
                        <motion.div
                          {...getHistoryImageZoomMotion(1.07, 0.18)}
                          className="w-full"
                        >
                          <Image
                            src={item.desktopRightImage.src}
                            alt={item.desktopRightImage.alt}
                            width={item.desktopRightImage.width}
                            height={item.desktopRightImage.height}
                            className="h-auto w-full rounded-xl object-cover"
                          />
                        </motion.div>
                      </motion.div>
                    </div>
                  )}
                </div>

                {item.mobileCollage && (
                  <div className="mt-7.5 flex flex-col md:hidden">
                    {item.mobileCollage.map((img, idx) => (
                      <motion.div
                        key={img.src}
                        {...getHistoryImageClipMotion(0.12 + idx * 0.12, 0.15, "14%")}
                        className={`${img.className ?? ""} overflow-hidden`}
                      >
                        <motion.div
                          {...getHistoryImageZoomMotion(1.08, 0.12 + idx * 0.12, 0.15)}
                          className="w-full"
                        >
                          <Image
                            src={img.src}
                            alt={img.alt}
                            width={img.width}
                            height={img.height}
                            className="h-auto w-full object-cover"
                          />
                        </motion.div>
                      </motion.div>
                    ))}
                  </div>
                )}

                {item.desktopBottomImage && (
                  <div className={item.desktopBottomImage.wrapperClassName}>
                    <motion.div
                      {...getHistoryImageClipMotion(0.28)}
                      className="overflow-hidden rounded-xl"
                    >
                      <motion.div {...getHistoryImageZoomMotion(1.07, 0.28)}>
                        <Image
                          src={item.desktopBottomImage.src}
                          alt={item.desktopBottomImage.alt}
                          width={item.desktopBottomImage.width}
                          height={item.desktopBottomImage.height}
                          className={item.desktopBottomImage.className}
                        />
                      </motion.div>
                    </motion.div>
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
