"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";

export function useHeroScroll() {
  const { scrollY } = useScroll();
  const [hasScrolled, setHasScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (currentScrollY) => {
    if (currentScrollY > 1) setHasScrolled(true);
  });

  return hasScrolled;
}

export function useBestSellingScroll() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const startScrollLeft = useRef(0);

  const handleScroll = () => {
    const el = scrollRef.current;
    const indicator = indicatorRef.current;
    if (!el || !indicator || !indicator.parentElement) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    const ratio =
      maxScroll <= 0 ? 0 : Math.min(Math.max(el.scrollLeft / maxScroll, 0), 1);
    const parentWidth = indicator.parentElement.clientWidth;
    const maxLeftPercent =
      parentWidth > 0
        ? ((parentWidth - indicator.clientWidth) / parentWidth) * 100
        : 0;
    indicator.style.left = `${ratio * maxLeftPercent}%`;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    isDragging.current = true;
    startX.current = e.pageX - el.offsetLeft;
    startScrollLeft.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    const el = scrollRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    el.scrollLeft = startScrollLeft.current - walk;
  };

  const stopDragging = () => {
    isDragging.current = false;
  };

  const handleBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const maxScroll = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: ratio * maxScroll, behavior: "smooth" });
  };

  return {
    scrollRef,
    indicatorRef,
    handleScroll,
    handleMouseDown,
    handleMouseMove,
    stopDragging,
    handleBarClick,
  };
}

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
