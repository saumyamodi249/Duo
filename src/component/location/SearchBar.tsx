"use client";

import { motion } from "motion/react";
import {
  LOCATION_SEARCH_FORM_MOTION,
  LOCATION_SEARCH_HEADING_MOTION,
} from "@/animation/storelocation";
import { StoreSearchForm } from "@/component/location/StoreSearchForm";
import { LOCATION_SEARCH_CONTENT } from "@/data/location";

export function SearchBar() {
  return (
    <div className="hidden lg:block">
      <motion.h2
        {...LOCATION_SEARCH_HEADING_MOTION}
        className="text-[2rem] font-medium text-section-title text-burgundy-dark md:text-[2.5rem] lg:text-5xl"
      >
        {LOCATION_SEARCH_CONTENT.heading}
      </motion.h2>

      <motion.div {...LOCATION_SEARCH_FORM_MOTION}>
        <StoreSearchForm
          className="mt-5 px-7.5 py-5 transition-shadow duration-300 focus-within:shadow-md"
          inputClassName="text-[0.9375rem]"
        />
      </motion.div>
    </div>
  );
}
