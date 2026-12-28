"use client";

import { useCollection } from "@/hooks/useCollection";
import type { CollectionHeroSectionProps } from "@/types/common";
import { CollectionCircle } from "./CollectionCircle";
import { CollectionList } from "./CollectionList";
import { ExploreOurCollections } from "./ExploreOurCollections";

export function CollectionHeroSection({
  activeIndex: controlledIndex,
  activeItem: controlledItem,
  onPrev: controlledPrev,
  onNext: controlledNext,
  onSelect: controlledSelect,
  onClose,
}: CollectionHeroSectionProps = {}) {
  const internal = useCollection();
  const activeIndex = controlledIndex ?? internal.activeIndex;
  const activeItem = controlledItem ?? internal.activeItem;
  const handlePrev = controlledPrev ?? internal.handlePrev;
  const handleNext = controlledNext ?? internal.handleNext;
  const handleSelect = controlledSelect ?? internal.handleSelect;

  return (
    <div className="relative flex min-h-[calc(100vh-8rem)] flex-1 flex-col items-center justify-between gap-5 pt-6 pb-10 min-[360px]:gap-7.5 min-[360px]:pt-8 min-[360px]:pb-12 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center md:gap-4 md:px-8 md:pt-10 md:pb-20 lg:gap-6 lg:pt-12.5 lg:pr-12.75 lg:pb-27.75 lg:pl-[49.5px]">
      <ExploreOurCollections />

      <CollectionCircle
        activeIndex={activeIndex}
        activeItem={activeItem}
        onSelect={handleSelect}
      />

      <CollectionList
        activeItem={activeItem}
        onPrev={handlePrev}
        onNext={handleNext}
        onClose={onClose}
      />
    </div>
  );
}
