"use client";

import Image from "next/image";
import {
  COLLECTION_ITEMS,
  COUNTER_ROTATIONS,
  DOT_ROTATIONS,
  LABEL_OFFSETS,
} from "@/data/collections";
import type { CollectionCircleProps } from "@/types/common";

export function CollectionCircle({
  activeIndex,
  activeItem,
  onSelect,
}: CollectionCircleProps) {
  return (
    <div className="flex items-center justify-center py-4 md:py-0">
      <div className="relative flex h-[200px] w-[200px] items-center justify-center rounded-full border border-track-bg min-[360px]:h-[260px] min-[360px]:w-[260px] sm:h-[320px] sm:w-[320px] md:h-[340px] md:w-[340px] lg:h-[420px] lg:w-[420px] xl:h-[500px] xl:w-[500px]">
        <Image
          src={activeItem.image}
          alt={activeItem.name}
          width={290}
          height={290}
          className="h-[115px] w-[115px] object-contain min-[360px]:h-[150px] min-[360px]:w-[150px] sm:h-[185px] sm:w-[185px] md:h-[195px] md:w-[195px] lg:h-[240px] lg:w-[240px] xl:h-[290px] xl:w-[290px]"
        />

        {COLLECTION_ITEMS.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={item.id}
              className={`pointer-events-none absolute inset-0 ${DOT_ROTATIONS[idx]}`}
            >
              <button
                type="button"
                aria-label={item.name}
                aria-pressed={isActive}
                onClick={() => onSelect(idx)}
                className="group pointer-events-auto absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2 outline-none"
              >
                {isActive && (
                  <div
                    className={`pointer-events-none absolute top-1/2 left-1/2 hidden h-0 w-0 md:block ${COUNTER_ROTATIONS[idx]}`}
                  >
                    <div
                      className={`absolute whitespace-nowrap text-[12px] font-medium text-burgundy ${LABEL_OFFSETS[idx]}`}
                    >
                      {item.name}
                    </div>
                  </div>
                )}
                {isActive ? (
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border border-burgundy bg-cream-light ring-[10px] ring-cream-light">
                    <div className="h-2 w-2 rounded-full bg-burgundy" />
                  </div>
                ) : (
                  <div className="h-2 w-2 rounded-full bg-muted-text ring-[6px] ring-cream-light transition-colors group-hover:bg-burgundy" />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
