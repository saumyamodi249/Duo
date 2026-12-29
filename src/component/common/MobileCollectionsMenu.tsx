"use client";

import Link from "next/link";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { OUR_COLLECTION_FILTERS } from "@/data/ourcollection";
import type { MobileCollectionsMenuProps } from "@/types/common";

export function MobileCollectionsMenu({
  activeSlug,
  onBack,
  onSelect,
}: MobileCollectionsMenuProps) {
  return (
    <div className="flex w-full flex-col gap-10  pt-[53px] pb-[10px]">
      <button
        type="button"
        onClick={onBack}
        className="flex w-fit cursor-pointer items-center gap-2 text-[16px] font-normal leading-[1.5] tracking-[0.02em] text-contact-text transition-colors hover:text-burgundy"
      >
        <LuChevronLeft size={16} className="shrink-0" />
        <div>Main menu</div>
      </button>

      <div className="flex w-full flex-col">
        {OUR_COLLECTION_FILTERS.map((label) => {
          const slug = label.toLowerCase().replace(/\s+/g, "-");
          const encodedSlug = encodeURIComponent(slug);
          const isActive = activeSlug === slug;

          return (
            <Link
              key={label}
              href={`/our-collection/${encodedSlug}`}
              onClick={onSelect}
              className={`group flex w-full items-center justify-between border-b border-card-bg py-5 text-[24px] font-normal text-section-title transition-colors ${
                isActive
                  ? "text-burgundy"
                  : "text-contact-text hover:text-burgundy active:text-burgundy"
              }`}
            >
              <div>{label}</div>
              <LuChevronRight
                size={18}
                className={`shrink-0 transition-colors ${
                  isActive
                    ? "text-burgundy"
                    : "text-contact-text group-hover:text-burgundy group-active:text-burgundy"
                }`}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
