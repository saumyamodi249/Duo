"use client";

import { useMemo, useState } from "react";
import { COLLECTION_FILTERS } from "@/data/collections";
import { BEST_SELLING_RINGS } from "@/utils/rings";

function formatCollectionTitle(slug: string): string {
  const decoded = decodeURIComponent(slug).replace(/-/g, " ").trim();
  if (!decoded) return "Silver Heart";
  return decoded.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function useViewCollection(collectionSlug: string) {
  const defaultTitle = formatCollectionTitle(collectionSlug);
  const matchedIdx = COLLECTION_FILTERS.findIndex(
    (f) => f !== "All" && defaultTitle.toLowerCase().includes(f.toLowerCase())
  );
  const initialIndex = matchedIdx >= 0 ? matchedIdx : 0;

  const [selectedIndex, setSelectedIndex] = useState<number>(initialIndex);
  const selectedFilter = COLLECTION_FILTERS[selectedIndex] ?? "All";

  const rings = useMemo(() => {
    if (selectedFilter === "All" || selectedIndex === initialIndex) {
      return BEST_SELLING_RINGS;
    }
    const query = selectedFilter.toLowerCase().split(" ")[0];
    const filtered = BEST_SELLING_RINGS.filter((r) =>
      r.name.toLowerCase().includes(query)
    );
    return filtered.length > 0 ? filtered : BEST_SELLING_RINGS;
  }, [selectedFilter, selectedIndex, initialIndex]);

  const titleName =
    selectedFilter === "All"
      ? defaultTitle
      : selectedFilter.replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    titleName,
    selectedIndex,
    selectedFilter,
    setSelectedIndex,
    rings,
  };
}
