"use client";

import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";
import { CollectionImage } from "@/component/ourcollection/Image";
import { useOurCollection } from "@/hooks/useOurCollection";
import type {
  CollectionMenuLinkItem,
  OurCollectionProps,
} from "@/types/common";

export function OurCollection({ onClose }: OurCollectionProps) {
  const {
    hoveredFilter,
    previewImage,
    leftItems,
    rightItems,
    handleFilterHover,
  } = useOurCollection();

  const renderItem = (item: CollectionMenuLinkItem) => (
    <Link
      key={item.label}
      href={item.href}
      onMouseEnter={() => handleFilterHover(item.label)}
      onClick={onClose}
      className={`group flex items-center justify-between border-b border-divider-faq/60 py-2.5 text-2xl font-medium leading-[1.4] tracking-[-0.01em] transition-colors lg:flex-1 lg:py-[1.5dvh] ${
        item.isActive
          ? "text-burgundy"
          : "text-contact-text hover:text-burgundy"
      }`}
    >
      <div>{item.label}</div>
      <LuChevronRight
        size={13.33}
        strokeWidth={2.5}
        className={`shrink-0 leading-none tracking-[-0.02em] transition-colors ${
          item.isActive
            ? "text-burgundy"
            : "text-contact-text group-hover:text-burgundy"
        }`}
      />
    </Link>
  );

  return (
    <section className="flex w-full flex-col justify-start bg-dropdown-bg px-5 py-10 md:px-8 md:py-12 lg:h-[calc(82dvh-5.875rem)] lg:px-12.5 lg:py-15">
      <div className="flex h-full w-full flex-col items-stretch gap-8 lg:flex-row lg:items-stretch lg:gap-12.5">
        <div className="flex w-full min-w-0 flex-col lg:h-full lg:w-[calc(60%-1.5625rem)]">
          <div className="mb-6 text-[0.8125rem] font-normal leading-[1.4] tracking-[0.02em] text-contact-text lg:mb-[3dvh]">
            Choose a collection
          </div>

          <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2 lg:flex-1 lg:gap-x-10">
            <div className="flex flex-col lg:h-full">
              {leftItems.map(renderItem)}
            </div>
            <div className="flex flex-col lg:h-full">
              {rightItems.map(renderItem)}
            </div>
          </div>
        </div>

        <div className="w-full min-w-0 lg:w-[calc(40%-1.5625rem)]">
          <CollectionImage src={previewImage} alt={hoveredFilter} />
        </div>
      </div>
    </section>
  );
}
