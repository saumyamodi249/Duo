"use client";

import { useViewCollection } from "@/hooks/useViewCollection";
import type { ViewCollectionPageProps } from "@/types/common";
import { AllRingsCard } from "./AllRingsCard";
import { ClientsSaySection } from "./ClientsSaySection";
import { SalesShopSection } from "./SalesShopSection";
import { Title } from "./Title";

export function ViewCollectionPage({
  collectionSlug,
}: ViewCollectionPageProps) {
  const { titleName, selectedIndex, selectedFilter, setSelectedIndex, rings } =
    useViewCollection(collectionSlug);

  return (
    <section className="w-full pt-16 md:pt-20 lg:pt-30">
      <Title titleName={titleName} isAllSelected={selectedFilter === "All"} />
      <AllRingsCard
        rings={rings}
        selectedIndex={selectedIndex}
        onSelectFilter={setSelectedIndex}
      />
      <ClientsSaySection />
      <SalesShopSection />
    </section>
  );
}
