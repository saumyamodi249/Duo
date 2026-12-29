"use client";

import { usePathname } from "next/navigation";
import { useState } from "react";
import type { HeaderProps } from "@/types/common";

export function useHeader(variant: HeaderProps["variant"] = "dark") {
  const pathname = usePathname();
  const [language] = useState<"EN">("EN");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);

  const isCollectionsPage = pathname.startsWith("/our-collection");
  const isLight = variant === "light" || isCollectionsPage;
  const isLightHeader = isLight || isCollectionsOpen;

  const isNavActive = (href?: string, hasDropdown?: boolean) => {
    if (hasDropdown) return isCollectionsPage || isCollectionsOpen;
    if (!href) return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const openCollections = () => setIsCollectionsOpen(true);
  const closeCollections = () => setIsCollectionsOpen(false);
  const cycleLanguage = () => {};

  return {
    language,
    isMobileMenuOpen,
    isCollectionsOpen,
    isLight,
    isLightHeader,
    isNavActive,
    toggleMobileMenu,
    openCollections,
    closeCollections,
    cycleLanguage,
  };
}
