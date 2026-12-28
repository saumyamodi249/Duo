"use client";

import { createContext, createElement, useContext, useState } from "react";
import { LOCATION_PARTNER_LOGOS, LOCATION_STORES } from "@/data/location";
import { findMatchingStore } from "@/services/map";
import type { PartnerLogo, StoreLocation } from "@/types/location";

interface LocationContextValue {
  query: string;
  setQuery: (value: string) => void;
  activeStore: StoreLocation;
  setActiveStore: (store: StoreLocation) => void;
  handleSearch: (e: React.FormEvent) => void;
  stores: StoreLocation[];
  partnerLogos: PartnerLogo[];
}

const LocationContext = createContext<LocationContextValue | null>(null);

export function LocationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [activeStore, setActiveStore] = useState<StoreLocation>(
    LOCATION_STORES[0]
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const match = findMatchingStore(query);
    if (match) {
      setActiveStore(match);
    }
  };

  return createElement(
    LocationContext.Provider,
    {
      value: {
        query,
        setQuery,
        activeStore,
        setActiveStore,
        handleSearch,
        stores: LOCATION_STORES,
        partnerLogos: LOCATION_PARTNER_LOGOS,
      },
    },
    createElement(
      "section",
      {
        className:
          "w-full px-2.5 py-12 md:px-8 md:py-16 lg:px-[50px] lg:py-[80px]",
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
