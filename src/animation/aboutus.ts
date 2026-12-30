import { EDITORIAL_EASE } from "@/animation/motion";

export const ABOUT_HEADING_MOTION = {
  initial: { opacity: 0, y: 44 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.9, ease: EDITORIAL_EASE },
};

export const ABOUT_IMAGE_CLIP_MOTION = {
  initial: {
    opacity: 0,
    clipPath: "inset(14% 0% 0% 0% round 0.75rem)",
  },
  whileInView: {
    opacity: 1,
    clipPath: "inset(0% 0% 0% 0% round 0.75rem)",
  },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 1, delay: 0.14, ease: EDITORIAL_EASE },
};

export const ABOUT_IMAGE_ZOOM_MOTION = {
  initial: { scale: 1.08 },
  whileInView: { scale: 1 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 1.25, delay: 0.14, ease: EDITORIAL_EASE },
};

export const ABOUT_LEAD_MOTION = {
  initial: { opacity: 0, y: 34 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.85, delay: 0.22, ease: EDITORIAL_EASE },
};

export const ABOUT_BODY_MOTION = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.85, delay: 0.34, ease: EDITORIAL_EASE },
};

export const HISTORY_TITLE_MOTION = {
  initial: { opacity: 0, y: 48 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.9, ease: EDITORIAL_EASE },
};

export const HISTORY_DOT_MOTION = {
  initial: { scale: 0, opacity: 0 },
  whileInView: { scale: 1, opacity: 1 },
  viewport: { once: true, amount: 0.5 },
  transition: { duration: 0.5, ease: EDITORIAL_EASE },
};

export const HISTORY_MOBILE_YEAR_MOTION = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, delay: 0.08, ease: EDITORIAL_EASE },
};

export const HISTORY_DESKTOP_YEAR_MOTION = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.9, delay: 0.08, ease: EDITORIAL_EASE },
};

export const HISTORY_ITEM_HEADING_MOTION = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.85, delay: 0.12, ease: EDITORIAL_EASE },
};

export function getHistoryParagraphMotion(index: number) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: {
      duration: 0.8,
      delay: 0.2 + index * 0.1,
      ease: EDITORIAL_EASE,
    },
  };
}

export function getHistoryImageClipMotion(delay = 0.16, amount = 0.2, inset = "12%") {
  return {
    initial: {
      opacity: 0,
      clipPath: `inset(${inset} 0% 0% 0% round 0.75rem)`,
    },
    whileInView: {
      opacity: 1,
      clipPath: "inset(0% 0% 0% 0% round 0.75rem)",
    },
    viewport: { once: true, amount },
    transition: {
      duration: amount === 0.15 ? 0.9 : 0.95,
      delay,
      ease: EDITORIAL_EASE,
    },
  };
}

export function getHistoryImageZoomMotion(scale = 1.07, delay = 0.16, amount = 0.2) {
  return {
    initial: { scale },
    whileInView: { scale: 1 },
    viewport: { once: true, amount },
    transition: {
      duration: amount === 0.15 ? 1.15 : 1.2,
      delay,
      ease: EDITORIAL_EASE,
    },
  };
}
