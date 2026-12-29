"use client";

import { useState } from "react";
import { COLLECTION_ITEMS } from "@/data/collections";

function resolveInitialIndex(initialSlug?: string): number {
  if (!initialSlug || initialSlug === "collections") return 0;
  const decoded = decodeURIComponent(initialSlug)
    .replace(/-/g, " ")
    .trim()
    .toLowerCase();
  if (!decoded) return 0;

  const exactMatch = COLLECTION_ITEMS.findIndex(
    (item) => item.name.toLowerCase() === decoded
  );
  if (exactMatch >= 0) return exactMatch;

  const partialMatch = COLLECTION_ITEMS.findIndex((item) =>
    item.name.toLowerCase().includes(decoded)
  );
  return partialMatch >= 0 ? partialMatch : 0;
}

export function useCollection(initialSlug?: string, initialImage?: string) {
  const [activeIndex, setActiveIndex] = useState(() =>
    resolveInitialIndex(initialSlug)
  );
  const [hasInteracted, setHasInteracted] = useState(false);
  const total = COLLECTION_ITEMS.length;

  const handlePrev = () => {
    setHasInteracted(true);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setHasInteracted(true);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleSelect = (index: number) => {
    setHasInteracted(true);
    setActiveIndex(index);
  };

  const baseItem = COLLECTION_ITEMS[activeIndex];
  const activeItem =
    !hasInteracted && initialImage
      ? { ...baseItem, image: initialImage }
      : baseItem;

  return {
    activeIndex,
    activeItem,
    handlePrev,
    handleNext,
    handleSelect,
  };
}
