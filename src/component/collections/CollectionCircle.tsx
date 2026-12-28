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
      <div className="relative flex h-50 w-50 items-center justify-center rounded-full border border-track-bg min-[360px]:h-65 min-[360px]:w-65 sm:h-80 sm:w-80 md:h-85 md:w-85 lg:h-105 lg:w-105 xl:h-125 xl:w-125">
        <Image
          src={activeItem.image}
          alt={activeItem.name}
          width={290}
          height={290}
          className="h-28.75 w-28.75 object-contain min-[360px]:h-37.5 min-[360px]:w-37.5 sm:h-46.25 sm:w-46.25 md:h-48.75 md:w-48.75 lg:h-60 lg:w-60 xl:h-72.5 xl:w-72.5"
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
