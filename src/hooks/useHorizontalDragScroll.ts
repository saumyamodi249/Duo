"use client";

import { useEffect, useRef } from "react";
import {
  attachHorizontalWheelScroll,
  beginHorizontalDrag,
  createInitialDragState,
  endHorizontalDrag,
  moveHorizontalDrag,
} from "@/services/scroll";

export function useHorizontalDragScroll() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const dragState = useRef(createInitialDragState());

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    return attachHorizontalWheelScroll(el);
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    beginHorizontalDrag(scrollRef.current, e.pageX, dragState.current);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    moveHorizontalDrag(scrollRef.current, e.pageX, dragState.current);
  };

  const handleMouseUpOrLeave = () => {
    endHorizontalDrag(dragState.current);
  };

  const hasDragged = () => dragState.current.moved;

  return {
    scrollRef,
    handleMouseDown,
    handleMouseMove,
    handleMouseUpOrLeave,
    hasDragged,
  };
}
