"use client";

import "leaflet/dist/leaflet.css";
import { useFindStore } from "@/hooks/useFindStore";
import { useMapSync, useStoreMap } from "@/hooks/useStoreMap";
import {
  createPinIcon,
  DEFAULT_MAP_CENTER,
  DEFAULT_MAP_ZOOM,
} from "@/services/map";
import type { MapSyncProps } from "@/types/location";

function MapSync({ useMap, activeStore, markers }: MapSyncProps) {
  useMapSync(useMap, activeStore, markers);
  return null;
}

export function StoreMap() {
  const { stores, activeStore, setActiveStore } = useFindStore();
  const { markers, libs, isDesktop, mapKey } = useStoreMap();

  if (!isDesktop) return null;

  if (!libs) {
    return (
      <div className="hidden h-[300px] w-full rounded-[12px] bg-[#EAE4D7] md:h-[400px] lg:block lg:h-[480px]" />
    );
  }

  const { MapContainer, Marker, Popup, TileLayer, useMap } = libs.RL;
  const activeIcon = createPinIcon(libs.L, true);
  const defaultIcon = createPinIcon(libs.L, false);

  return (
    <div className="relative hidden h-[300px] w-full overflow-hidden rounded-[12px] bg-[#EAE4D7] md:h-[400px] lg:block lg:h-[480px]">
      <MapContainer
        key={mapKey}
        center={DEFAULT_MAP_CENTER}
        zoom={DEFAULT_MAP_ZOOM}
        scrollWheelZoom={false}
        attributionControl={false}
        className="z-0 h-full w-full touch-none"
      >
        <TileLayer
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          className="grayscale-[0.65] sepia-[0.28] contrast-[0.95] brightness-[1.03]"
        />

        <MapSync useMap={useMap} activeStore={activeStore} markers={markers} />

        {stores.map((store) => (
          <Marker
            key={store.id}
            position={[store.lat, store.lng]}
            icon={activeStore?.id === store.id ? activeIcon : defaultIcon}
            ref={(el) => {
              markers.current[store.id] = el;
            }}
            eventHandlers={{ click: () => setActiveStore(store) }}
          >
            <Popup closeButton={false}>
              <div className="min-w-[220px] py-1 text-center font-sans">
                <div className="text-[14px] font-medium text-burgundy-dark">
                  {store.name}
                </div>
                <div className="mt-1 text-[12px] text-muted-text">
                  {store.address}
                </div>
                <div className="mt-0.5 text-[12px] text-muted-text">
                  {store.phone} &bull; {store.email}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
