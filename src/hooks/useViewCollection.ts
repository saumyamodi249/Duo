"use client";

import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { COLLECTION_FILTERS } from "@/data/collections";
import { OUR_COLLECTION_RING_POOLS } from "@/data/ourcollection";
import { BEST_SELLING_RINGS } from "@/utils/rings";
import { encodeCollectionSlug } from "@/utils/slug";

const MOBILE_PAGE_SIZE = 6;
const RING_BY_IMAGE = new Map(
  BEST_SELLING_RINGS.map((ring) => [ring.image, ring])
);

function normalizeFilterKey(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/-/g, " ")
    .trim()
    .toLowerCase();
}

function formatCollectionTitle(slug: string): string {
  const decoded = decodeURIComponent(slug).replace(/-/g, " ").trim();
  if (!decoded) return "Silver Heart";
  return decoded.replace(/\b\w/g, (c) => c.toUpperCase());
}

function getFilterIndexFromSlug(slug: string): number {
  const normalizedSlug = normalizeFilterKey(decodeURIComponent(slug));
  if (!normalizedSlug || normalizedSlug === "all") return 0;
  const exactIdx = COLLECTION_FILTERS.findIndex(
    (f) => f !== "All" && normalizeFilterKey(f) === normalizedSlug
  );
  if (exactIdx >= 0) return exactIdx;
  const partialIdx = COLLECTION_FILTERS.findIndex(
    (f) => f !== "All" && normalizedSlug.includes(normalizeFilterKey(f))
  );
  return partialIdx >= 0 ? partialIdx : 0;
}

export function useViewCollection(collectionSlug: string) {
  const params = useParams<{ collection?: string }>();
  const currentCollection =
    typeof params?.collection === "string"
      ? decodeURIComponent(params.collection)
      : "collection";
  const defaultTitle = formatCollectionTitle(collectionSlug);
  const initialIndex = getFilterIndexFromSlug(collectionSlug);

  const [prevSlug, setPrevSlug] = useState(collectionSlug);
  const [selectedIndex, setSelectedIndex] = useState<number>(initialIndex);
  const [currentPage, setCurrentPage] = useState<number>(1);

  if (collectionSlug !== prevSlug) {
    setPrevSlug(collectionSlug);
    setSelectedIndex(initialIndex);
    setCurrentPage(1);
  }

  const selectedFilter = COLLECTION_FILTERS[selectedIndex] ?? "All";

  const rings = useMemo(() => {
    if (selectedFilter === "All") {
      return BEST_SELLING_RINGS;
    }
    const pool = OUR_COLLECTION_RING_POOLS[selectedFilter];
    if (!pool || pool.length === 0) {
      return [];
    }
    return pool
      .map((img) => RING_BY_IMAGE.get(img))
      .filter((ring): ring is (typeof BEST_SELLING_RINGS)[number] =>
        Boolean(ring)
      );
  }, [selectedFilter]);

  const totalPages = Math.max(1, Math.ceil(rings.length / MOBILE_PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const mobileRings = useMemo(() => {
    const start = (safePage - 1) * MOBILE_PAGE_SIZE;
    return rings.slice(start, start + MOBILE_PAGE_SIZE);
  }, [rings, safePage]);

  const handleSelectFilter = (index: number) => {
    setSelectedIndex(index);
    setCurrentPage(1);
    const filterName = COLLECTION_FILTERS[index] ?? "All";
    const slug = encodeCollectionSlug(filterName);
    window.history.replaceState(
      null,
      "",
      `/our-collection/${encodeURIComponent(currentCollection)}/${slug}`
    );
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => Math.max(1, prev - 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(totalPages, prev + 1));
  };

  const titleName =
    selectedFilter === "All"
      ? defaultTitle
      : selectedFilter.replace(/\b\w/g, (c) => c.toUpperCase());

  return {
    titleName,
    selectedIndex,
    selectedFilter,
    setSelectedIndex: handleSelectFilter,
    rings,
    mobileRings,
    currentPage: safePage,
    totalPages,
    setCurrentPage,
    handlePrevPage,
    handleNextPage,
  };
}
