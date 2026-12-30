"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  CIRCLE_ACTIVE_DOT_MOTION,
  CIRCLE_DIAL_MOTION,
  CIRCLE_DOT_HOVER,
  CIRCLE_LABEL_MOTION,
  CIRCLE_RING_SWAP_MOTION,
  getCircleDotMotion,
} from "@/animation/collection";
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
    <div className="flex items-center justify-center py-4">
      <motion.div
        {...CIRCLE_DIAL_MOTION}
        className="relative flex h-[calc(100vw-3rem)] w-[calc(100vw-3rem)] max-h-95 max-w-95 items-center justify-center rounded-full border border-track-bg md:h-85 md:w-85 md:max-h-none md:max-w-none lg:h-95 lg:w-95 xl:h-110 xl:w-110"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeItem.id}
            {...CIRCLE_RING_SWAP_MOTION}
            className="flex h-[58%] w-[58%] items-center justify-center md:h-48.75 md:w-48.75 lg:h-60 lg:w-60 xl:h-72.5 xl:w-72.5"
          >
            <Image
              src={activeItem.image}
              alt={activeItem.name}
              width={290}
              height={290}
              className="h-full w-full object-contain"
            />
          </motion.div>
        </AnimatePresence>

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
                    <motion.div
                      key={`label-${item.id}`}
                      {...CIRCLE_LABEL_MOTION}
                      className={`absolute whitespace-nowrap text-xs font-medium text-burgundy ${LABEL_OFFSETS[idx]}`}
                    >
                      {item.name}
                    </motion.div>
                  </div>
                )}
                <motion.div {...getCircleDotMotion(idx)}>
                  {isActive ? (
                    <motion.div
                      key={`active-${item.id}`}
                      {...CIRCLE_ACTIVE_DOT_MOTION}
                      className="flex h-5 w-5 items-center justify-center rounded-full border border-burgundy bg-cream-light ring-6 ring-cream-light md:h-7 md:w-7 md:ring-10"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-burgundy md:h-2 md:w-2" />
                    </motion.div>
                  ) : (
                    <motion.div
                      {...CIRCLE_DOT_HOVER}
                      className="h-1.5 w-1.5 rounded-full bg-muted-text ring-4 ring-cream-light transition-colors group-hover:bg-burgundy md:h-2 md:w-2 md:ring-6"
                    />
                  )}
                </motion.div>
              </button>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
