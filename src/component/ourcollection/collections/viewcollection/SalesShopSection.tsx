"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";
import { ScrollProgressBar } from "@/component/common/ScrollProgressBar";
import { SALES_SHOPS } from "@/data/collections";
import { useBestSellingScroll } from "@/hooks/useHome";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function SalesShopSection() {
  const [hasEntered, setHasEntered] = useState(false);
  const {
    scrollRef,
    indicatorRef,
    handleScroll,
    handleMouseDown,
    handleMouseMove,
    stopDragging,
    handleBarClick,
  } = useBestSellingScroll();

  return (
    <motion.section
      onViewportEnter={() => setHasEntered(true)}
      viewport={{ once: true, amount: 0.08 }}
      className="-mx-2.5 bg-burgundy-dark px-5 py-16 md:px-10.5 md:py-24 lg:px-15 lg:py-30"
    >
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
          transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
          className="text-4xl font-medium text-section-title text-cream md:text-[2.5rem] lg:text-5xl"
        >
          Sales shope
        </motion.div>

        <motion.button
          type="button"
          initial={{ opacity: 0, y: 26 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }}
          whileHover={{
            y: -2,
            transition: { duration: 0.25, ease: EDITORIAL_EASE },
          }}
          whileTap={{
            scale: 0.985,
            transition: { duration: 0.15, ease: EDITORIAL_EASE },
          }}
          transition={{ duration: 0.8, delay: 0.12, ease: EDITORIAL_EASE }}
          className="group inline-flex w-full max-w-78.25 cursor-pointer items-center justify-between gap-3 rounded-xl border border-rose-border py-5.5 pr-5 pl-7.5 text-base font-medium text-cream text-nav-btn transition-colors duration-300 hover:border-cream md:w-78.25 md:py-5 md:text-[0.8125rem]"
        >
          <div>Find a store</div>
          <Image
            src="/common-assets/arrow-up-right.svg"
            alt=""
            width={9}
            height={9}
            className="h-2.5 w-2.5 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </motion.button>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className="mt-10 flex cursor-grab select-none gap-4 overflow-x-auto active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:grid lg:cursor-auto lg:grid-cols-3 lg:gap-5 lg:overflow-visible"
      >
        {SALES_SHOPS.map((shop, idx) => (
          <motion.div
            key={shop.id}
            initial={{ opacity: 0, y: 36 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 }}
            transition={{
              duration: 0.8,
              delay: 0.1 + idx * 0.1,
              ease: EDITORIAL_EASE,
            }}
            className="group flex w-[72vw] flex-none flex-col md:w-[45vw] lg:w-auto"
          >
            <motion.div
              initial={{ clipPath: "inset(12% 0% 0% 0% round 0.5rem)" }}
              animate={
                hasEntered
                  ? { clipPath: "inset(0% 0% 0% 0% round 0.5rem)" }
                  : { clipPath: "inset(12% 0% 0% 0% round 0.5rem)" }
              }
              transition={{
                duration: 0.95,
                delay: 0.12 + idx * 0.1,
                ease: EDITORIAL_EASE,
              }}
              className="aspect-[1.2] w-full overflow-hidden rounded-lg bg-burgundy-dark"
            >
              <Image
                src={shop.image}
                alt={shop.name}
                width={420}
                height={350}
                draggable={false}
                className="pointer-events-none h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </motion.div>

            <div className="pt-5 text-lg font-medium leading-[1.4] text-cream md:text-xl">
              {shop.name}
            </div>
            <div className="pt-2.5 text-base font-normal text-body text-footer-muted lg:text-[0.9375rem]">
              {shop.address}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: 0.7, delay: 0.15, ease: EDITORIAL_EASE }}
      >
        <ScrollProgressBar
          indicatorRef={indicatorRef}
          onBarClick={handleBarClick}
          trackClassName="bg-cream/20"
          indicatorClassName="w-1/3 bg-cream"
          className="mt-10 lg:hidden"
        />
      </motion.div>
    </motion.section>
  );
}
