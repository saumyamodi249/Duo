export interface StoreLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  zip: string;
  phone: string;
  email: string;
  lat: number;
  lng: number;
}

export interface PartnerLogo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface LocationContextValue {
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

export interface MapLibs {
  L: typeof import("leaflet");
  RL: typeof import("react-leaflet");
}

export interface MapSyncProps {
  useMap: typeof import("react-leaflet").useMap;
  activeStore: StoreLocation;
  markers: React.MutableRefObject<Record<string, import("leaflet").Marker | null>>;
}
