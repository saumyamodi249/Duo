"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useStoryOrbit } from "@/hooks/useHome";

import {
  STORY_CTA_BUTTON_MOTION,
  STORY_CTA_WRAPPER_MOTION,
  STORY_TITLE_MOTION,
  STORY_WATERMARK_MOTION,
} from "@/animation/home";
import { STORY_CONTENT } from "@/data/home";

export function StorySection() {
  const {
    containerRef,
    mobileTopRef,
    mobileBottomRef,
    setOrbitItemRef,
    setMobileTopItemRef,
    setMobileBottomItemRef,
  } = useStoryOrbit();

  return (
    <section className="px-2.5 py-20 md:pl-8 md:pr-5 lg:pl-12.75 lg:pr-0 lg:-mr-1.25">
      <div
        ref={containerRef}
        className="relative flex w-full flex-col items-center justify-center md:min-h-150 lg:min-h-160"
      >
        {/* Mobile top photos */}
        <div
          ref={mobileTopRef}
          className="relative z-20 mb-10 flex w-full items-start px-2.5 md:hidden"
        >
          <div
            ref={setMobileTopItemRef(0)}
            className="w-[65%] shrink-0 opacity-0 motion-reduce:opacity-100"
          >
            <Image
              src="/moblie-img/home-story-craft-bench.webp"
              alt="Craftsmanship bench"
              width={228}
              height={148}
              className="aspect-[228/148] w-full rounded-story-sm object-cover"
            />
          </div>
          <div
            ref={setMobileTopItemRef(1)}
            className="-ml-[10%] mt-8 w-[41%] shrink-0 opacity-0 motion-reduce:opacity-100"
          >
            <Image
              src="/moblie-img/home-story-craft-filing.webp"
              alt="Ring filing"
              width={144}
              height={168}
              className="aspect-[144/168] w-full rounded-story-sm object-cover"
            />
          </div>
        </div>

        {/* Center interlocking rings watermark (tablet & desktop) */}
        <motion.div
          {...STORY_WATERMARK_MOTION}
          className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex"
        >
          <Image
            src="/home/StorySection/story-rings-bg.svg"
            alt=""
            width={912}
            height={634}
            className="h-auto w-full max-w-228 max-h-237.5 object-contain"
          />
        </motion.div>

        {/* Desktop & Tablet floating craftsmanship photos */}
        <div className="pointer-events-none hidden md:block">
          <div
            ref={setOrbitItemRef(0)}
            className="absolute top-3 left-6 z-10 w-50 opacity-0 motion-reduce:opacity-100 lg:left-20 lg:w-75"
          >
            <Image
              src="/home/StorySection/craft-bench.webp"
              alt="Craftsmanship bench"
              width={240}
              height={160}
              className="aspect-[1.53] w-full rounded-story-md object-cover"
            />
          </div>
          <div
            ref={setOrbitItemRef(1)}
            className="absolute top-6 right-12 w-30 opacity-0 motion-reduce:opacity-100 lg:right-38 lg:w-40"
          >
            <Image
              src="/home/StorySection/craft-filing.webp"
              alt="Ring filing"
              width={140}
              height={140}
              className="aspect-[0.85] w-full rounded-story-md object-cover"
            />
          </div>
          <div
            ref={setOrbitItemRef(2)}
            className="absolute bottom-0 left-16 z-10 w-30 opacity-0 motion-reduce:opacity-100 lg:left-28 lg:w-40 xl:left-50"
          >
            <Image
              src="/home/StorySection/craft-setting.webp"
              alt="Stone setting"
              width={150}
              height={160}
              className="aspect-[0.85] w-full rounded-story-md object-cover"
            />
          </div>
          <div
            ref={setOrbitItemRef(3)}
            className="absolute top-148 left-32 w-45 opacity-0 motion-reduce:opacity-100 lg:left-44 lg:w-65 xl:left-65"
          >
            <Image
              src="/home/StorySection/craft-soldering.webp"
              alt="Diamond inspection with tweezers"
              width={180}
              height={130}
              className="aspect-[1.43] w-full rounded-story-md object-cover"
            />
          </div>
          <div
            ref={setOrbitItemRef(4)}
            className="absolute top-140 right-48 w-27.5 opacity-0 motion-reduce:opacity-100 lg:right-52 lg:w-35 xl:right-85"
          >
            <Image
              src="/home/StorySection/craft-loupe.webp"
              alt="Diamond inspection with loupe"
              width={140}
              height={150}
              className="aspect-[0.85] w-full rounded-story-md object-cover"
            />
          </div>
          <div
            ref={setOrbitItemRef(5)}
            className="absolute bottom-12 right-0 w-47.5 opacity-0 motion-reduce:opacity-100 md:-right-7.5 lg:-right-1.25 lg:w-75"
          >
            <Image
              src="/home/StorySection/craft-tweezers.webp"
              alt="Ring soldering"
              width={220}
              height={150}
              className="aspect-[1.35] w-full rounded-story-md object-cover"
            />
          </div>
        </div>

        {/* Center content */}
        <div className="relative z-10 mx-auto flex w-full max-w-200 flex-col items-center gap-7.5 text-center md:gap-10">
          {/* Mobile interlocking rings watermark */}
          <motion.div
            {...STORY_WATERMARK_MOTION}
            className="pointer-events-none absolute -inset-x-2.5 top-1/2 z-0 flex -translate-y-[43%] items-center justify-center md:hidden"
          >
            <Image
              src="/moblie-img/home-story-rings-bg.svg"
              alt=""
              width={390}
              height={398}
              className="h-auto w-[130%] max-w-none object-contain"
            />
          </motion.div>

          <motion.div
            {...STORY_TITLE_MOTION}
            className="relative z-10 w-full max-w-82.5 text-4xl font-medium text-section-title text-burgundy-dark md:max-w-full md:text-[2.5rem] lg:text-5xl"
          >
            {STORY_CONTENT.title}
          </motion.div>

          <motion.div
            {...STORY_CTA_WRAPPER_MOTION}
            className="relative z-10 w-full md:w-auto"
          >
            <motion.button
              type="button"
              {...STORY_CTA_BUTTON_MOTION}
              className="group inline-flex w-full cursor-pointer items-center justify-between rounded-xl bg-burgundy px-7.5 py-5 text-base font-medium text-nav-btn text-cream md:w-85"
            >
              <div>{STORY_CONTENT.cta}</div>
              <Image
                src="/common-assets/arrow-up-right.svg"
                alt=""
                width={9}
                height={9}
                className="h-2.5 w-2.5 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.button>
          </motion.div>
        </div>

        {/* Mobile bottom photos */}
        <div
          ref={mobileBottomRef}
          className="relative z-20 mt-10 flex w-full flex-col md:hidden"
        >
          <div
            ref={setMobileBottomItemRef(0)}
            className="mt-14 -mr-5 ml-auto w-[46%] opacity-0 motion-reduce:opacity-100"
          >
            <Image
              src="/moblie-img/home-story-craft-tweezers.webp"
              alt="Ring soldering"
              width={162}
              height={148}
              className="aspect-[162/148] w-full rounded-story-sm object-cover"
            />
          </div>
          <div className="-mt-16 flex flex-col items-start">
            <div
              ref={setMobileBottomItemRef(1)}
              className="z-10 w-[40%] opacity-0 motion-reduce:opacity-100"
            >
              <Image
                src="/moblie-img/home-story-craft-setting.webp"
                alt="Stone setting"
                width={140}
                height={164}
                className="aspect-[140/164] w-full rounded-story-sm object-cover"
              />
            </div>
            <div
              ref={setMobileBottomItemRef(2)}
              className="relative z-20 -mt-16 ml-[20%] w-[56%] opacity-0 motion-reduce:opacity-100"
            >
              <Image
                src="/moblie-img/home-story-craft-soldering.webp"
                alt="Diamond inspection with tweezers"
                width={199}
                height={141}
                className="aspect-[199/141] w-full rounded-story-sm object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
