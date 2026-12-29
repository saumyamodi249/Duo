"use client";

import { motion } from "motion/react";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function ExploreOurCollections() {
  return (
    <div className="self-center text-center text-[1.75rem] font-medium text-collection-display text-burgundy-dark min-[22.5rem]:text-4xl md:self-start md:text-left md:text-[2rem] lg:text-[2.875rem] xl:text-[4rem] 2xl:text-[4.625rem]">
      <div className="overflow-hidden pb-1">
        <motion.div
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.08, ease: EDITORIAL_EASE }}
          className="whitespace-nowrap"
        >
          Explore our
        </motion.div>
      </div>
      <div className="overflow-hidden pb-1">
        <motion.div
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.2, ease: EDITORIAL_EASE }}
          className="whitespace-nowrap"
        >
          collections
        </motion.div>
      </div>
    </div>
  );
}
