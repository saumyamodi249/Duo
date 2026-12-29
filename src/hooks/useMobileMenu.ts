"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import { OUR_COLLECTION_FILTERS } from "@/data/ourcollection";
import type { CollectionMenuLinkItem } from "@/types/common";
import { encodeCollectionSlug, toCollectionSlug } from "@/utils/slug";

export function useMobileMenu(onClose: () => void) {
  const pathname = usePathname();
  const [isCollectionsViewOpen, setIsCollectionsViewOpen] = useState(false);

  const isCollectionsPage = pathname.startsWith("/our-collection");

  const isNavActive = (href?: string, hasDropdown?: boolean) => {
    if (hasDropdown) return isCollectionsPage;
    if (!href) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const decodedPath = decodeURIComponent(pathname);
  const matchedFilter = OUR_COLLECTION_FILTERS.find((label) => {
    const slug = toCollectionSlug(label);
    return (
      decodedPath === `/our-collection/${slug}` ||
      decodedPath.startsWith(`/our-collection/${slug}/`)
    );
  });

  const activeCollectionSlug = matchedFilter
    ? toCollectionSlug(matchedFilter)
    : toCollectionSlug(OUR_COLLECTION_FILTERS[0]);

  const collectionItems: CollectionMenuLinkItem[] = OUR_COLLECTION_FILTERS.map(
    (label) => {
      const slug = toCollectionSlug(label);
      return {
        label,
        href: `/our-collection/${encodeCollectionSlug(label)}`,
        isActive: activeCollectionSlug === slug,
      };
    }
  );

  const openCollectionsView = () => setIsCollectionsViewOpen(true);
  const closeCollectionsView = () => setIsCollectionsViewOpen(false);

  return {
    isCollectionsViewOpen,
    collectionItems,
    isNavActive,
    openCollectionsView,
    closeCollectionsView,
    handleClose: onClose,
  };
}
