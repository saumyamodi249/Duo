"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { LuSearch, LuX } from "react-icons/lu";
import { BACKDROP_MOTION, DROPDOWN_MOTION } from "@/animation/header";
import { SEARCH_BAR_CONTENT } from "@/data/search";
import { useSearchBar } from "@/hooks/useSearchBar";
import type { SearchBarProps } from "@/types/common";

export function SearchBar({ isOpen, onClose }: SearchBarProps) {
  const {
    query,
    inputRef,
    filteredRings,
    handleQueryChange,
    clearQuery,
    handleClose,
  } = useSearchBar({ isOpen, onClose });

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="search-backdrop"
            {...BACKDROP_MOTION}
            aria-hidden="true"
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/25 will-change-[opacity]"
          />

          <motion.div
            key="search-panel"
            role="dialog"
            aria-modal="true"
            aria-label={SEARCH_BAR_CONTENT.dialogLabel}
            {...DROPDOWN_MOTION}
            className="fixed top-0 right-0 left-0 z-50 flex max-h-[85vh] w-full flex-col overflow-hidden bg-white shadow-lg will-change-[clip-path,opacity]"
          >
            {/* Search Input Bar */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-b border-burgundy/10 px-5 pt-5 pb-4 md:px-8 md:pt-7 md:pb-6 lg:px-12.5 lg:pt-9 lg:pb-7.5">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => handleQueryChange(event.target.value)}
                placeholder={SEARCH_BAR_CONTENT.placeholder}
                aria-label={SEARCH_BAR_CONTENT.placeholder}
                className="w-full bg-transparent text-[1rem] font-normal leading-[1.4] tracking-[0.02em] text-burgundy-dark outline-none placeholder:text-history-year md:text-[1.125rem] lg:text-[1.25rem]"
              />

              {query ? (
                <button
                  type="button"
                  onClick={clearQuery}
                  aria-label={SEARCH_BAR_CONTENT.clearAriaLabel}
                  className="shrink-0 cursor-pointer text-history-year transition-colors hover:text-burgundy-dark"
                >
                  <LuX size={18} />
                </button>
              ) : (
                <LuSearch size={16} className="shrink-0 text-history-year" />
              )}
            </div>

            {/* Results Header & Scrollable Grid */}
            <div className="flex min-h-0 flex-1 flex-col px-5 pt-5 pb-6 md:px-8 md:pt-6 md:pb-8 lg:px-12.5 lg:pt-7.5 lg:pb-10">
              <div className="flex shrink-0 items-center justify-between pb-4 lg:pb-5.5">
                <span className="text-[0.8125rem] font-normal leading-[1.4] tracking-[0.02em] text-burgundy-dark md:text-[0.875rem] lg:text-[0.9375rem]">
                  {SEARCH_BAR_CONTENT.resultsLabel}
                </span>
                <span className="text-[0.8125rem] font-normal leading-[1.4] tracking-[0.02em] text-muted-text md:text-[0.875rem] lg:text-[0.9375rem]">
                  {SEARCH_BAR_CONTENT.resultPrefix} {filteredRings.length}
                </span>
              </div>

              <div className="max-h-[266px] min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] sm:max-h-[144px] lg:max-h-45 [&::-webkit-scrollbar]:hidden">
                {filteredRings.length > 0 ? (
                  <div className="grid grid-cols-1 gap-x-5 gap-y-3.5 sm:grid-cols-2 md:gap-x-6 md:gap-y-4 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-5">
                    {filteredRings.map((ring) => (
                      <Link
                        key={ring.id}
                        href={SEARCH_BAR_CONTENT.collectionHref}
                        onClick={handleClose}
                        className="group flex items-center gap-4 rounded-sm transition-opacity hover:opacity-80 md:gap-5 lg:gap-7.5"
                      >
                        <div className="relative h-14 w-16 shrink-0 overflow-hidden bg-card-bg md:h-16 md:w-20 lg:h-20 lg:w-24">
                          <Image
                            src={ring.image}
                            alt={ring.name}
                            fill
                            sizes="(max-width: 767px) 64px, (max-width: 1023px) 80px, 96px"
                            className="object-contain p-1.5 lg:p-2"
                          />
                        </div>

                        <div className="flex min-w-0 flex-col gap-1 md:gap-1.5 lg:gap-2.5">
                          <span className="truncate text-[0.9375rem] font-medium leading-[1.4] tracking-normal text-burgundy-dark md:text-[1.0625rem] lg:text-[1.25rem]">
                            {ring.name}
                          </span>
                          <span className="text-[0.75rem] font-normal leading-[1.4] tracking-[0.02em] text-muted-text md:text-[0.875rem] lg:text-[0.9375rem]">
                            {ring.price}
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="flex h-full items-center justify-center text-[0.8125rem] font-normal leading-[1.4] tracking-[0.02em] text-muted-text md:text-[0.875rem] lg:text-[0.9375rem]">
                    {SEARCH_BAR_CONTENT.emptyPrefix} &ldquo;{query}&rdquo;
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
