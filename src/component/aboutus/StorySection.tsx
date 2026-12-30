"use client";

import Image from "next/image";
import { motion } from "motion/react";

import {
  ABOUT_BODY_MOTION,
  ABOUT_HEADING_MOTION,
  ABOUT_IMAGE_CLIP_MOTION,
  ABOUT_IMAGE_ZOOM_MOTION,
  ABOUT_LEAD_MOTION,
} from "@/animation/aboutus";
import { ABOUT_STORY_CONTENT } from "@/data/aboutus";

export function StorySection() {
  return (
    <section className="mx-auto w-full max-w-274 px-2.5 py-20 md:px-8 md:py-30 lg:px-0">
      <motion.h2
        {...ABOUT_HEADING_MOTION}
        className="text-4xl font-medium text-section-title text-burgundy-dark md:text-[2.375rem] lg:text-5xl"
      >
        {ABOUT_STORY_CONTENT.title}
      </motion.h2>

      <div className="mt-6 flex flex-col-reverse gap-10 md:mt-12 md:flex-row md:items-start md:justify-between md:gap-7.5 lg:mt-15">
        <div className="flex w-full shrink-0 justify-center md:w-[38%] md:max-w-106 lg:w-106">
          <motion.div
            {...ABOUT_IMAGE_CLIP_MOTION}
            className="w-full overflow-hidden rounded-xl"
          >
            <motion.div {...ABOUT_IMAGE_ZOOM_MOTION} className="w-full">
              <Image
                src="/moblie-img/about-workshop.webp"
                alt={ABOUT_STORY_CONTENT.imageAlt}
                width={350}
                height={255}
                className="h-auto w-full rounded-xl object-cover md:hidden"
              />
              <Image
                src="/aboutus/workshop.webp"
                alt={ABOUT_STORY_CONTENT.imageAlt}
                width={424}
                height={255}
                className="hidden h-auto w-full rounded-xl object-cover md:block"
              />
            </motion.div>
          </motion.div>
        </div>

        <div className="flex flex-1 flex-col gap-6 md:max-w-134.5 lg:gap-7.5">
          <motion.p
            {...ABOUT_LEAD_MOTION}
            className="text-lg font-medium text-subheading text-burgundy-dark md:text-[1.1875rem] lg:text-2xl"
          >
            {ABOUT_STORY_CONTENT.lead}
          </motion.p>

          <motion.p
            {...ABOUT_BODY_MOTION}
            className="text-base font-normal text-body text-muted-text md:text-sm lg:text-[0.9375rem]"
          >
            {ABOUT_STORY_CONTENT.body}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
