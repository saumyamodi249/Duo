"use client";

import NextImage from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { CollectionImageProps } from "@/types/common";

import { COLLECTION_IMAGE_SWAP } from "@/animation/collection";

export function CollectionImage({ src, alt }: CollectionImageProps) {
  return (
    <div className="relative flex h-64 w-full items-center justify-center overflow-hidden rounded-xl bg-card-bg p-6 sm:h-72 md:h-80 lg:h-full">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.45)_0%,rgba(255,255,255,0)_62%)]"
      />
      <AnimatePresence initial={false}>
        <motion.div
          key={src}
          {...COLLECTION_IMAGE_SWAP}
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
