"use client";

import { useState } from "react";

export function useHeader() {
  const [language] = useState<"EN">("EN");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const cycleLanguage = () => {};

  return {
    language,
    isMobileMenuOpen,
    toggleMobileMenu,
    cycleLanguage,
  };
}
