"use client";

import { STORY_ORBIT_DURATION, STORY_ORBIT_EASE } from "@/animation/home";
import {
  animate,
  useInView,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

export function useHeroScroll() {
  const { scrollY } = useScroll();
  const [hasScrolled, setHasScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (currentScrollY) => {
    if (currentScrollY > 1) setHasScrolled(true);
  });

  return hasScrolled;
}

export function useBestSellingScroll({
  autoScroll = false,
}: { autoScroll?: boolean } = {}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(scrollRef, { once: true, amount: 0.1 });
  const isDragging = useRef(false);
  const isPaused = useRef(false);
  const hasCompletedIntroRef = useRef(false);
  const startX = useRef(0);
  const startScrollLeft = useRef(0);
  const positionRef = useRef(0);
  const directionRef = useRef<1 | -1>(1);

  const updateIndicator = () => {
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

  const handleScroll = () => {
    const el = scrollRef.current;
    if (el && Math.abs(el.scrollLeft - positionRef.current) > 2) {
      positionRef.current = el.scrollLeft;
    }
    updateIndicator();
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    isDragging.current = true;
    isPaused.current = true;
    hasCompletedIntroRef.current = true;
    startX.current = e.pageX - el.offsetLeft;
    startScrollLeft.current = el.scrollLeft;
    positionRef.current = el.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    const el = scrollRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    el.scrollLeft = startScrollLeft.current - walk;
    positionRef.current = el.scrollLeft;
  };

  const stopDragging = () => {
    isDragging.current = false;
    const el = scrollRef.current;
    if (el) positionRef.current = el.scrollLeft;
  };

  const handleMouseEnter = () => {
    isPaused.current = true;
  };

  const handleMouseLeave = () => {
    stopDragging();
    isPaused.current = false;
  };

  const handleTouchStart = () => {
    isPaused.current = true;
  };

  const handleTouchEnd = () => {
    const el = scrollRef.current;
    if (el) positionRef.current = el.scrollLeft;
    isPaused.current = false;
  };

  const handleBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    hasCompletedIntroRef.current = true;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const maxScroll = el.scrollWidth - el.clientWidth;
    const targetLeft = ratio * maxScroll;
    positionRef.current = targetLeft;
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  useEffect(() => {
    if (!autoScroll || !isInView || hasCompletedIntroRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      hasCompletedIntroRef.current = true;
      return;
    }

    const el = scrollRef.current;
    if (!el) return;

    positionRef.current = el.scrollLeft;
    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 1600;

    const step = (now: number) => {
      if (hasCompletedIntroRef.current) return;

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll > 0 && !isPaused.current && !isDragging.current) {
        let next = positionRef.current + directionRef.current * speedPxPerSec * dt;

        if (directionRef.current === 1 && next >= maxScroll) {
          next = maxScroll;
          directionRef.current = -1;
        } else if (directionRef.current === -1 && next <= 0) {
          next = 0;
          positionRef.current = 0;
          el.scrollLeft = 0;
          updateIndicator();
          hasCompletedIntroRef.current = true;
          return;
        }

        positionRef.current = next;
        el.scrollLeft = next;
        updateIndicator();
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [autoScroll, isInView]);

  return {
    scrollRef,
    indicatorRef,
    handleScroll,
    handleMouseDown,
    handleMouseMove,
    stopDragging,
    handleMouseEnter,
    handleMouseLeave,
    handleTouchStart,
    handleTouchEnd,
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

function runOrbitAnimation({
  container,
  items,
  isActive,
  reducedMotion,
  onDone,
}: {
  container: HTMLDivElement;
  items: HTMLDivElement[];
  isActive: () => boolean;
  reducedMotion: boolean;
  onDone: () => void;
}) {
  if (items.length === 0 || !isActive()) return undefined;

  const setRestState = () => {
    for (const el of items) {
      el.style.transform = "";
      el.style.opacity = "1";
    }
    onDone();
  };

  if (reducedMotion || container.offsetWidth === 0 || container.offsetHeight === 0) {
    setRestState();
    return undefined;
  }

  const cx = container.offsetWidth / 2;
  const cy = container.offsetHeight / 2;
  const k = container.offsetHeight / container.offsetWidth;

  const origins = items.map((el) => ({
    el,
    x0: el.offsetLeft + el.offsetWidth / 2 - cx,
    y0: el.offsetTop + el.offsetHeight / 2 - cy,
  }));

  if (origins.some((item) => item.el.offsetWidth === 0)) return undefined;

  return animate(0, 1, {
    duration: STORY_ORBIT_DURATION,
    ease: STORY_ORBIT_EASE,
    onUpdate: (progress) => {
      const theta = -Math.PI * 2 * (1 - progress);
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const orbitScale = 0.55 + 0.45 * progress;
      const imgScale = 0.72 + 0.28 * progress;
      const opacity = Math.min(progress / 0.18, 1);

      for (const { el, x0, y0 } of origins) {
        const yc = y0 / k;
        const x = orbitScale * (x0 * cosT - yc * sinT);
        const y = orbitScale * k * (x0 * sinT + yc * cosT);
        const dx = x - x0;
        const dy = y - y0;

        el.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${imgScale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
      }
    },
    onComplete: setRestState,
  });
}

export function useStoryOrbit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileTopRef = useRef<HTMLDivElement>(null);
  const mobileBottomRef = useRef<HTMLDivElement>(null);

  const orbitItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const mobileTopItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const mobileBottomItemsRef = useRef<(HTMLDivElement | null)[]>([]);

  const hasDesktopCompletedRef = useRef(false);
  const hasMobileTopCompletedRef = useRef(false);
  const hasMobileBottomCompletedRef = useRef(false);

  const isInView = useInView(containerRef, { once: true, amount: 0.12 });
  const isMobileTopInView = useInView(mobileTopRef, { once: true, amount: 0.15 });
  const isMobileBottomInView = useInView(mobileBottomRef, {
    once: true,
    amount: 0.15,
  });

  useEffect(() => {
    if (!isInView || hasDesktopCompletedRef.current) return;
    const container = containerRef.current;
    if (!container) return;

    const mql = window.matchMedia("(min-width: 768px)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let controls: ReturnType<typeof animate> | undefined;
    let hasStarted = false;

    const startOrbit = () => {
      if (hasStarted || hasDesktopCompletedRef.current || !mql.matches) return;
      const items = orbitItemsRef.current.filter(
        (el): el is HTMLDivElement => el !== null,
      );
      if (items.length === 0 || items.some((el) => el.offsetWidth === 0)) return;
      hasStarted = true;
      controls = runOrbitAnimation({
        container,
        items,
        isActive: () => mql.matches,
        reducedMotion,
        onDone: () => {
          hasDesktopCompletedRef.current = true;
        },
      });
    };

    startOrbit();
    mql.addEventListener("change", startOrbit);
    return () => {
      mql.removeEventListener("change", startOrbit);
      controls?.stop();
    };
  }, [isInView]);

  useEffect(() => {
    if (!isMobileTopInView || hasMobileTopCompletedRef.current) return;
    const container = mobileTopRef.current;
    if (!container) return;

    const mql = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let controls: ReturnType<typeof animate> | undefined;
    let hasStarted = false;

    const startOrbit = () => {
      if (hasStarted || hasMobileTopCompletedRef.current || !mql.matches) return;
      const items = mobileTopItemsRef.current.filter(
        (el): el is HTMLDivElement => el !== null,
      );
      if (items.length === 0 || items.some((el) => el.offsetWidth === 0)) return;
      hasStarted = true;
      controls = runOrbitAnimation({
        container,
        items,
        isActive: () => mql.matches,
        reducedMotion,
        onDone: () => {
          hasMobileTopCompletedRef.current = true;
        },
      });
    };

    startOrbit();
    mql.addEventListener("change", startOrbit);
    return () => {
      mql.removeEventListener("change", startOrbit);
      controls?.stop();
    };
  }, [isMobileTopInView]);

  useEffect(() => {
    if (!isMobileBottomInView || hasMobileBottomCompletedRef.current) return;
    const container = mobileBottomRef.current;
    if (!container) return;

    const mql = window.matchMedia("(max-width: 767px)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let controls: ReturnType<typeof animate> | undefined;
    let hasStarted = false;

    const startOrbit = () => {
      if (hasStarted || hasMobileBottomCompletedRef.current || !mql.matches) return;
      const items = mobileBottomItemsRef.current.filter(
        (el): el is HTMLDivElement => el !== null,
      );
      if (items.length === 0 || items.some((el) => el.offsetWidth === 0)) return;
      hasStarted = true;
      controls = runOrbitAnimation({
        container,
        items,
        isActive: () => mql.matches,
        reducedMotion,
        onDone: () => {
          hasMobileBottomCompletedRef.current = true;
        },
      });
    };

    startOrbit();
    mql.addEventListener("change", startOrbit);
    return () => {
      mql.removeEventListener("change", startOrbit);
      controls?.stop();
    };
  }, [isMobileBottomInView]);

  const setOrbitItemRef = (index: number) => (el: HTMLDivElement | null) => {
    orbitItemsRef.current[index] = el;
  };

  const setMobileTopItemRef =
    (index: number) => (el: HTMLDivElement | null) => {
      mobileTopItemsRef.current[index] = el;
    };

  const setMobileBottomItemRef =
    (index: number) => (el: HTMLDivElement | null) => {
      mobileBottomItemsRef.current[index] = el;
    };

  return {
    containerRef,
    mobileTopRef,
    mobileBottomRef,
    setOrbitItemRef,
    setMobileTopItemRef,
    setMobileBottomItemRef,
  };
}
