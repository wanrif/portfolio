export const POP_EASE = [0.2, 0, 0, 1] as const;

export const coverPrintMotion = (delay = 0, reduced = false) =>
  reduced
    ? {}
    : {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: {
          duration: 0.28,
          delay,
          ease: POP_EASE,
        },
      };

export const speechBubbleMotion = (delay = 0.14, reduced = false) =>
  reduced
    ? {}
    : {
        initial: { opacity: 0, scale: 0.95, y: 10 },
        animate: { opacity: 1, scale: 1, y: 0 },
        transition: {
          type: 'spring' as const,
          stiffness: 420,
          damping: 26,
          delay,
        },
      };

export const stickerPopMotion = (delay = 0.18, tilt = -2, reduced = false) =>
  reduced
    ? {}
    : {
        initial: { opacity: 0, scale: 0.72, rotate: tilt - 6 },
        animate: { opacity: 1, scale: 1, rotate: tilt },
        transition: {
          type: 'spring' as const,
          stiffness: 480,
          damping: 20,
          delay,
        },
      };

export const stickerInViewMotion = (delay = 0.08, tilt = 0, reduced = false) =>
  reduced
    ? {}
    : {
        initial: { opacity: 0, scale: 0.82, rotate: tilt - 4 },
        whileInView: { opacity: 1, scale: 1, rotate: tilt },
        viewport: { once: true, amount: 0.2 },
        transition: {
          type: 'spring' as const,
          stiffness: 460,
          damping: 22,
          delay,
        },
      };

export const panelRevealMotion = (index = 0, reduced = false) =>
  reduced
    ? {}
    : {
        initial: { opacity: 0, y: 18, scale: 0.98 },
        whileInView: { opacity: 1, y: 0, scale: 1 },
        viewport: { once: true, amount: 0.12 },
        transition: {
          duration: 0.3,
          delay: Math.min(index * 0.07, 0.28),
          ease: POP_EASE,
        },
      };

export const modalPopMotion = (reduced = false) =>
  reduced
    ? {}
    : {
        initial: { opacity: 0, y: 14, scale: 0.96 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: 10, scale: 0.97 },
        transition: {
          type: 'spring' as const,
          stiffness: 440,
          damping: 30,
        },
      };

export const modalPanelMotion = (index = 0, reduced = false) =>
  reduced
    ? {}
    : {
        initial: { opacity: 0, y: 10, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: {
          duration: 0.22,
          delay: 0.06 + index * 0.055,
          ease: POP_EASE,
        },
      };
