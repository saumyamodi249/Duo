import { CURTAIN_EASE, EDITORIAL_EASE } from "@/animation/motion";

export { CURTAIN_EASE, EDITORIAL_EASE };

export const COLLECTION_CURTAIN_MOTION = {
  initial: { clipPath: "inset(0% 0% 100% 100%)", opacity: 0.92 },
  animate: {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,
    transition: {
      clipPath: { duration: 0.95, ease: CURTAIN_EASE },
      opacity: { duration: 0.35, ease: "easeOut" as const },
    },
  },
};

export const COLLECTION_DROPDOWN_EXIT_MOTION = {
  exit: {
    opacity: 0,
    y: -14,
    transition: { duration: 0.38, ease: "easeInOut" as const },
  },
};

export const COLLECTION_LABEL_MOTION = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.65, delay: 0.08, ease: EDITORIAL_EASE },
};

export const COLLECTION_PREVIEW_CLIP_MOTION = {
  initial: {
    opacity: 0,
    clipPath: "inset(0% 0% 100% 0% round 0.75rem)",
  },
  animate: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0% round 0.75rem)",
  },
  transition: { duration: 0.95, delay: 0.16, ease: EDITORIAL_EASE },
};

export function getCollectionRowLabelMotion(delay: number) {
  return {
    initial: { y: "105%", opacity: 0 },
    animate: { y: "0%", opacity: 1 },
    transition: { duration: 0.72, delay, ease: EDITORIAL_EASE },
  };
}

export function getCollectionRowChevronMotion(delay: number) {
  return {
    initial: { opacity: 0, x: -6 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.55, delay: delay + 0.08, ease: EDITORIAL_EASE },
  };
}

export function getCollectionRowLineMotion(delay: number) {
  return {
    initial: { scaleX: 0 },
    animate: { scaleX: 1 },
    transition: { duration: 0.75, delay: delay + 0.04, ease: EDITORIAL_EASE },
  };
}

export const COLLECTION_IMAGE_SWAP = {
  initial: { opacity: 0, y: 14, scale: 0.94 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -12, scale: 1.03 },
  transition: { duration: 0.48, ease: EDITORIAL_EASE },
};

export function getMaskedLineMotion(delay: number) {
  return {
    initial: { y: "105%", opacity: 0 },
    animate: { y: "0%", opacity: 1 },
    transition: { duration: 0.85, delay, ease: EDITORIAL_EASE },
  };
}

export const CIRCLE_DIAL_MOTION = {
  initial: { scale: 0.88, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { duration: 0.9, delay: 0.1, ease: EDITORIAL_EASE },
};

export const CIRCLE_RING_SWAP_MOTION = {
  initial: { opacity: 0, scale: 0.88, rotate: -10 },
  animate: { opacity: 1, scale: 1, rotate: 0 },
  exit: { opacity: 0, scale: 1.06, rotate: 10 },
  transition: { duration: 0.38, ease: EDITORIAL_EASE },
};

export const CIRCLE_LABEL_MOTION = {
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: EDITORIAL_EASE },
};

export function getCircleDotMotion(idx: number) {
  return {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.45, delay: 0.22 + idx * 0.03, ease: EDITORIAL_EASE },
  };
}

export const CIRCLE_ACTIVE_DOT_MOTION = {
  initial: { scale: 0.6, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  transition: { type: "spring" as const, stiffness: 340, damping: 22 },
};

export const CIRCLE_DOT_HOVER = {
  whileHover: {
    scale: 1.5,
    transition: { duration: 0.2, ease: EDITORIAL_EASE },
  },
};

export function getCollectionArrowMotion(delay: number) {
  return {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    whileHover: {
      scale: 1.05,
      transition: { duration: 0.2, ease: EDITORIAL_EASE },
    },
    whileTap: {
      scale: 0.94,
      transition: { duration: 0.12, ease: EDITORIAL_EASE },
    },
    transition: { duration: 0.65, delay, ease: EDITORIAL_EASE },
  };
}

export const COLLECTION_INFO_MOTION = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay: 0.32, ease: EDITORIAL_EASE },
};

export const COLLECTION_NAME_SWAP_MOTION = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.26, ease: EDITORIAL_EASE },
};

export const VIEW_FILTER_HEADER_MOTION = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay: 0.24, ease: EDITORIAL_EASE },
};

export const VIEW_FILTER_BAR_MOTION = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay: 0.32, ease: EDITORIAL_EASE },
};

export const VIEW_FILTER_PILL_TAP = {
  whileTap: {
    scale: 0.96,
    transition: { duration: 0.14, ease: EDITORIAL_EASE },
  },
};

export function getViewRingCardMotion(idx: number, isMobile: boolean) {
  return {
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: isMobile ? 0.05 : 0.08 },
    transition: {
      duration: 0.65,
      delay: Math.min(idx, isMobile ? 5 : 11) * (isMobile ? 0.05 : 0.045),
      ease: EDITORIAL_EASE,
    },
  };
}

export const VIEW_PAGINATION_MOTION = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay: 0.1, ease: EDITORIAL_EASE },
};

export const CLIENTS_TITLE_MOTION = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.85, ease: EDITORIAL_EASE },
};

export function getClientCardMotion(idx: number) {
  return {
    initial: { opacity: 0, y: 36 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    whileHover: {
      y: -5,
      transition: { duration: 0.28, ease: EDITORIAL_EASE },
    },
    transition: {
      duration: 0.75,
      delay: 0.1 + idx * 0.12,
      ease: EDITORIAL_EASE,
    },
  };
}

export const SALES_VIEWPORT = { once: true, amount: 0.08 } as const;

export function getSalesTitleMotion(hasEntered: boolean) {
  return {
    initial: { opacity: 0, y: 36 },
    animate: hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 },
    transition: { duration: 0.85, ease: EDITORIAL_EASE },
  };
}

export function getSalesCtaMotion(hasEntered: boolean) {
  return {
    initial: { opacity: 0, y: 26 },
    animate: hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 },
    whileHover: {
      y: -2,
      transition: { duration: 0.25, ease: EDITORIAL_EASE },
    },
    whileTap: {
      scale: 0.985,
      transition: { duration: 0.15, ease: EDITORIAL_EASE },
    },
    transition: { duration: 0.8, delay: 0.12, ease: EDITORIAL_EASE },
  };
}

export function getSalesCardMotion(hasEntered: boolean, idx: number) {
  return {
    initial: { opacity: 0, y: 36 },
    animate: hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 36 },
    transition: {
      duration: 0.8,
      delay: 0.1 + idx * 0.1,
      ease: EDITORIAL_EASE,
    },
  };
}

export function getSalesImageClipMotion(hasEntered: boolean, idx: number) {
  return {
    initial: { clipPath: "inset(12% 0% 0% 0% round 0.5rem)" },
    animate: hasEntered
      ? { clipPath: "inset(0% 0% 0% 0% round 0.5rem)" }
      : { clipPath: "inset(12% 0% 0% 0% round 0.5rem)" },
    transition: {
      duration: 0.95,
      delay: 0.12 + idx * 0.1,
      ease: EDITORIAL_EASE,
    },
  };
}

export function getSalesProgressMotion(hasEntered: boolean) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    transition: { duration: 0.7, delay: 0.15, ease: EDITORIAL_EASE },
  };
}
