"use client";

import "leaflet/dist/leaflet.css";
import { motion } from "motion/react";
import { useFindStore } from "@/hooks/useFindStore";
import { useMapSync, useStoreMap } from "@/hooks/useStoreMap";
import {
  createPinIcon,
  DEFAULT_MAP_CENTER,
  DEFAULT_MAP_ZOOM,
} from "@/services/map";
import type { MapSyncProps } from "@/types/location";

import {
  LOCATION_MAP_CONTENT_MOTION,
  LOCATION_MAP_MOTION,
} from "@/animation/storelocation";

function MapSync({ useMap, activeStore, markers }: MapSyncProps) {
  useMapSync(useMap, activeStore, markers);
  return null;
}

export function StoreMap() {
  const { stores, activeStore, setActiveStore } = useFindStore();
  const { markers, libs, isDesktop, mapKey } = useStoreMap();

  if (!isDesktop) return null;

  return (
    <motion.div
      {...LOCATION_MAP_MOTION}
      className="relative hidden h-75 w-full overflow-hidden rounded-xl bg-map-placeholder md:h-100 lg:block lg:h-120"
    >
      {libs &&
        (() => {
          const { MapContainer, Marker, Popup, TileLayer, useMap } = libs.RL;
          const activeIcon = createPinIcon(libs.L, true);
          const defaultIcon = createPinIcon(libs.L, false);

          return (
            <motion.div
              {...LOCATION_MAP_CONTENT_MOTION}
              className="h-full w-full"
            >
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

                <MapSync
                  useMap={useMap}
                  activeStore={activeStore}
                  markers={markers}
                />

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
                      <div className="min-w-55 py-1 text-center font-sans">
                        <div className="text-sm font-medium text-burgundy-dark">
                          {store.name}
                        </div>
                        <div className="mt-1 text-xs text-muted-text">
                          {store.address}
                        </div>
                        <div className="mt-0.5 text-xs text-muted-text">
                          {store.phone} &bull; {store.email}
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </motion.div>
          );
        })()}
    </motion.div>
  );
}
