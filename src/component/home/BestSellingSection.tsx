"use client";

import Image from "next/image";
import Link from "next/link";
import { RingCard } from "@/component/common/RingCard";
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
    handleBarClick,
  } = useBestSellingScroll();
  return (
    <section className="w-full pt-20 pb-20 md:pt-24 lg:pt-30">
      <div className="flex flex-col justify-between gap-[20px] pl-2.5 pr-2.5 md:flex-row md:items-center md:gap-4 md:pl-8 md:pr-8 lg:pl-[50px] lg:pr-[52px]">
        <div className="text-[24px] font-medium leading-[1.1] tracking-[-0.01em] text-burgundy-dark md:text-[28px] lg:text-[32px]">
          Best sellers
        </div>

        <div className="w-full md:w-auto">
          <Link
            href="/collections"
            className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] bg-burgundy px-[30px] py-[22px] text-[15px] font-medium text-cream text-nav-tracked md:w-[325px]"
          >
            <div>View all rings</div>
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
        onMouseLeave={stopDragging}
        className="flex cursor-grab select-none gap-5 overflow-x-auto pl-2.5 pr-2.5 pt-10 pb-20 md:pl-8 md:pr-8 lg:pl-[50px] lg:pr-[52px] active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {BEST_SELLING_RINGS.map((ring) => (
          <RingCard
            key={ring.id}
            name={ring.name}
            price={ring.price}
            image={ring.image}
            className="w-[72vw] flex-none sm:min-w-[240px] md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)]"
          />
        ))}
      </div>

      <div className="pb-5 pl-2.5 pr-2.5 md:pl-8 md:pr-8 lg:pl-[60px] lg:pr-[62px]">
        <div
          onClick={handleBarClick}
          className="relative h-[1px] w-full cursor-pointer bg-track-bg"
        >
          <div
            ref={indicatorRef}
            className="absolute top-0 left-0 h-[1px] w-1/4 bg-burgundy transition-all duration-300 ease-out"
          />
        </div>
      </div>
    </section>
  );
}
