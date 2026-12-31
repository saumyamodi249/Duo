"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { SearchBarProps } from "@/types/common";
import { BEST_SELLING_RINGS } from "@/utils/rings";
import { filterRingsByQuery } from "@/utils/search";

const FOCUS_DELAY_MS = 60;

export function useSearchBar({ isOpen, onClose }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const filteredRings = useMemo(
    () => filterRingsByQuery(BEST_SELLING_RINGS, query),
    [query],
  );

  useEffect(() => {
    if (!isOpen) return;

    const focusTimer = setTimeout(() => {
      inputRef.current?.focus();
    }, FOCUS_DELAY_MS);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setQuery("");
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
  };

  const clearQuery = () => {
    setQuery("");
    inputRef.current?.focus();
  };

  const handleClose = () => {
    setQuery("");
    onClose();
  };

  return {
    query,
    inputRef,
    filteredRings,
    handleQueryChange,
    clearQuery,
    handleClose,
  };
}
