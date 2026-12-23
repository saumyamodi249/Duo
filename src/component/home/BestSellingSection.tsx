"use client";

import Image from "next/image";
import Link from "next/link";
import { useBestSellingScroll } from "@/hooks/useBestSellingScroll";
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
    <section className="w-full pt-30 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pl-5 pr-5 md:pl-[60px] md:pr-[62px]">
        <div className="text-[32px] font-medium leading-[1.1] tracking-[-0.01em] text-burgundy-dark">
          Best sellers
        </div>

        <div className="w-full sm:w-auto">
          <Link
            href="#collections"
            className="flex w-full sm:w-auto items-center justify-between gap-[160px] rounded-[8px] bg-burgundy px-[30px] py-[22px] text-[15px] font-medium text-cream text-nav-tracked"
          >
            <div>View all rings</div>
            <Image
              src="/home/arrow-up-right.svg"
              alt=""
              width={9}
              height={9}
              className="h-2.5 w-2.5"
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
        className="flex cursor-grab select-none gap-5 overflow-x-auto pl-5 pr-5 pt-10 pb-20 md:pl-[60px] md:pr-[62px] active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {BEST_SELLING_RINGS.map((ring) => (
          <div
            key={ring.id}
            className="flex min-w-[260px] flex-none flex-col lg:w-[calc((100%-60px)/4)]"
          >
            <div className="flex aspect-[0.75] items-center justify-center rounded-[8px] bg-card-bg p-6">
              <Image
                src={ring.image}
                alt={ring.name}
                width={220}
                height={220}
                draggable={false}
                className="h-auto w-full object-contain pointer-events-none"
              />
            </div>

            <div className="pt-5 text-[20px] font-medium leading-[1.4] tracking-normal text-burgundy-dark">
              {ring.name}
            </div>
            <div className="pt-[10px] text-[15px] font-normal text-body-tracked text-muted-text">
              {ring.price}
            </div>

            <div className="pt-[30px]">
              <Link
                href={ring.href}
                className="flex items-center justify-between rounded-[12px] border border-burgundy/40 px-[30px] py-[22px] text-[15px] font-medium text-burgundy text-nav-tracked"
              >
                <div>Configure</div>
                <Image
                  src="/header/arrow-up-right.svg"
                  alt=""
                  width={9}
                  height={9}
                  className="h-2.5 w-2.5"
                />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className=" pb-30 pl-[60px] pr-[62px]">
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
