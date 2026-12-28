"use client";

import Image from "next/image";
import { SALES_SHOPS } from "@/data/collections";
import { useBestSellingScroll } from "@/hooks/useHome";

export function SalesShopSection() {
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
    <section className="-mx-2.5 bg-burgundy-dark px-5 py-16 md:px-[42px] md:py-24 lg:px-[60px] lg:py-[120px]">
      <div className="flex flex-col justify-between gap-[20px] md:flex-row md:items-center">
        <div className="text-[36px] font-medium leading-[1.1] tracking-[-0.01em] text-cream md:text-[40px] lg:text-[48px]">
          Sales shope
        </div>

        <button
          type="button"
          className="inline-flex w-full max-w-[313px] cursor-pointer items-center justify-between gap-3 rounded-[12px] border border-rose-border py-[22px] pr-[20px] pl-[30px] text-[16px] font-medium text-cream text-nav-tracked md:w-[313px] md:py-[20px] md:text-[13px]"
        >
          <div>Find a store</div>
          <Image
            src="/common-assets/arrow-up-right.svg"
            alt=""
            width={9}
            height={9}
            className="h-2.5 w-2.5 shrink-0"
          />
        </button>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className="mt-10 flex cursor-grab select-none gap-4 overflow-x-auto active:cursor-grabbing [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:cursor-auto md:grid-cols-2 md:gap-5 md:overflow-visible lg:grid-cols-3"
      >
        {SALES_SHOPS.map((shop) => (
          <div
            key={shop.id}
            className="flex w-[72vw] flex-none flex-col md:w-auto"
          >
            <div className="aspect-[1.2] w-full overflow-hidden rounded-[8px] bg-burgundy-dark">
              <Image
                src={shop.image}
                alt={shop.name}
                width={420}
                height={350}
                draggable={false}
                className="pointer-events-none h-full w-full object-cover"
              />
            </div>

            <div className="pt-5 text-[18px] font-medium leading-[1.4] text-cream md:text-[20px]">
              {shop.name}
            </div>
            <div className="pt-2.5 text-[16px] font-normal text-body-tracked text-footer-muted lg:text-[15px]">
              {shop.address}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 md:hidden">
        <div
          onClick={handleBarClick}
          className="relative h-[1px] w-full cursor-pointer bg-cream/20"
        >
          <div
            ref={indicatorRef}
            className="absolute top-0 left-0 h-[1px] w-1/3 bg-cream transition-all duration-300 ease-out"
          />
        </div>
      </div>
    </section>
  );
}
