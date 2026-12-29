"use client";

import { motion } from "motion/react";
import type { ViewCollectionTitleProps } from "@/types/common";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function Title({ titleName, isAllSelected }: ViewCollectionTitleProps) {
  const titleKey = isAllSelected ? "all" : titleName;

  return (
    <div className="w-full text-center text-4xl font-medium text-hero-title text-burgundy-dark md:text-[3.25rem] lg:text-[4.625rem]">
      <div className="overflow-hidden pb-1">
        <motion.div
          key={`line1-${titleKey}`}
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.08, ease: EDITORIAL_EASE }}
        >
          {isAllSelected ? "All Ring" : `The ${titleName}`}
        </motion.div>
      </div>
      <div className="overflow-hidden pb-1">
        <motion.div
          key={`line2-${titleKey}`}
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: EDITORIAL_EASE }}
        >
          Collection
        </motion.div>
      </div>
    </div>
  );
}
