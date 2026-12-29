"use client";

import { useState } from "react";
import {
  DEFAULT_COLLECTION_FILTER,
  DEFAULT_COLLECTION_IMAGE,
  FALLBACK_COLLECTION_IMAGES,
  OUR_COLLECTION_FILTERS,
  OUR_COLLECTION_RING_POOLS,
} from "@/data/ourcollection";
import type { CollectionMenuLinkItem } from "@/types/common";
import { encodeCollectionSlug } from "@/utils/slug";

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

  const handleFilterHover = (filterName: string) => {
    setHoveredFilter(filterName);
    const pool =
      OUR_COLLECTION_RING_POOLS[filterName] ?? FALLBACK_COLLECTION_IMAGES;
    setPreviewImage(pickRandomRing(pool, previewImage));
  };

  const toItem = (label: string): CollectionMenuLinkItem => {
    const isActive = hoveredFilter === label;
    const slug = encodeCollectionSlug(label);
    return {
      label,
      isActive,
      href: isActive
        ? `/our-collection/${slug}?img=${encodeURIComponent(previewImage)}`
        : `/our-collection/${slug}`,
    };
  };

  const leftItems = OUR_COLLECTION_FILTERS.slice(0, 6).map(toItem);
  const rightItems = OUR_COLLECTION_FILTERS.slice(6).map(toItem);

  return {
    hoveredFilter,
    previewImage,
    leftItems,
    rightItems,
    handleFilterHover,
  };
}
