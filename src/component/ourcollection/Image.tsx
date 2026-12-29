"use client";

import NextImage from "next/image";
import type { CollectionImageProps } from "@/types/common";

export function CollectionImage({ src, alt }: CollectionImageProps) {
  return (
    <div className="flex h-64 w-full items-center justify-center rounded-[12px] bg-card-bg p-6 sm:h-72 md:h-80 lg:h-full">
      <NextImage
        src={src}
        alt={alt}
        width={340}
        height={340}
        className="h-44 w-auto object-contain sm:h-52 md:h-56 lg:h-[38dvh]"
      />
    </div>
  );
}
