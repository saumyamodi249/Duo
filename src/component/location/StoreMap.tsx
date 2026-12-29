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

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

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
      initial={{
        opacity: 0,
        y: 28,
        clipPath: "inset(6% 0% 0% 0% round 0.75rem)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        clipPath: "inset(0% 0% 0% 0% round 0.75rem)",
      }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.95, delay: 0.14, ease: EDITORIAL_EASE }}
      className="relative hidden h-75 w-full overflow-hidden rounded-xl bg-map-placeholder md:h-100 lg:block lg:h-120"
    >
      {libs &&
        (() => {
          const { MapContainer, Marker, Popup, TileLayer, useMap } = libs.RL;
          const activeIcon = createPinIcon(libs.L, true);
          const defaultIcon = createPinIcon(libs.L, false);

          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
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
