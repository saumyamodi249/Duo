"use client";

import { FOOTER_SCROLL_TOP_TRANSITION } from "@/animation/footer";
import { useState } from "react";
import { animate } from "motion";

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

export function useFooter() {
  const [hasEntered, setHasEntered] = useState(false);

  const handleFooterLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    if (normalizePath(window.location.pathname) === normalizePath(href)) {
      e.preventDefault();
      animate(window.scrollY, 0, {
        ...FOOTER_SCROLL_TOP_TRANSITION,
        onUpdate: (y) => window.scrollTo(0, y),
      });
    }
  };

  return {
    hasEntered,
    setHasEntered,
    handleFooterLinkClick,
  };
}
