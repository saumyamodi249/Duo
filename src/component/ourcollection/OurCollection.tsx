"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { LuChevronRight } from "react-icons/lu";
import { CollectionImage } from "@/component/ourcollection/Image";
import { useOurCollection } from "@/hooks/useOurCollection";
import type {
  CollectionMenuLinkItem,
  OurCollectionProps,
} from "@/types/common";

const CURTAIN_EASE = [0.37, 0, 0.2, 1] as const;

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
  ) => (
    <motion.div
      key={item.label}
      initial={{ opacity: 0, x: 24, y: -14 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration: 0.9,
        delay: baseDelay + index * 0.05,
        ease: CURTAIN_EASE,
      }}
      className="will-change-[transform,opacity] lg:flex lg:flex-1"
    >
      <Link
        href={item.href}
        onMouseEnter={() => handleFilterHover(item.label)}
        onClick={onClose}
        className={`group flex w-full items-center justify-between border-b border-divider-faq/60 py-2.5 text-2xl font-medium leading-[1.4] tracking-[-0.01em] transition-colors lg:py-[1.5dvh] ${
          item.isActive
            ? "text-burgundy"
            : "text-contact-text hover:text-burgundy"
        }`}
      >
        <div className="transition-transform duration-300 ease-out group-hover:-translate-x-1">
          {item.label}
        </div>
        <LuChevronRight
          size={13.33}
          strokeWidth={2.5}
          className={`shrink-0 leading-none tracking-[-0.02em] transition-all duration-300 ease-out group-hover:translate-x-1 ${
            item.isActive
              ? "text-burgundy"
              : "text-contact-text group-hover:text-burgundy"
          }`}
        />
      </Link>
    </motion.div>
  );

  const innerContent = (
    <div className="flex h-full w-full flex-col items-stretch gap-8 lg:flex-row lg:items-stretch lg:gap-12.5">
      <div className="flex w-full min-w-0 flex-col lg:h-full lg:w-[calc(60%-1.5625rem)]">
        <motion.div
          initial={{ opacity: 0, x: 20, y: -12 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: CURTAIN_EASE }}
          className="mb-6 text-[0.8125rem] font-normal leading-[1.4] tracking-[0.02em] text-contact-text will-change-[transform,opacity] lg:mb-[3dvh]"
        >
          Choose a collection
        </motion.div>

        <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2 lg:flex-1 lg:gap-x-10">
          <div className="flex flex-col lg:h-full">
            {leftItems.map((item, idx) => renderItem(item, idx, 0.36))}
          </div>
          <div className="flex flex-col lg:h-full">
            {rightItems.map((item, idx) => renderItem(item, idx, 0.22))}
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: 28, y: -18, scale: 0.96 }}
        animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
        transition={{ duration: 1.05, delay: 0.18, ease: CURTAIN_EASE }}
        className="w-full min-w-0 will-change-[transform,opacity] lg:w-[calc(40%-1.5625rem)]"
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
        exit={{
          opacity: 0,
          x: 16,
          y: -10,
          transition: { duration: 0.45, ease: "easeInOut" },
        }}
        className={sectionClassName}
      >
        {innerContent}
      </motion.section>
    );
  }

  return (
    <motion.section
      initial={{ clipPath: "inset(0% 0% 100% 100%)", opacity: 0.92 }}
      animate={{
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        transition: {
          clipPath: { duration: 1.25, ease: CURTAIN_EASE },
          opacity: { duration: 0.45, ease: "easeOut" },
        },
      }}
      className={`${sectionClassName} will-change-[clip-path,opacity]`}
    >
      {innerContent}
    </motion.section>
  );
}
