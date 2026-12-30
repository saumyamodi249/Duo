"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  HERO_BUTTON_MOTION,
  HERO_SUBTITLE_MOTION,
  HERO_TEXT_MOTION,
  HERO_TITLE_MOTION,
} from "@/animation/home";
import { Header } from "@/component/common/Header";
import { HERO_CONTENT } from "@/data/home";
import { HeroSectionCard } from "./HeroSectionCard";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-1.25rem)] w-full flex-col justify-between overflow-hidden rounded-hero bg-neutral-900 text-hero-text">
      <Image
        src="/moblie-img/home-hero-bg.webp"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="pointer-events-none object-cover object-center md:hidden"
      />
      <Image
        src="/home/HeroSection/hero-bg.webp"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="pointer-events-none hidden object-cover object-center md:block"
      />

      <Header />

      <div className="relative z-10 flex flex-1 items-end px-5 pb-6.5 pt-16 md:items-end md:px-8 md:pb-7.75 md:pt-12 lg:items-center lg:px-12.5 lg:pb-0 lg:pt-0">
        <div className="flex w-full flex-col md:flex-row md:items-end md:justify-between md:gap-8 lg:block lg:max-w-166.25">
          <div className="flex flex-col md:flex-1">
            <div className="flex flex-col gap-3.75 md:gap-5">
              <motion.div
                {...HERO_SUBTITLE_MOTION}
                className="hidden text-lg font-medium leading-[1.4] text-hero-text md:block lg:text-xl"
              >
                {HERO_CONTENT.eyebrow}
              </motion.div>
              <motion.h1
                {...HERO_TITLE_MOTION}
                className="text-[3.125rem] font-medium text-hero-title text-hero-text md:text-[3.25rem] lg:text-[4.625rem]"
              >
                {HERO_CONTENT.title}
              </motion.h1>
              <motion.p
                {...HERO_TEXT_MOTION}
                className="text-lg font-normal text-body text-hero-text lg:text-xl"
              >
                {HERO_CONTENT.descriptionLine1}
                <br className="hidden md:inline" />{" "}
                {HERO_CONTENT.descriptionLine2}
              </motion.p>
            </div>

            <motion.button
              {...HERO_BUTTON_MOTION}
              type="button"
              className="mt-7.5 flex w-full cursor-pointer items-center justify-between rounded-lg bg-cream px-5 py-4 text-base font-medium text-body text-burgundy md:w-65 lg:hidden"
            >
              <div>{HERO_CONTENT.cta}</div>
              <Image
                src="/header/arrow-up-right.svg"
                alt=""
                width={9}
                height={9}
                className="h-2.5 w-2.5"
              />
            </motion.button>
          </div>

          <div className="mt-7.5 md:mt-0 md:shrink-0 lg:hidden">
            <HeroSectionCard />
          </div>
        </div>
      </div>

      <div className="hidden lg:absolute lg:bottom-7.75 lg:right-12.5 lg:z-10 lg:block">
        <HeroSectionCard />
      </div>
    </section>
  );
}
