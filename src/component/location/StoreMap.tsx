"use client";

import "leaflet/dist/leaflet.css";
import type L from "leaflet";
import { useEffect, useId, useRef, useState } from "react";
import { useFindStore } from "@/hooks/useFindStore";
import {
  createPinIcon,
  DEFAULT_MAP_CENTER,
  DEFAULT_MAP_ZOOM,
} from "@/services/map";
import type { StoreLocation } from "@/types/location";

type MapLibs = {
  L: typeof L;
  RL: typeof import("react-leaflet");
};

function MapSync({
  useMap,
  activeStore,
  markers,
}: {
  useMap: typeof import("react-leaflet").useMap;
  activeStore: StoreLocation;
  markers: React.MutableRefObject<Record<string, L.Marker | null>>;
}) {
  const map = useMap();

  useEffect(() => {
    const el = map.getContainer();
    let lastZoom = 0;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const now = Date.now();
      if (now - lastZoom < 120) return;
      lastZoom = now;
      if (e.deltaY < 0) map.zoomIn();
      else if (e.deltaY > 0) map.zoomOut();
    };
    el.addEventListener("wheel", onWheel, { passive: false, capture: true });
    return () => el.removeEventListener("wheel", onWheel, { capture: true });
  }, [map]);

  useEffect(() => {
    const container = map.getContainer();
    if (
      !container ||
      container.clientWidth === 0 ||
      container.clientHeight === 0 ||
      !Number.isFinite(activeStore?.lat) ||
      !Number.isFinite(activeStore?.lng)
    ) {
      return;
    }
    map.flyTo([activeStore.lat, activeStore.lng], map.getZoom(), {
      duration: 0.6,
    });
    markers.current[activeStore.id]?.openPopup();
  }, [activeStore, map, markers]);

  return null;
}

export function StoreMap() {
  const { stores, activeStore, setActiveStore } = useFindStore();
  const markers = useRef<Record<string, L.Marker | null>>({});
  const [libs, setLibs] = useState<MapLibs | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const mapKey = useId();

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;
    let active = true;
    Promise.all([import("leaflet"), import("react-leaflet")]).then(
      ([leaflet, RL]) => {
        if (active) setLibs({ L: leaflet.default, RL });
      }
    );
    return () => {
      active = false;
      setLibs(null);
    };
  }, [isDesktop]);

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
