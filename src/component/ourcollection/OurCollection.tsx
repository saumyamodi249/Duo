"use client";

import Link from "next/link";
import { LuChevronRight } from "react-icons/lu";
import { CollectionImage } from "@/component/ourcollection/Image";
import { useOurCollection } from "@/hooks/useOurCollection";
import type { OurCollectionProps } from "@/types/common";

export function OurCollection({ onClose }: OurCollectionProps) {
  const {
    hoveredFilter,
    previewImage,
    leftColumn,
    rightColumn,
    handleFilterHover,
  } = useOurCollection();

  const renderItem = (label: string) => {
    const isActive = hoveredFilter === label;
    const slug = encodeURIComponent(label.toLowerCase().replace(/\s+/g, "-"));
    const href = isActive
      ? `/our-collection/${slug}?img=${encodeURIComponent(previewImage)}`
      : `/our-collection/${slug}`;

    return (
      <Link
        key={label}
        href={href}
        onMouseEnter={() => handleFilterHover(label)}
        onClick={onClose}
        className={`group flex items-center justify-between border-b border-divider-faq/60 py-2.5 text-[24px] font-medium leading-[1.4] tracking-[-0.01em] transition-colors lg:flex-1 lg:py-[1.5dvh] ${
          isActive
            ? "text-burgundy"
            : "text-contact-text hover:text-burgundy"
        }`}
      >
        <div>{label}</div>
        <LuChevronRight
          size={13.33}
          strokeWidth={2.5}
          className={`shrink-0 leading-none tracking-[-0.02em] transition-colors ${
            isActive
              ? "text-burgundy"
              : "text-contact-text group-hover:text-burgundy"
          }`}
        />
      </Link>
    );
  };

  return (
    <section className="flex w-full flex-col justify-start bg-dropdown-bg px-5 py-10 md:px-8 md:py-12 lg:h-[calc(82dvh-94px)] lg:px-12.5 lg:py-15">
      <div className="flex h-full w-full flex-col items-stretch gap-8 lg:flex-row lg:items-stretch lg:gap-12.5">
        <div className="flex w-full min-w-0 flex-col lg:h-full lg:w-[calc(60%-25px)]">
          <div className="mb-6 text-[13px] font-normal leading-[1.4] tracking-[0.02em] text-contact-text lg:mb-[3dvh]">
            Choose a collection
          </div>

          <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2 lg:flex-1 lg:gap-x-10">
            <div className="flex flex-col lg:h-full">{leftColumn.map(renderItem)}</div>
            <div className="flex flex-col lg:h-full">{rightColumn.map(renderItem)}</div>
          </div>
        </div>

        <div className="w-full min-w-0 lg:w-[calc(40%-25px)]">
          <CollectionImage src={previewImage} alt={hoveredFilter} />
        </div>
      </div>
    </section>
  );
}
