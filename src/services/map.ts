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
  const bg = active ? "#75242d" : "#45161b";
  const ring = active ? "0 0 0 5px rgba(117, 36, 45, 0.25)" : "none";

  return leaflet.divIcon({
    className: "",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -10],
    html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${bg};box-shadow:${ring};cursor:pointer;"></div>`,
  });
}
