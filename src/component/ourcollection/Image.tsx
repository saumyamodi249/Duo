"use client";

import NextImage from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { CollectionImageProps } from "@/types/common";

const CURTAIN_EASE = [0.37, 0, 0.2, 1] as const;

export function CollectionImage({ src, alt }: CollectionImageProps) {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-xl bg-card-bg p-6 sm:h-72 md:h-80 lg:h-full">
      <AnimatePresence initial={false}>
        <motion.div
          key={src}
          initial={{ opacity: 0, x: 16, y: -8, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          exit={{ opacity: 0, x: -12, y: 6, scale: 0.98 }}
          transition={{ duration: 0.48, ease: CURTAIN_EASE }}
          className="absolute inset-0 flex items-center justify-center p-6 will-change-[transform,opacity]"
        >
          <NextImage
            src={src}
            alt={alt}
            width={340}
            height={340}
            className="h-44 w-auto object-contain sm:h-52 md:h-56 lg:h-[38dvh]"
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
