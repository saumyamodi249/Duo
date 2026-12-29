"use client";

import { useState } from "react";
import { COLLECTION_ITEMS } from "@/data/collections";

function resolveInitialIndex(initialSlug?: string): number {
  if (
    !initialSlug ||
    initialSlug === "collections" ||
    initialSlug === "collection"
  ) {
    return 0;
  }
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

function toSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export function useCollection(initialSlug?: string, initialImage?: string) {
  const [activeIndex, setActiveIndex] = useState(() =>
    resolveInitialIndex(initialSlug)
  );
  const [hasInteracted, setHasInteracted] = useState(false);
  const total = COLLECTION_ITEMS.length;

  const updateIndex = (nextIndex: number) => {
    setHasInteracted(true);
    setActiveIndex(nextIndex);
    if (initialSlug && typeof window !== "undefined") {
      const nextSlug = encodeURIComponent(toSlug(COLLECTION_ITEMS[nextIndex].name));
      window.history.replaceState(null, "", `/our-collection/${nextSlug}`);
    }
  };

  const handlePrev = () => {
    updateIndex((activeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    updateIndex((activeIndex + 1) % total);
  };

  const handleSelect = (index: number) => {
    updateIndex(index);
  };

  const baseItem = COLLECTION_ITEMS[activeIndex];
  const activeItem =
    !hasInteracted && initialImage
      ? { ...baseItem, image: initialImage }
      : baseItem;
  const activeCollectionSlug = hasInteracted
    ? toSlug(baseItem.name)
    : initialSlug;

  return {
    activeIndex,
    activeItem,
    activeCollectionSlug,
    handlePrev,
    handleNext,
    handleSelect,
  };
}
