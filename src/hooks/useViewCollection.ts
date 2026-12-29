"use client";

import { useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { COLLECTION_FILTERS } from "@/data/collections";
import { BEST_SELLING_RINGS } from "@/utils/rings";
import { encodeCollectionSlug } from "@/utils/slug";

const MOBILE_PAGE_SIZE = 6;

function formatCollectionTitle(slug: string): string {
  const decoded = decodeURIComponent(slug).replace(/-/g, " ").trim();
  if (!decoded) return "Silver Heart";
  return decoded.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function useViewCollection(collectionSlug: string) {
  const router = useRouter();
  const params = useParams<{ collection?: string }>();
  const currentCollection =
    typeof params?.collection === "string"
      ? decodeURIComponent(params.collection)
      : "collection";
  const defaultTitle = formatCollectionTitle(collectionSlug);
  const matchedIdx = COLLECTION_FILTERS.findIndex(
    (f) => f !== "All" && defaultTitle.toLowerCase().includes(f.toLowerCase())
  );
  const initialIndex = matchedIdx >= 0 ? matchedIdx : 0;

  const [selectedIndex, setSelectedIndex] = useState<number>(initialIndex);
  const [currentPage, setCurrentPage] = useState<number>(1);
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
    router.replace(
      `/our-collection/${encodeURIComponent(currentCollection)}/${slug}`,
      {
        scroll: false,
      }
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
