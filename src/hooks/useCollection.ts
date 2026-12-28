"use client";

import { useState } from "react";
import { COLLECTION_ITEMS } from "@/data/collections";

export function useCollection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = COLLECTION_ITEMS.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelect = (index: number) => {
    setActiveIndex(index);
  };

  return {
    activeIndex,
    activeItem: COLLECTION_ITEMS[activeIndex],
    handlePrev,
    handleNext,
    handleSelect,
  };
}
