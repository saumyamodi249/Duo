"use client";

import { motion } from "motion/react";
import { LuShoppingBag } from "react-icons/lu";
import { Pagination } from "@/component/common/Pagination";
import { RingCard } from "@/component/common/RingCard";
import { COLLECTION_FILTERS } from "@/data/collections";
import { useHorizontalDragScroll } from "@/hooks/useHorizontalDragScroll";
import type { AllRingsCardProps } from "@/types/common";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function AllRingsCard({
  rings,
  mobileRings,
  selectedIndex,
  onSelectFilter,
  currentPage,
  totalPages,
  onPageChange,
  onPrevPage,
  onNextPage,
}: AllRingsCardProps) {
  const {
    scrollRef,
    handleMouseDown,
    handleMouseMove,
    handleMouseUpOrLeave,
    hasDragged,
  } = useHorizontalDragScroll();

  return (
    <>
      {/* Filter Bar */}
      <div className="px-2.5 pt-12 md:px-8 md:pt-20 lg:px-12.5 lg:pt-30">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.24, ease: EDITORIAL_EASE }}
          className="flex items-center justify-between gap-4"
        >
          <div className="text-xl font-medium text-subheading text-burgundy-dark md:text-2xl">
            Choose a collections
          </div>
          <div className="text-xs font-normal text-muted-text">
            Products: {rings.length}
          </div>
        </motion.div>

        <motion.div
          ref={scrollRef}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.32, ease: EDITORIAL_EASE }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className="mt-5 flex flex-nowrap gap-2.5 overflow-x-auto select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mt-7.5"
        >
          {COLLECTION_FILTERS.map((filter, idx) => {
            const isActive = selectedIndex === idx;
            return (
              <motion.button
                key={`${filter}-${idx}`}
                type="button"
                whileTap={{
                  scale: 0.96,
                  transition: { duration: 0.14, ease: EDITORIAL_EASE },
                }}
                onClick={() => {
                  if (hasDragged()) return;
                  onSelectFilter(idx);
                }}
                aria-pressed={isActive}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-md border-[0.5px] px-7.5 py-5.5 text-base font-normal leading-normal tracking-[0.02em] transition-colors lg:px-[1.09375rem] lg:py-3.5 lg:text-xs lg:font-medium lg:leading-none lg:tracking-normal ${
                  isActive
                    ? "border-transparent bg-burgundy text-hero-text"
                    : "border-muted-text bg-transparent text-burgundy-dark hover:border-burgundy"
                }`}
              >
                {filter}
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      {/* Mobile: 2-col, Tablet: 3-col (2 rows x 3 cols = 6 rings per page) */}
      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 px-2.5 md:grid-cols-3 md:px-8 lg:hidden">
        {mobileRings.map((ring, idx) => (
          <motion.div
            key={`mobile-${selectedIndex}-${currentPage}-${ring.id}`}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            whileTap={{
              scale: 0.985,
              transition: { duration: 0.15, ease: EDITORIAL_EASE },
            }}
            transition={{
              duration: 0.65,
              delay: Math.min(idx, 5) * 0.05,
              ease: EDITORIAL_EASE,
            }}
          >
            <RingCard
              name={ring.name}
              price={ring.price}
              image={ring.image}
              buttonLabel="Add to basket"
              buttonIcon={<LuShoppingBag size={14} className="shrink-0" />}
            />
          </motion.div>
        ))}
      </div>

      {/* Laptop: Full 4-col grid */}
      <div className="mt-7.5 hidden gap-x-5 gap-y-10 lg:grid lg:grid-cols-4 lg:px-12.5">
        {rings.map((ring, idx) => (
          <motion.div
            key={`desktop-${selectedIndex}-${currentPage}-${ring.id}`}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            whileHover={{
              y: -5,
              transition: { duration: 0.28, ease: EDITORIAL_EASE },
            }}
            transition={{
              duration: 0.65,
              delay: Math.min(idx, 11) * 0.045,
              ease: EDITORIAL_EASE,
            }}
          >
            <RingCard
              name={ring.name}
              price={ring.price}
              image={ring.image}
              buttonLabel="Add to basket"
              buttonIcon={<LuShoppingBag size={14} className="shrink-0" />}
            />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, delay: 0.1, ease: EDITORIAL_EASE }}
      >
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
          onPrevPage={onPrevPage}
          onNextPage={onNextPage}
        />
      </motion.div>
    </>
  );
}
