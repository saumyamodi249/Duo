import { EDITORIAL_EASE } from "@/animation/motion";

export const HERO_SUBTITLE_MOTION = {
  initial: { opacity: 0, y: 55 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: 0.3, ease: "easeOut" as const },
};

export const HERO_TITLE_MOTION = {
  initial: { opacity: 0, y: 75 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay: 0.48, ease: "easeOut" as const },
};

export const HERO_TEXT_MOTION = {
  initial: { opacity: 0, y: 65 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: 0.68, ease: "easeOut" as const },
};

export const HERO_BUTTON_MOTION = {
  initial: { opacity: 0, y: 45 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, delay: 0.85, ease: "easeOut" as const },
};

export const STORY_ORBIT_DURATION = 1.85;
export const STORY_ORBIT_EASE = [0.45, 0, 0.2, 1] as const;

export const STORY_WATERMARK_MOTION = {
  initial: { opacity: 0, scale: 0.9, rotate: -10 },
  whileInView: { opacity: 1, scale: 1, rotate: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 1.4, ease: EDITORIAL_EASE },
};

export const STORY_TITLE_MOTION = {
  initial: { opacity: 0, y: 36 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.85, ease: EDITORIAL_EASE },
};

export const STORY_CTA_WRAPPER_MOTION = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.8, delay: 0.14, ease: EDITORIAL_EASE },
};

export const STORY_CTA_BUTTON_MOTION = {
  whileHover: {
    y: -2,
    transition: { duration: 0.25, ease: EDITORIAL_EASE },
  },
  whileTap: {
    scale: 0.985,
    transition: { duration: 0.15, ease: EDITORIAL_EASE },
  },
};

export const FAQ_HEADING_MOTION = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.75, ease: "easeOut" as const },
};

export function getFaqItemMotion(index: number) {
  return {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.1 },
    transition: {
      duration: 0.7,
      delay: 0.1 + index * 0.1,
      ease: "easeOut" as const,
    },
  };
}
