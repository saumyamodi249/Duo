"use client";

import { useState } from "react";

export function useFaq(initialOpenIndex = 1) {
  const [openIndex, setOpenIndex] = useState<number | null>(initialOpenIndex);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return {
    openIndex,
    toggleItem,
  };
}
