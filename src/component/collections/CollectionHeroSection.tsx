"use client";

import { LuArrowLeft, LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { useCollectionsOverlay } from "@/hooks/useCollectionsOverlay";
import type { CollectionHeroSectionProps } from "@/types/common";
import { CollectionCircle } from "./CollectionCircle";

export function CollectionHeroSection({
  activeIndex: controlledIndex,
  activeItem: controlledItem,
  onPrev: controlledPrev,
  onNext: controlledNext,
  onSelect: controlledSelect,
  onClose,
}: CollectionHeroSectionProps) {
  const internal = useCollectionsOverlay(false, () => {});
  const activeIndex = controlledIndex ?? internal.activeIndex;
  const activeItem = controlledItem ?? internal.activeItem;
  const onPrev = controlledPrev ?? internal.handlePrev;
  const onNext = controlledNext ?? internal.handleNext;
  const onSelect = controlledSelect ?? internal.handleSelect;

  return (
    <div className="relative flex min-h-[calc(100vh-8rem)] flex-1 flex-col items-center justify-between gap-5 pt-6 pb-10 min-[360px]:gap-[30px] min-[360px]:pt-8 min-[360px]:pb-12 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center md:gap-4 md:px-8 md:pt-[40px] md:pb-[80px] lg:gap-6 lg:pt-[50px] lg:pr-[51px] lg:pb-[111px] lg:pl-[49.5px]">
      {/* Left column: Heading */}
      <div className="self-center text-center text-[28px] font-medium leading-[0.9] tracking-[-0.05em] text-burgundy-dark min-[360px]:text-[36px] md:self-start md:text-left md:text-[32px] lg:text-[46px] xl:text-[64px] 2xl:text-[74px]">
        <div className="whitespace-nowrap">Explore our</div>
        <div className="whitespace-nowrap">collections</div>
      </div>

      {/* Center column: Circle with ring & dots */}
      <CollectionCircle
        activeIndex={activeIndex}
        activeItem={activeItem}
        onSelect={onSelect}
      />

      {/* Right column: Controls & bottom collection info */}
      <div className="flex w-full flex-col items-center gap-[30px] md:h-full md:items-end md:justify-between">
        <div className="flex flex-row gap-[10px] md:mt-auto md:mb-auto md:flex-col">
          <button
            type="button"
            aria-label="Previous collection"
            onClick={onPrev}
            className="flex cursor-pointer items-center justify-center rounded-[8px] border border-burgundy-dark bg-card-bg/40 p-4 text-burgundy-dark transition-colors hover:bg-burgundy hover:text-cream lg:p-[21.82px]"
          >
            <LuArrowLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next collection"
            onClick={onNext}
            className="flex cursor-pointer items-center justify-center rounded-[8px] border border-burgundy-dark bg-cream-light p-4 text-burgundy-dark transition-colors hover:bg-burgundy hover:text-cream lg:p-[21.82px]"
          >
            <LuArrowRight size={16} />
          </button>
        </div>

        <div className="flex w-full max-w-[220px] shrink-0 flex-col items-center text-center md:w-[180px] md:items-start md:text-left lg:w-[220px] xl:w-[240px]">
          <div className="text-[13px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text">
            Collection
          </div>
          <div className="pt-[15px] text-[26px] font-medium leading-[1.2] tracking-[-0.05em] text-burgundy-dark md:text-[22px] lg:text-[28px] xl:text-[32px]">
            {activeItem.name}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="mt-[30px] inline-flex cursor-pointer items-center gap-[20px] whitespace-nowrap border-b border-burgundy/40 pb-1.5 text-[13px] font-medium leading-[1.4] tracking-[0.02em] text-burgundy lg:gap-[30px]"
          >
            <div>View collection</div>
            <LuArrowUpRight size={14} className="shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
}
