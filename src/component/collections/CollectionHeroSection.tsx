"use client";

import { Footer } from "@/component/common/Footer";
import { useCollectionsOverlay } from "@/hooks/useCollectionsOverlay";
import type { CollectionHeroSectionProps } from "@/types/common";
import { CollectionCircle } from "./CollectionCircle";
import { CollectionList } from "./CollectionList";
import { ExploreOurCollections } from "./ExploreOurCollections";

export function CollectionHeroSection({
  isOverlay = false,
  isOpen = false,
  onClose,
}: CollectionHeroSectionProps) {
  const { activeIndex, activeItem, handlePrev, handleNext, handleSelect } =
    useCollectionsOverlay(isOverlay && isOpen, onClose ?? (() => {}));

  if (isOverlay && !isOpen) return null;

  const content = (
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

  if (!isOverlay) return content;

  return (
    <div
      role="dialog"
      aria-label="Explore our collections"
      className="fixed inset-0 z-30 flex flex-col overflow-x-hidden overflow-y-auto bg-cream-light [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <div className="flex min-h-screen shrink-0 flex-col px-5 pt-24 pb-12 md:px-8 md:pt-32 lg:pt-[96px] lg:pb-0">
        {content}
      </div>

      <div className="px-2.5 pb-2.5">
        <Footer />
      </div>
    </div>
  );
}
