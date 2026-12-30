import { EDITORIAL_EASE } from "@/animation/motion";

export const CONTACT_TITLE_MOTION = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.85, ease: EDITORIAL_EASE },
};

export function getContactInfoMotion(idx: number) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    whileHover: {
      x: 4,
      transition: { duration: 0.25, ease: EDITORIAL_EASE },
    },
    transition: {
      duration: 0.7,
      delay: 0.14 + idx * 0.08,
      ease: EDITORIAL_EASE,
    },
  };
}

export function getContactRowMotion(rowIdx: number) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: 0.75,
      delay: 0.08 + rowIdx * 0.09,
      ease: EDITORIAL_EASE,
    },
  };
}

export const CONTACT_SUBJECT_MOTION = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.75, delay: 0.26, ease: EDITORIAL_EASE },
};

export const CONTACT_MESSAGE_MOTION = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.75, delay: 0.34, ease: EDITORIAL_EASE },
};

export const CONTACT_PRIVACY_MOTION = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65, delay: 0.42, ease: EDITORIAL_EASE },
};

export const CONTACT_CHECKBOX_TAP = {
  whileTap: { scale: 0.9 },
};

export const CONTACT_CHECK_MOTION = {
  initial: { scale: 0, opacity: 0 },
  animate: { scale: 1, opacity: 1 },
  exit: { scale: 0, opacity: 0 },
  transition: { duration: 0.2, ease: EDITORIAL_EASE },
};

export const CONTACT_SUBMIT_WRAPPER_MOTION = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.7, delay: 0.5, ease: EDITORIAL_EASE },
};

export const CONTACT_SUBMIT_BUTTON_MOTION = {
  whileHover: {
    y: -2,
    transition: { duration: 0.25, ease: EDITORIAL_EASE },
  },
  whileTap: {
    scale: 0.985,
    transition: { duration: 0.15, ease: EDITORIAL_EASE },
  },
};
