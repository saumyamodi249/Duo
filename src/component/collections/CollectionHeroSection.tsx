"use client";

import { useCollection } from "@/hooks/useCollection";
import type { CollectionHeroSectionProps } from "@/types/common";
import { CollectionCircle } from "./CollectionCircle";
import { CollectionList } from "./CollectionList";
import { ExploreOurCollections } from "./ExploreOurCollections";

export function CollectionHeroSection({ onClose }: CollectionHeroSectionProps) {
  const { activeIndex, activeItem, handlePrev, handleNext, handleSelect } =
    useCollection();

  return (
    <div className="relative flex min-h-[calc(100vh-8rem)] flex-1 flex-col items-center justify-between gap-5 pt-6 pb-10 min-[360px]:gap-[30px] min-[360px]:pt-8 min-[360px]:pb-12 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center md:gap-4 md:px-8 md:pt-[40px] md:pb-[80px] lg:gap-6 lg:pt-[50px] lg:pr-[51px] lg:pb-[111px] lg:pl-[49.5px]">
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
