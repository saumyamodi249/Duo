"use client";

import { motion } from "motion/react";
import { HERO_TEXT_MOTION, HERO_TITLE_MOTION } from "@/animation/home";
import { Header } from "@/component/common/Header";
import type { PageHeroProps } from "@/types/common";

export function PageHero({
  backgroundClassName,
  contentClassName = "pb-8.75",
  title,
  description,
}: PageHeroProps) {
  return (
    <section
      className={`relative flex min-h-[calc(100vh-1.25rem)] w-full flex-col justify-between overflow-hidden rounded-xl bg-neutral-900 bg-cover bg-center text-hero-text ${backgroundClassName}`}
    >
      <Header />

      <div
        className={`relative flex flex-1 items-end px-5 md:px-8 md:pb-7.75 md:pt-12 lg:items-center lg:px-12.5 lg:py-0 ${contentClassName}`}
      >
        <div className="flex max-w-166.25 flex-col gap-3.75 md:gap-5">
          <motion.h1
            {...HERO_TITLE_MOTION}
            className="text-[3.125rem] font-medium text-hero-title text-hero-text md:text-6xl lg:text-[4.625rem]"
          >
            {title}
          </motion.h1>
          <motion.p
            {...HERO_TEXT_MOTION}
            className="text-lg font-normal text-body text-hero-text lg:text-xl"
          >
            {description}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
