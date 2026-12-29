"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { HeaderProps } from "@/types/common";

const CLOSE_DELAY_MS = 90;

export function useHeader(variant: HeaderProps["variant"] = "dark") {
  const pathname = usePathname();
  const [language] = useState<"EN">("EN");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);
  const [isHeaderExpanded, setIsHeaderExpanded] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isOpenRef = useRef(false);

  const isCollectionsPage = pathname.startsWith("/our-collection");
  const isLight = variant === "light" || isCollectionsPage;
  const isLightHeader = isLight || isHeaderExpanded;

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const isNavActive = (href?: string, hasDropdown?: boolean) => {
    if (hasDropdown) return isCollectionsPage || isCollectionsOpen;
    if (!href) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const openCollections = () => {
    clearCloseTimer();
    isOpenRef.current = true;
    setIsCollectionsOpen(true);
    setIsHeaderExpanded(true);
  };

  const scheduleCloseCollections = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      isOpenRef.current = false;
      setIsCollectionsOpen(false);
    }, CLOSE_DELAY_MS);
  };

  const closeCollections = () => {
    clearCloseTimer();
    isOpenRef.current = false;
    setIsCollectionsOpen(false);
  };

  const handleDropdownExitComplete = () => {
    if (!isOpenRef.current) {
      setIsHeaderExpanded(false);
    }
  };

  const cycleLanguage = () => {};

  return {
    language,
    isMobileMenuOpen,
    isCollectionsOpen,
    isHeaderExpanded,
    isLight,
    isLightHeader,
    isNavActive,
    toggleMobileMenu,
    openCollections,
    scheduleCloseCollections,
    closeCollections,
    handleDropdownExitComplete,
    cycleLanguage,
  };
}
