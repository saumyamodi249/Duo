"use client";

import Image from "next/image";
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
      <div className="flex flex-col justify-between gap-[20px] pl-5 pr-5 md:flex-row md:items-center md:gap-4 md:pl-8 md:pr-8 lg:pl-[50px] lg:pr-[52px]">
        <div className="text-[24px] font-medium leading-[1.1] tracking-[-0.01em] text-burgundy-dark md:text-[28px] lg:text-[32px]">
          Best sellers
        </div>

        <div className="w-full md:w-auto">
          <button
            type="button"
            className="flex w-full cursor-pointer items-center justify-between rounded-[8px] bg-burgundy px-[30px] py-[22px] text-[15px] font-medium text-cream text-nav-tracked md:w-[325px]"
          >
            <div>View all rings</div>
            <Image
              src="/common-assets/arrow-up-right.svg"
              alt=""
              width={9}
              height={9}
              className="h-2.5 w-2.5"
            />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className="flex cursor-grab select-none gap-5 overflow-x-auto pl-5 pr-5 pt-10 pb-20 md:pl-8 md:pr-8 lg:pl-[50px] lg:pr-[52px] active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {BEST_SELLING_RINGS.map((ring) => (
          <div
            key={ring.id}
            className="flex w-[72vw] flex-none flex-col sm:min-w-[240px] md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-60px)/4)]"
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

            <div className="pt-5 text-[18px] font-medium leading-[1.4] tracking-normal text-burgundy-dark md:text-[20px]">
              {ring.name}
            </div>
            <div className="pt-[10px] text-[16px] font-normal text-body-tracked text-muted-text md:text-[15px]">
              {ring.price}
            </div>

            <div className="pt-[30px]">
              <button
                type="button"
                className="flex w-full cursor-pointer items-center justify-between rounded-[12px] border border-burgundy/40 px-[30px] py-[22px] text-[15px] font-medium text-burgundy text-nav-tracked"
              >
                <div>Configure</div>
                <Image
                  src="/header/arrow-up-right.svg"
                  alt=""
                  width={9}
                  height={9}
                  className="h-2.5 w-2.5"
                />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="pb-5 pl-5 pr-5 md:pl-8 md:pr-8 lg:pl-[60px] lg:pr-[62px]">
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
