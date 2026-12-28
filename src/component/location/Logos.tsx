"use client";

import Image from "next/image";
import { useFindStore } from "@/hooks/useFindStore";

export function Logos() {
  const { partnerLogos } = useFindStore();
  const repeatedLogos = Array.from({ length: 4 }, () => partnerLogos).flat();

  return (
    <div className="-mx-2.5 hidden overflow-hidden select-none md:-mx-8 lg:-mx-12.5 lg:block">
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
    </div>
  );
}
