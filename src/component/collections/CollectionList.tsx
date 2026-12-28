"use client";

import Link from "next/link";
import { LuArrowLeft, LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import type { CollectionListProps } from "@/types/common";

export function CollectionList({
  activeItem,
  onPrev,
  onNext,
  onClose,
}: CollectionListProps) {
  return (
    <div className="flex w-full flex-col items-center gap-7.5 md:h-full md:items-end md:justify-between">
      <div className="flex flex-row gap-2.5 md:mt-auto md:mb-auto md:flex-col">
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

      <div className="flex w-full max-w-55 shrink-0 flex-col items-center text-center md:w-45 md:items-start md:text-left lg:w-55 xl:w-60">
        <div className="text-[13px] font-normal text-body text-muted-text">
          Collection
        </div>
        <div className="pt-3.75 text-[26px] font-medium text-collection-title text-burgundy-dark md:text-[22px] lg:text-[28px] xl:text-[32px]">
          {activeItem.name}
        </div>
        <Link
          href={`/collections/${encodeURIComponent(
            activeItem.name.toLowerCase().replace(/\s+/g, "-")
          )}`}
          onClick={onClose}
          className="mt-7.5 inline-flex cursor-pointer items-center gap-5 whitespace-nowrap border-b border-burgundy/40 pb-1.5 text-[13px] font-medium text-body text-burgundy lg:gap-7.5"
        >
          <div>View collection</div>
          <LuArrowUpRight size={14} className="shrink-0" />
        </Link>
      </div>
    </div>
  );
}
