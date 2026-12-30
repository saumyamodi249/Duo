"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { LuChevronRight } from "react-icons/lu";
import {
  COLLECTION_CURTAIN_MOTION,
  COLLECTION_DROPDOWN_EXIT_MOTION,
  COLLECTION_LABEL_MOTION,
  COLLECTION_PREVIEW_CLIP_MOTION,
  getCollectionRowChevronMotion,
  getCollectionRowLabelMotion,
  getCollectionRowLineMotion,
} from "@/animation/collection";
import { CollectionImage } from "@/component/ourcollection/Image";
import { useOurCollection } from "@/hooks/useOurCollection";
import type {
  CollectionMenuLinkItem,
  OurCollectionProps,
} from "@/types/common";

export function OurCollection({
  onClose,
  disableCurtain = false,
}: OurCollectionProps) {
  const {
    hoveredFilter,
    previewImage,
    leftItems,
    rightItems,
    handleFilterHover,
  } = useOurCollection();

  const renderItem = (
    item: CollectionMenuLinkItem,
    index: number,
    baseDelay: number,
  ) => {
    const isHighlighted = item.isActive || hoveredFilter === item.label;
    const itemDelay = baseDelay + index * 0.045;

    return (
      <div
        key={item.label}
        className="relative will-change-[transform,opacity] lg:flex lg:flex-1"
      >
        <Link
          href={item.href}
          onMouseEnter={() => handleFilterHover(item.label)}
          onClick={onClose}
          className={`group relative flex w-full items-center justify-between py-2.5 text-2xl font-medium leading-[1.4] tracking-[-0.01em] transition-colors duration-300 lg:py-[1.5dvh] ${
            isHighlighted
              ? "text-burgundy"
              : "text-contact-text hover:text-burgundy"
          }`}
        >
          <span className="overflow-hidden">
            <motion.span
              {...getCollectionRowLabelMotion(itemDelay)}
              className="block transition-transform duration-300 ease-out group-hover:translate-x-1.5"
            >
              {item.label}
            </motion.span>
          </span>

          <motion.span
            {...getCollectionRowChevronMotion(itemDelay)}
            className="flex shrink-0 items-center"
          >
            <LuChevronRight
              size={13.33}
              strokeWidth={2.5}
              className={`shrink-0 leading-none tracking-[-0.02em] transition-all duration-300 ease-out group-hover:translate-x-1 ${
                isHighlighted
                  ? "text-burgundy"
                  : "text-contact-text group-hover:text-burgundy"
              }`}
            />
          </motion.span>

          {/* Drawn editorial hairline divider */}
          <motion.span
            aria-hidden="true"
            {...getCollectionRowLineMotion(itemDelay)}
            className="pointer-events-none absolute right-0 bottom-0 left-0 h-px origin-left bg-divider-faq/60"
          />

          {/* Classic sliding burgundy underline on active/hover */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute right-0 bottom-0 left-0 h-px origin-left bg-burgundy transition-transform duration-500 ease-out ${
              isHighlighted ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
            }`}
          />
        </Link>
      </div>
    );
  };

  const innerContent = (
    <div className="flex h-full w-full flex-col items-stretch gap-8 lg:flex-row lg:items-stretch lg:gap-12.5">
      <div className="flex w-full min-w-0 flex-col lg:h-full lg:w-[calc(60%-1.5625rem)]">
        <motion.div
          {...COLLECTION_LABEL_MOTION}
          className="mb-6 text-[0.8125rem] font-normal leading-[1.4] tracking-[0.04em] text-contact-text will-change-[transform,opacity] lg:mb-[3dvh]"
        >
          Choose a collection
        </motion.div>

        <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2 lg:flex-1 lg:gap-x-10">
          <div className="flex flex-col lg:h-full">
            {leftItems.map((item, idx) => renderItem(item, idx, 0.14))}
          </div>
          <div className="flex flex-col lg:h-full">
            {rightItems.map((item, idx) => renderItem(item, idx, 0.2))}
          </div>
        </div>
      </div>

      <motion.div
        {...COLLECTION_PREVIEW_CLIP_MOTION}
        className="w-full min-w-0 will-change-[clip-path,opacity] lg:w-[calc(40%-1.5625rem)]"
      >
        <CollectionImage src={previewImage} alt={hoveredFilter} />
      </motion.div>
    </div>
  );

  const sectionClassName =
    "flex w-full flex-col justify-start overflow-hidden bg-dropdown-bg px-5 py-10 md:px-8 md:py-12 lg:h-[calc(82dvh-5.875rem)] lg:px-12.5 lg:py-15";

  if (disableCurtain) {
    return (
      <motion.section
        {...COLLECTION_DROPDOWN_EXIT_MOTION}
        className={sectionClassName}
      >
        {innerContent}
      </motion.section>
    );
  }

  return (
    <motion.section
      {...COLLECTION_CURTAIN_MOTION}
      className={`${sectionClassName} will-change-[clip-path,opacity]`}
    >
      {innerContent}
    </motion.section>
  );
}
