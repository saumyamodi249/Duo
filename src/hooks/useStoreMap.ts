"use client";

import { LOCATION_MAP_FLY_DURATION } from "@/animation/storelocation";
import type L from "leaflet";
import { useEffect, useId, useRef, useState } from "react";
import type { MapLibs, StoreLocation } from "@/types/location";

export function useStoreMap() {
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

  return { markers, libs, isDesktop, mapKey };
}

export function useMapSync(
  useMap: typeof import("react-leaflet").useMap,
  activeStore: StoreLocation,
  markers: React.MutableRefObject<Record<string, L.Marker | null>>
) {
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
      duration: LOCATION_MAP_FLY_DURATION,
    });
    markers.current[activeStore.id]?.openPopup();
  }, [activeStore, map, markers]);
}
