export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];
export const EXPO_EASE = [0.16, 1, 0.3, 1];

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const modalBackdropVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.22, ease: "easeIn" },
  },
};

export const modalPanelVariant = {
  hidden: { opacity: 0, y: 36, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: EXPO_EASE },
  },
  exit: {
    opacity: 0,
    y: 20,
    scale: 0.98,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

export const pageTransitionVariant = {
  initial: { opacity: 0, y: 18 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EDITORIAL_EASE },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.28, ease: "easeIn" },
  },
};
