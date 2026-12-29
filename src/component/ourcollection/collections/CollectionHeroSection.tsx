"use client";

import { useCollection } from "@/hooks/useCollection";
import type { CollectionHeroSectionProps } from "@/types/common";
import { CollectionCircle } from "./CollectionCircle";
import { CollectionList } from "./CollectionList";
import { ExploreOurCollections } from "./ExploreOurCollections";

export function CollectionHeroSection({
  initialSlug,
  initialImage,
  activeIndex: controlledIndex,
  activeItem: controlledItem,
  onPrev: controlledPrev,
  onNext: controlledNext,
  onSelect: controlledSelect,
  onClose,
}: CollectionHeroSectionProps = {}) {
  const internal = useCollection(initialSlug, initialImage);
  const activeIndex = controlledIndex ?? internal.activeIndex;
  const activeItem = controlledItem ?? internal.activeItem;
  const handlePrev = controlledPrev ?? internal.handlePrev;
  const handleNext = controlledNext ?? internal.handleNext;
  const handleSelect = controlledSelect ?? internal.handleSelect;

  return (
    <div className="relative flex min-h-[calc(100dvh-8rem)] flex-1 flex-col items-center justify-center gap-[30px] px-2.5 pt-[60px] pb-[40px] md:flex-row md:items-center md:justify-between md:gap-4 md:px-8 md:pt-8 md:pb-10 lg:gap-6 lg:pt-[13px] lg:pr-12.75 lg:pb-10 lg:pl-[49.5px]">
      <ExploreOurCollections />

      <CollectionCircle
        activeIndex={activeIndex}
        activeItem={activeItem}
        onSelect={handleSelect}
      />

      <CollectionList
        collectionSlug={internal.activeCollectionSlug ?? initialSlug}
        activeItem={activeItem}
        onPrev={handlePrev}
        onNext={handleNext}
        onClose={onClose}
      />
    </div>
  );
}
