"use client";

import Link from "next/link";
import { LuArrowLeft, LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import type { CollectionListProps } from "@/types/common";
import { encodeCollectionSlug } from "@/utils/slug";

export function CollectionList({
  collectionSlug = "collection",
  activeItem,
  onPrev,
  onNext,
  onClose,
}: CollectionListProps) {
  return (
    <div className="flex w-full flex-col items-center gap-7.5 md:w-auto md:self-stretch md:items-end md:justify-between">
      <div className="flex flex-row gap-2.5 md:mt-auto md:mb-auto md:flex-col">
        <button
          type="button"
          aria-label="Previous collection"
          onClick={onPrev}
          className="flex h-13.75 w-13.75 cursor-pointer items-center justify-center rounded-lg border border-burgundy-dark bg-card-bg/40 text-burgundy-dark transition-colors hover:bg-burgundy hover:text-cream lg:h-auto lg:w-auto lg:p-[1.36375rem]"
        >
          <LuArrowLeft size={16} />
        </button>
        <button
          type="button"
          aria-label="Next collection"
          onClick={onNext}
          className="flex h-13.75 w-13.75 cursor-pointer items-center justify-center rounded-lg border border-burgundy-dark bg-cream-light text-burgundy-dark transition-colors hover:bg-burgundy hover:text-cream lg:h-auto lg:w-auto lg:p-[1.36375rem]"
        >
          <LuArrowRight size={16} />
        </button>
      </div>

      <div className="flex w-full max-w-55 shrink-0 flex-col items-center text-center md:mr-10 md:mb-8 md:w-45 md:items-start md:text-left lg:mr-28 lg:mb-14 lg:w-55 xl:mr-36 xl:w-60">
        <div className="mb-3.75 text-[0.8125rem] font-normal text-body text-muted-text">
          Collection
        </div>
        <div className="text-[1.625rem] font-medium text-collection-title text-burgundy-dark md:text-[1.375rem] lg:text-[1.75rem] xl:text-[2rem]">
          {activeItem.name}
        </div>
        <Link
          href={`/our-collection/${encodeCollectionSlug(
            decodeURIComponent(collectionSlug)
          )}/${encodeCollectionSlug(activeItem.name)}`}
          onClick={onClose}
          className="mt-5 inline-flex cursor-pointer items-center gap-5 whitespace-nowrap border-b border-burgundy/40 pb-1.5 text-[0.8125rem] font-medium text-body text-burgundy md:mt-7.5 lg:gap-7.5"
        >
          <div>View collection</div>
          <LuArrowUpRight size={14} className="shrink-0" />
        </Link>
      </div>
    </div>
  );
}
