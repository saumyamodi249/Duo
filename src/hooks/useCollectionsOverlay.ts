"use client";

import { useEffect, useState } from "react";
import { COLLECTION_ITEMS } from "@/data/collections";

export function useCollectionsOverlay(isOpen: boolean, onClose: () => void) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = COLLECTION_ITEMS.length;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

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
