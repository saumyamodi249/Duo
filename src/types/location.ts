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

export interface StoreSearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export interface StoreMapProps {
  stores: StoreLocation[];
  activeStore: StoreLocation;
  onSelectStore: (store: StoreLocation) => void;
}

export interface PartnerLogoMarqueeProps {
  logos: PartnerLogo[];
}
