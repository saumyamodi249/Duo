"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { Header } from "@/component/common/Header";
import { HeroSectionCard } from "./HeroSectionCard";

export function HeroSection() {
  const { scrollY } = useScroll();
  const [hasScrolled, setHasScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (currentScrollY) => {
    if (currentScrollY > 1) setHasScrolled(true);
  });

  return (
    <section className="relative flex min-h-[calc(100vh-1.25rem)] w-full flex-col justify-between overflow-hidden rounded-[10px] bg-neutral-900 bg-[url('/moblie-img/home-hero-bg.svg')] bg-cover bg-center text-hero-text md:bg-[url('/home/HeroSection/hero-bg.svg')]">
      <Header />

      <div className="relative flex flex-1 items-end px-2.5 pb-6.5 pt-16 md:items-end md:px-8 md:pb-7.75 md:pt-12 lg:items-center lg:px-12.5 lg:pb-0 lg:pt-0">
        <div className="flex w-full flex-col md:flex-row md:items-end md:justify-between md:gap-8 lg:block lg:max-w-166.25">
          <div className="flex flex-col md:flex-1">
            <div className="flex flex-col gap-3.75 md:gap-5">
              <motion.div
                initial={{ opacity: 0, y: 55 }}
                animate={
                  hasScrolled
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 55 }
                }
                transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
                className="hidden text-[18px] font-medium leading-[1.4] text-hero-text md:block lg:text-[20px]"
              >
                Made in Belgium
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 75 }}
                animate={
                  hasScrolled
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 75 }
                }
                transition={{ duration: 0.85, delay: 0.48, ease: "easeOut" }}
                className="text-[50px] font-medium text-hero-title text-hero-text md:text-[52px] lg:text-[74px]"
              >
                The perfect wedding ring to say yes!
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 65 }}
                animate={
                  hasScrolled
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 65 }
                }
                transition={{ duration: 0.8, delay: 0.68, ease: "easeOut" }}
                className="text-[18px] font-normal text-body text-hero-text lg:text-[20px]"
              >
                Create rings that reflect who you are,
                <br className="hidden md:inline" /> at the heart of your story.
              </motion.p>
            </div>

            <motion.button
              initial={{ opacity: 0, y: 45 }}
              animate={
                hasScrolled
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 45 }
              }
              transition={{ duration: 0.75, delay: 0.85, ease: "easeOut" }}
              type="button"
              className="mt-7.5 flex w-full cursor-pointer items-center justify-between rounded-[8px] bg-cream px-5 py-4 text-[15px] font-medium text-body text-burgundy md:w-65 lg:hidden"
            >
              <div>Start my creation</div>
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

      <div className="hidden lg:absolute lg:bottom-7.75 lg:right-12.5 lg:block">
        <HeroSectionCard />
      </div>
    </section>
  );
}
