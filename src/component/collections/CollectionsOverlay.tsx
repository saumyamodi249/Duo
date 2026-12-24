"use client";

import { Footer } from "@/component/common/Footer";
import { useCollectionsOverlay } from "@/hooks/useCollectionsOverlay";
import type { CollectionsOverlayProps } from "@/types/common";
import { CollectionHeroSection } from "./CollectionHeroSection";

export function CollectionsOverlay({
  isOpen,
  onClose,
}: CollectionsOverlayProps) {
  const { activeIndex, activeItem, handlePrev, handleNext, handleSelect } =
    useCollectionsOverlay(isOpen, onClose);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-label="Explore our collections"
      className="fixed inset-0 z-30 flex flex-col overflow-x-hidden overflow-y-auto bg-cream-light [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      <div className="flex min-h-screen shrink-0 flex-col px-5 pt-24 pb-12 md:px-8 md:pt-32 lg:pt-[96px] lg:pb-0">
        <CollectionHeroSection
          activeIndex={activeIndex}
          activeItem={activeItem}
          onPrev={handlePrev}
          onNext={handleNext}
          onSelect={handleSelect}
          onClose={onClose}
        />
      </div>

      <div className="px-2.5 pb-2.5">
        <Footer />
      </div>
    </div>
  );
}
