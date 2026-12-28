"use client";

import { useEffect, useRef } from "react";
import { LuArrowLeft, LuArrowRight, LuShoppingBag } from "react-icons/lu";
import { RingCard } from "@/component/common/RingCard";
import { COLLECTION_FILTERS } from "@/data/collections";
import { pagination4 } from "@/services/pagination";
import {
  attachHorizontalWheelScroll,
  beginHorizontalDrag,
  createInitialDragState,
  endHorizontalDrag,
  moveHorizontalDrag,
} from "@/services/scroll";
import type { AllRingsCardProps } from "@/types/common";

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
  const paginationItems = pagination4(currentPage, totalPages);
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragState = useRef(createInitialDragState());

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    return attachHorizontalWheelScroll(el);
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    beginHorizontalDrag(scrollRef.current, e.pageX, dragState.current);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    moveHorizontalDrag(scrollRef.current, e.pageX, dragState.current);
  };

  const handleMouseUpOrLeave = () => {
    endHorizontalDrag(dragState.current);
  };

  return (
    <>
      {/* Filter Bar */}
      <div className="px-2.5 pt-12 md:px-8 md:pt-20 lg:px-[50px] lg:pt-30">
        <div className="flex items-center justify-between gap-4">
          <div className="text-[20px] font-medium leading-[1.4] tracking-[-0.01em] text-burgundy-dark md:text-[24px]">
            Choose a collections
          </div>
          <div className="text-[12px] font-normal text-muted-text">
            Products: {rings.length}
          </div>
        </div>

        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          className="mt-5 flex flex-nowrap gap-2.5 overflow-x-auto select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mt-[30px]"
        >
          {COLLECTION_FILTERS.map((filter, idx) => {
            const isActive = selectedIndex === idx;
            return (
              <button
                key={`${filter}-${idx}`}
                type="button"
                onClick={() => {
                  if (dragState.current.moved) return;
                  onSelectFilter(idx);
                }}
                aria-pressed={isActive}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-[6px] border-[0.5px] px-[30px] py-[22px] text-[16px] font-normal leading-[1.5] tracking-[0.02em] transition-colors lg:py-[14px] lg:px-[17.5px] lg:text-[12px] lg:font-medium lg:leading-none lg:tracking-normal ${
                  isActive
                    ? "border-transparent bg-burgundy text-hero-text"
                    : "border-muted-text bg-transparent text-burgundy-dark hover:border-burgundy"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile: 2-col, Tablet: 3-col (2 rows x 3 cols = 6 rings per page) */}
      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 px-2.5 md:grid-cols-3 md:px-8 lg:hidden">
        {mobileRings.map((ring) => (
          <RingCard
            key={ring.id}
            name={ring.name}
            price={ring.price}
            image={ring.image}
            buttonLabel="Add to basket"
            buttonIcon={<LuShoppingBag size={14} className="shrink-0" />}
          />
        ))}
      </div>

      {/* Laptop: Full 4-col grid */}
      <div className="mt-[30px] hidden gap-x-5 gap-y-10 lg:grid lg:grid-cols-4 lg:px-[50px]">
        {rings.map((ring) => (
          <RingCard
            key={ring.id}
            name={ring.name}
            price={ring.price}
            image={ring.image}
            buttonLabel="Add to basket"
            buttonIcon={<LuShoppingBag size={14} className="shrink-0" />}
          />
        ))}
      </div>

      {/* Mobile & Tablet Pagination */}
      {totalPages > 1 && (
        <div className="mt-20 px-2.5 md:px-8 lg:hidden">
          <div className="border-t border-divider-faq pt-10">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                aria-label="Previous page"
                disabled={currentPage === 1}
                onClick={onPrevPage}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border transition-colors ${
                  currentPage === 1
                    ? "border-track-bg text-muted-text"
                    : "cursor-pointer border-burgundy-dark text-burgundy-dark"
                }`}
              >
                <LuArrowLeft size={14} />
              </button>

              <div className="flex items-center gap-3 text-[15px] font-medium text-burgundy-dark">
                {paginationItems.map((item, idx) => {
                  if (item === "...") {
                    return (
                      <div key={`ellipsis-${idx}`} className="px-1">
                        ...
                      </div>
                    );
                  }
                  const isActive = item === currentPage;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onPageChange(item)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-[6px] transition-colors ${
                        isActive
                          ? "bg-burgundy text-hero-text"
                          : "text-burgundy-dark hover:bg-card-bg"
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                aria-label="Next page"
                disabled={currentPage === totalPages}
                onClick={onNextPage}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border transition-colors ${
                  currentPage === totalPages
                    ? "border-track-bg text-muted-text"
                    : "cursor-pointer border-burgundy-dark text-burgundy-dark"
                }`}
              >
                <LuArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
