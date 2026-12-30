import { CURTAIN_EASE, EXIT_EASE, MENU_EASE } from "@/animation/motion";

export { EXIT_EASE as MENU_EXIT_EASE, MENU_EASE };

export const BACKDROP_MOTION = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0, pointerEvents: "none" as const },
  transition: { duration: 0.65, ease: CURTAIN_EASE },
};

export const DROPDOWN_MOTION = {
  initial: { clipPath: "inset(0% 0% 100% 100%)", opacity: 0.92 },
  animate: {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,
    transition: {
      clipPath: { duration: 0.95, ease: CURTAIN_EASE },
      opacity: { duration: 0.35, ease: "easeOut" as const },
    },
  },
  exit: {
    clipPath: "inset(0% 0% 100% 100%)",
    opacity: 0.5,
    pointerEvents: "none" as const,
    transition: {
      clipPath: { duration: 0.7, ease: EXIT_EASE },
      opacity: { duration: 0.35, delay: 0.28, ease: "easeIn" as const },
    },
  },
};

export const STICKY_MOTION = {
  initial: { y: "-100%", opacity: 0 },
  animate: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.85, ease: CURTAIN_EASE },
  },
  exit: {
    y: "-100%",
    opacity: 0,
    pointerEvents: "none" as const,
    transition: { duration: 0.7, ease: EXIT_EASE },
  },
};

export const MOBILE_MENU_PANEL_MOTION = {
  initial: { clipPath: "inset(0% 0% 100% 0%)", opacity: 0.9 },
  animate: {
    clipPath: "inset(0% 0% 0% 0%)",
    opacity: 1,
    transition: {
      clipPath: { duration: 0.58, ease: MENU_EASE },
      opacity: { duration: 0.25, ease: "easeOut" as const },
    },
  },
  exit: {
    clipPath: "inset(0% 0% 100% 0%)",
    opacity: 0.9,
    transition: {
      clipPath: { duration: 0.38, ease: EXIT_EASE },
      opacity: { duration: 0.22, delay: 0.14, ease: "easeIn" as const },
    },
  },
};

export const MOBILE_MENU_TOPBAR_MOTION = {
  initial: { opacity: 0, y: -12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay: 0.12, ease: MENU_EASE },
};

export const MOBILE_MENU_CLOSE_TAP = {
  whileTap: {
    scale: 0.9,
    rotate: 90,
    transition: { duration: 0.2, ease: MENU_EASE },
  },
};

export const MOBILE_COLLECTIONS_VIEW_MOTION = {
  initial: { opacity: 0, x: 28 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: MENU_EASE },
  },
  exit: {
    opacity: 0,
    x: 24,
    transition: { duration: 0.24, ease: EXIT_EASE },
  },
};

export const MOBILE_MAIN_VIEW_MOTION = {
  initial: { opacity: 0, x: -20 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.36, ease: MENU_EASE },
  },
  exit: {
    opacity: 0,
    x: -24,
    transition: { duration: 0.22, ease: EXIT_EASE },
  },
};

export function getMobileNavItemMotion(idx: number) {
  return {
    initial: { y: "105%", opacity: 0 },
    animate: { y: "0%", opacity: 1 },
    transition: {
      duration: 0.62,
      delay: 0.14 + idx * 0.065,
      ease: MENU_EASE,
    },
  };
}

export function getMobileNavChevronMotion(idx: number) {
  return {
    initial: { opacity: 0, x: -10 },
    animate: { opacity: 1, x: 0 },
    transition: {
      duration: 0.45,
      delay: 0.26 + idx * 0.06,
      ease: MENU_EASE,
    },
  };
}

export const MOBILE_MENU_CTA_MOTION = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.58, delay: 0.36, ease: MENU_EASE },
};

export const MOBILE_MENU_CTA_TAP = {
  whileTap: {
    scale: 0.98,
    transition: { duration: 0.14, ease: MENU_EASE },
  },
};

export const MOBILE_BACK_MOTION = {
  initial: { opacity: 0, x: -12 },
  animate: { opacity: 1, x: 0 },
  whileTap: {
    x: -4,
    transition: { duration: 0.16, ease: MENU_EASE },
  },
  transition: { duration: 0.45, delay: 0.06, ease: MENU_EASE },
};

export function getMobileCollectionItemMotion(idx: number) {
  return {
    initial: { opacity: 0, x: 22 },
    animate: { opacity: 1, x: 0 },
    transition: {
      duration: 0.48,
      delay: 0.1 + idx * 0.03,
      ease: MENU_EASE,
    },
  };
}
