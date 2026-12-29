"use client";

import { motion } from "motion/react";
import { StoreSearchForm } from "@/component/location/StoreSearchForm";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function SearchBar() {
  return (
    <div className="hidden lg:block">
      <motion.h2
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
        className="text-[2rem] font-medium text-section-title text-burgundy-dark md:text-[2.5rem] lg:text-5xl"
      >
        Find a store
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, delay: 0.12, ease: EDITORIAL_EASE }}
      >
        <StoreSearchForm
          className="mt-5 px-7.5 py-5 transition-shadow duration-300 focus-within:shadow-md"
          inputClassName="text-[0.9375rem]"
        />
      </motion.div>
    </div>
  );
}
