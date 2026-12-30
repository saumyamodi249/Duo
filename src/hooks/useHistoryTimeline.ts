"use client";

import { useRef } from "react";
import { useReducedMotion, useScroll, useSpring } from "motion/react";

export function useHistoryTimeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return {
    timelineRef,
    prefersReducedMotion,
    lineScaleY,
  };
}
