"use client";

import { useState } from "react";
import {
  DEFAULT_COLLECTION_FILTER,
  DEFAULT_COLLECTION_IMAGE,
  FALLBACK_COLLECTION_IMAGES,
  OUR_COLLECTION_FILTERS,
  OUR_COLLECTION_RING_POOLS,
} from "@/data/ourcollection";

function pickRandomRing(pool: string[], currentImage: string): string {
  const candidates = pool.filter((img) => img !== currentImage);
  const source = candidates.length > 0 ? candidates : pool;
  return source[Math.floor(Math.random() * source.length)];
}

export function useOurCollection() {
  const [hoveredFilter, setHoveredFilter] = useState<string>(
    DEFAULT_COLLECTION_FILTER
  );
  const [previewImage, setPreviewImage] = useState<string>(
    DEFAULT_COLLECTION_IMAGE
  );

  const leftColumn = OUR_COLLECTION_FILTERS.slice(0, 6);
  const rightColumn = OUR_COLLECTION_FILTERS.slice(6);

  const handleFilterHover = (filterName: string) => {
    setHoveredFilter(filterName);
    const pool =
      OUR_COLLECTION_RING_POOLS[filterName] ?? FALLBACK_COLLECTION_IMAGES;
    setPreviewImage(pickRandomRing(pool, previewImage));
  };

  return {
    hoveredFilter,
    previewImage,
    leftColumn,
    rightColumn,
    handleFilterHover,
  };
}
