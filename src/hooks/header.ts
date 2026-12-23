"use client";

import { useState } from "react";

export function useHeader() {
  const [language] = useState<"EN">("EN");
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleCollections = () => {
    setIsCollectionsOpen((prev) => !prev);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const cycleLanguage = () => {};

  return {
    language,
    isCollectionsOpen,
    isMobileMenuOpen,
    toggleCollections,
    toggleMobileMenu,
    cycleLanguage,
  };
}
