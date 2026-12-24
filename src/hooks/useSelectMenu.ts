"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const MENU_HEIGHT = 272;

export function useSelectMenu(direction: "up" | "down" = "down") {
  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(direction === "up");
  const ref = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const checkDirection = useCallback(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const spaceAbove = rect.top;
    const spaceBelow = window.innerHeight - rect.bottom;
    const menuHeight = (listRef.current?.offsetHeight ?? MENU_HEIGHT) + 12;

    setOpenUp((prev) => {
      if (prev) {
        return spaceAbove < menuHeight && spaceBelow > spaceAbove ? false : true;
      }
      return spaceBelow < menuHeight && spaceAbove > spaceBelow ? true : false;
    });
  }, []);

  const toggle = () => {
    if (!open && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const spaceAbove = rect.top;
      const spaceBelow = window.innerHeight - rect.bottom;
      setOpenUp(
        direction === "up"
          ? spaceAbove >= MENU_HEIGHT || spaceAbove >= spaceBelow
          : spaceBelow < MENU_HEIGHT && spaceAbove > spaceBelow
      );
    }
    setOpen((o) => !o);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", checkDirection, true);
    window.addEventListener("resize", checkDirection);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", checkDirection, true);
      window.removeEventListener("resize", checkDirection);
    };
  }, [open, checkDirection]);

  return {
    open,
    setOpen,
    openUp,
    ref,
    listRef,
    toggle,
  };
}
