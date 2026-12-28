"use client";

import { createContext, createElement, useContext, useMemo, useState } from "react";
import { LOCATION_PARTNER_LOGOS, LOCATION_STORES } from "@/data/location";
import { findMatchingStore } from "@/services/map";
import type { PartnerLogo, StoreLocation } from "@/types/location";

const STORES_PER_PAGE = 12;
export const REGION_FILTERS = [
  "All",
  "Brussels",
  "Flanders",
  "Wallonia",
  "Antwerp",
  "Gent",
] as const;

const REGION_CITIES: Record<string, string[]> = {
  Brussels: ["Brussels", "Ixelles", "Uccle"],
  Flanders: ["Antwerp", "Gent", "Leuven", "Brugge", "Mechelen", "Hasselt", "Kortrijk"],
  Wallonia: ["Liège", "Namur", "Mons", "Waterloo"],
};

interface LocationContextValue {
  query: string;
  setQuery: (value: string) => void;
  selectedRegion: string;
  setSelectedRegion: (region: string) => void;
  activeStore: StoreLocation;
  setActiveStore: (store: StoreLocation) => void;
  handleSearch: (e: React.FormEvent) => void;
  stores: StoreLocation[];
  paginatedStores: StoreLocation[];
  currentPage: number;
  totalPages: number;
  setCurrentPage: (page: number) => void;
  handlePrevPage: () => void;
  handleNextPage: () => void;
  partnerLogos: PartnerLogo[];
}

const LocationContext = createContext<LocationContextValue | null>(null);

export function LocationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [selectedRegion, setSelectedRegionState] = useState("All");
  const [activeStore, setActiveStore] = useState<StoreLocation>(
    LOCATION_STORES[0]
  );
  const [currentPage, setCurrentPage] = useState(1);

  const filteredStores = useMemo(() => {
    if (selectedRegion === "All") return LOCATION_STORES;
    const cities = REGION_CITIES[selectedRegion] ?? [selectedRegion];
    return LOCATION_STORES.filter((s) => cities.includes(s.city));
  }, [selectedRegion]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStores.length / STORES_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * STORES_PER_PAGE;
  const paginatedStores = filteredStores.slice(
    startIndex,
    startIndex + STORES_PER_PAGE
  );

  const setSelectedRegion = (region: string) => {
    setSelectedRegionState(region);
    setCurrentPage(1);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const match = findMatchingStore(query);
    if (match) {
      setActiveStore(match);
    }
  };

  const handlePrevPage = () => setCurrentPage((p) => Math.max(1, p - 1));
  const handleNextPage = () =>
    setCurrentPage((p) => Math.min(totalPages, p + 1));

  return createElement(
    LocationContext.Provider,
    {
      value: {
        query,
        setQuery,
        selectedRegion,
        setSelectedRegion,
        activeStore,
        setActiveStore,
        handleSearch,
        stores: filteredStores,
        paginatedStores,
        currentPage: safePage,
        totalPages,
        setCurrentPage,
        handlePrevPage,
        handleNextPage,
        partnerLogos: LOCATION_PARTNER_LOGOS,
      },
    },
    createElement(
      "section",
      {
        className:
          "w-full px-2.5 py-20 md:px-8 md:py-16 lg:px-[50px] lg:py-[80px]",
      },
      createElement("div", { className: "flex flex-col gap-[30px]" }, children)
    )
  );
}

export function useFindStore() {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error("useFindStore must be used inside LocationProvider");
  }
  return context;
}
