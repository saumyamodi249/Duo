"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useFindStore } from "@/hooks/useFindStore";

import { LOCATION_LOGOS_MOTION } from "@/animation/storelocation";

export function Logos() {
  const { partnerLogos } = useFindStore();
  const repeatedLogos = Array.from({ length: 4 }, () => partnerLogos).flat();

  return (
    <motion.div
      {...LOCATION_LOGOS_MOTION}
      className="-mx-5 hidden overflow-hidden select-none md:-mx-10.5 lg:-mx-15 lg:block"
    >
      <div className="flex w-max animate-marquee-ltr items-center gap-17.25 py-5">
        {repeatedLogos.map((logo, idx) => (
          <Image
            key={`${logo.alt}-${idx}`}
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            className="h-6.75 w-auto shrink-0 object-contain"
          />
        ))}
      </div>
    </motion.div>
  );
}
