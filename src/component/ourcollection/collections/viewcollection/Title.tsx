"use client";

import { motion } from "motion/react";
import { getMaskedLineMotion } from "@/animation/collection";
import { VIEW_COLLECTION_CONTENT } from "@/data/collections";
import type { ViewCollectionTitleProps } from "@/types/common";

export function Title({ titleName, isAllSelected }: ViewCollectionTitleProps) {
  const titleKey = isAllSelected ? "all" : titleName;

  return (
    <div className="w-full text-center text-4xl font-medium text-hero-title text-burgundy-dark md:text-[3.25rem] lg:text-[4.625rem]">
      <div className="overflow-hidden pb-1">
        <motion.div
          key={`line1-${titleKey}`}
          {...getMaskedLineMotion(0.08)}
        >
          {isAllSelected
            ? VIEW_COLLECTION_CONTENT.allTitle
            : `The ${titleName}`}
        </motion.div>
      </div>
      <div className="overflow-hidden pb-1">
        <motion.div
          key={`line2-${titleKey}`}
          {...getMaskedLineMotion(0.2)}
        >
          {VIEW_COLLECTION_CONTENT.collectionLabel}
        </motion.div>
      </div>
    </div>
  );
}
