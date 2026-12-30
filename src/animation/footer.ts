import { EDITORIAL_EASE } from "@/animation/motion";

export const FOOTER_VIEWPORT = { once: true, amount: 0.05 } as const;

export const FOOTER_SCROLL_TOP_TRANSITION = {
  duration: 0.8,
  ease: EDITORIAL_EASE,
};

export function getFooterTaglineMotion(hasEntered: boolean) {
  return {
    initial: { opacity: 0, y: 50 },
    animate: hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 },
    transition: { duration: 0.7, delay: 0.05, ease: "easeOut" as const },
  };
}

export function getFooterHeadingMotion(hasEntered: boolean, colIndex: number) {
  return {
    initial: { opacity: 0, y: 35 },
    animate: hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 },
    transition: {
      duration: 0.65,
      delay: 0.12 + colIndex * 0.08,
      ease: "easeOut" as const,
    },
  };
}

export function getFooterItemMotion(
  hasEntered: boolean,
  colIndex: number,
  idx: number,
) {
  return {
    initial: { opacity: 0, y: 35 },
    animate: hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 },
    transition: {
      duration: 0.65,
      delay: 0.18 + colIndex * 0.08 + idx * 0.04,
      ease: "easeOut" as const,
    },
  };
}

export function getFooterDividerMotion(hasEntered: boolean) {
  return {
    initial: { opacity: 0, y: 20 },
    animate: hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    transition: { duration: 0.6, delay: 0.35, ease: "easeOut" as const },
  };
}

export function getFooterLogoMotion(hasEntered: boolean) {
  return {
    initial: { opacity: 0, y: 60 },
    animate: hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 },
    transition: { duration: 0.8, delay: 0.42, ease: "easeOut" as const },
  };
}

export function getFooterLegalMotion(hasEntered: boolean, idx: number) {
  return {
    initial: { opacity: 0, y: 40 },
    animate: hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 },
    transition: {
      duration: 0.65,
      delay: 0.5 + idx * 0.06,
      ease: "easeOut" as const,
    },
  };
}
