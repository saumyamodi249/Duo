import { EDITORIAL_EASE } from "@/animation/motion";

export const LOCATION_MAP_FLY_DURATION = 0.6;

export const LOCATION_SEARCH_HEADING_MOTION = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, ease: EDITORIAL_EASE },
};

export const LOCATION_SEARCH_FORM_MOTION = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, delay: 0.12, ease: EDITORIAL_EASE },
};

export const LOCATION_MAP_MOTION = {
  initial: {
    opacity: 0,
    y: 28,
    clipPath: "inset(6% 0% 0% 0% round 0.75rem)",
  },
  whileInView: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0% 0% 0% 0% round 0.75rem)",
  },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.95, delay: 0.14, ease: EDITORIAL_EASE },
};

export const LOCATION_MAP_CONTENT_MOTION = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.65, ease: EDITORIAL_EASE },
};

export const LOCATION_LOGOS_MOTION = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.85, ease: EDITORIAL_EASE },
};

export const LOCATION_RESULTS_HEADER_MOTION = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.75, ease: EDITORIAL_EASE },
};

export const LOCATION_RESULTS_FILTERS_MOTION = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay: 0.08, ease: EDITORIAL_EASE },
};

export const LOCATION_FILTER_PILL_TAP = {
  whileTap: { scale: 0.96 },
};

export const LOCATION_RESULTS_SEARCH_MOTION = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay: 0.14, ease: EDITORIAL_EASE },
};

export function getLocationCardMotion(idx: number) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.08 },
    whileHover: {
      y: -4,
      transition: { duration: 0.25, ease: EDITORIAL_EASE },
    },
    whileTap: {
      scale: 0.985,
      transition: { duration: 0.15, ease: EDITORIAL_EASE },
    },
    transition: {
      duration: 0.65,
      delay: Math.min(idx, 11) * 0.045,
      ease: EDITORIAL_EASE,
    },
  };
}

export const LOCATION_PAGINATION_MOTION = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, delay: 0.12, ease: EDITORIAL_EASE },
};
