import type L from "leaflet";
import { LOCATION_STORES } from "@/data/location";
import type { StoreLocation } from "@/types/location";

export const DEFAULT_MAP_CENTER: [number, number] = [50.8466, 4.3528];
export const DEFAULT_MAP_ZOOM = 11;

export function findMatchingStore(query: string): StoreLocation | undefined {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return LOCATION_STORES[0];

  return LOCATION_STORES.find(
    (store) =>
      store.name.toLowerCase().includes(trimmed) ||
      store.address.toLowerCase().includes(trimmed) ||
      store.city.toLowerCase().includes(trimmed) ||
      store.zip.includes(trimmed)
  );
}

export function createPinIcon(leaflet: typeof L, active: boolean) {
  const size = active ? 16 : 12;

  return leaflet.divIcon({
    className: active
      ? "cursor-pointer rounded-full bg-burgundy ring-5 ring-burgundy/25"
      : "cursor-pointer rounded-full bg-burgundy-dark",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -10],
    html: "",
  });
}
