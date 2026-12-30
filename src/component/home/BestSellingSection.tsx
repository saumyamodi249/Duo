"use client";

import Image from "next/image";
import Link from "next/link";
import { RingCard } from "@/component/common/RingCard";
import { ScrollProgressBar } from "@/component/common/ScrollProgressBar";
import { BEST_SELLING_CONTENT } from "@/data/home";
import { useBestSellingScroll } from "@/hooks/useHome";
import { BEST_SELLING_RINGS } from "@/utils/rings";

export function BestSellingSection() {
  const {
    scrollRef,
    indicatorRef,
    handleScroll,
    handleMouseDown,
    handleMouseMove,
    stopDragging,
    handleMouseEnter,
    handleMouseLeave,
    handleTouchStart,
    handleTouchEnd,
    handleBarClick,
  } = useBestSellingScroll({ autoScroll: true });
  return (
    <section className="w-full pt-20 pb-20 md:pt-24 lg:pt-30">
      <div className="flex flex-col justify-between gap-5 px-2.5 md:flex-row md:items-center md:gap-4 md:px-8 lg:pl-12.5 lg:pr-13">
        <div className="text-2xl font-medium text-section-title text-burgundy-dark md:text-[1.75rem] lg:text-[2rem]">
          {BEST_SELLING_CONTENT.title}
        </div>

        <div className="w-full md:w-auto">
          <Link
            href="/our-collection/collection"
            className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg bg-burgundy px-7.5 py-5.5 text-base font-medium text-cream text-nav-btn md:w-81.25"
          >
            <div>{BEST_SELLING_CONTENT.cta}</div>
            <Image
              src="/common-assets/arrow-up-right.svg"
              alt=""
              width={9}
              height={9}
              className="h-2.5 w-2.5 shrink-0"
            />
          </Link>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        className="-mx-2.5 flex cursor-grab select-none gap-5 overflow-x-auto px-5 pt-10 pb-10 md:px-10.5 lg:px-15 active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {BEST_SELLING_RINGS.map((ring) => (
          <RingCard
            key={ring.id}
            name={ring.name}
            price={ring.price}
            image={ring.image}
            className="w-[72vw] flex-none sm:min-w-60 md:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3.75rem)/4)]"
          />
        ))}
      </div>

      <ScrollProgressBar
        indicatorRef={indicatorRef}
        onBarClick={handleBarClick}
        className="px-2.5 md:px-8 lg:pl-15 lg:pr-15.5"
      />
    </section>
  );
}
