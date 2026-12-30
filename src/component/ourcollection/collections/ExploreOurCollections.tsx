"use client";

import { motion } from "motion/react";
import { getMaskedLineMotion } from "@/animation/collection";
import { COLLECTION_EXPLORE_CONTENT } from "@/data/collections";

export function ExploreOurCollections() {
  return (
    <div className="self-center text-center text-[1.75rem] font-medium text-collection-display text-burgundy-dark min-[22.5rem]:text-4xl md:self-start md:text-left md:text-[2rem] lg:text-[2.875rem] xl:text-[4rem] 2xl:text-[4.625rem]">
      <div className="overflow-hidden pb-1">
        <motion.div
          {...getMaskedLineMotion(0.08)}
          className="whitespace-nowrap"
        >
          {COLLECTION_EXPLORE_CONTENT.titleLine1}
        </motion.div>
      </div>
      <div className="overflow-hidden pb-1">
        <motion.div
          {...getMaskedLineMotion(0.2)}
          className="whitespace-nowrap"
        >
          {COLLECTION_EXPLORE_CONTENT.titleLine2}
        </motion.div>
      </div>
    </div>
  );
}
