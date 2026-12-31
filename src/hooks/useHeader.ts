"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { HeaderProps } from "@/types/common";

const CLOSE_DELAY_MS = 90;
const SCROLL_HIDE_THRESHOLD = 80;
const SCROLL_DELTA_THRESHOLD = 6;

export function useHeader(variant: HeaderProps["variant"] = "dark") {
  const pathname = usePathname();
  const [language] = useState<"EN">("EN");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isHeaderExpanded, setIsHeaderExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isOpenRef = useRef(false);
  const lastScrollYRef = useRef(0);

  const isCollectionsPage = pathname.startsWith("/our-collection");
  const isLight = variant === "light" || isCollectionsPage;
  const isFloating = isScrolled;
  const isLightHeader = isLight || isHeaderExpanded || isFloating;

  useEffect(() => {
    lastScrollYRef.current = Math.max(window.scrollY, 0);
    if (lastScrollYRef.current > SCROLL_HIDE_THRESHOLD) {
      // Wait for user scroll before hiding on initial load/refresh
      lastScrollYRef.current = window.scrollY;
    }

    let rafId = 0;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const currentY = Math.max(window.scrollY, 0);
        const delta = currentY - lastScrollYRef.current;

        if (currentY <= SCROLL_HIDE_THRESHOLD) {
          setIsScrolled(false);
          setIsHeaderVisible(true);
        } else {
          setIsScrolled(true);
          if (delta > SCROLL_DELTA_THRESHOLD && !isOpenRef.current) {
            setIsHeaderVisible(false);
          } else if (delta < -SCROLL_DELTA_THRESHOLD) {
            setIsHeaderVisible(true);
          }
        }

        if (
          Math.abs(delta) > SCROLL_DELTA_THRESHOLD ||
          currentY <= SCROLL_HIDE_THRESHOLD
        ) {
          lastScrollYRef.current = currentY;
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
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
    setIsSearchOpen(false);
    setIsCollectionsOpen(true);
    setIsHeaderExpanded(true);
  };

  const toggleSearch = () => {
    clearCloseTimer();
    isOpenRef.current = false;
    setIsCollectionsOpen(false);
    setIsHeaderExpanded(false);
    setIsSearchOpen((prev) => !prev);
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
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
    isSearchOpen,
    isHeaderExpanded,
    isFloating,
    isHeaderVisible,
    isLight,
    isLightHeader,
    isNavActive,
    toggleMobileMenu,
    toggleSearch,
    closeSearch,
    openCollections,
    scheduleCloseCollections,
    closeCollections,
    handleDropdownExitComplete,
    cycleLanguage,
  };
}
