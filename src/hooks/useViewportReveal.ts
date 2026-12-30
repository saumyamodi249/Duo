"use client";

import { useState } from "react";

export function useViewportReveal() {
  const [hasEntered, setHasEntered] = useState(false);

  return {
    hasEntered,
    onViewportEnter: () => setHasEntered(true),
  };
}
