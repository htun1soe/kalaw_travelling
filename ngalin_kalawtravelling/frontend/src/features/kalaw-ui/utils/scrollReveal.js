const spring = {
  type: "spring",
  stiffness: 100,
  damping: 16,
  mass: 0.75,
  restDelta: 0.005,
  duration: 0.3,
};

const clear = { opacity: 1, filter: "blur(0px)" };

export const blurRevealVariants = {
  hidden: { opacity: 0, filter: "blur(10px)" },
  visible: (delay = 0) => ({
    ...clear,
    transition: delay ? { ...spring, delay } : spring,
  }),
  focused: { ...clear, transition: { duration: 0 } },
};

export const revealOnScroll = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true },
  variants: blurRevealVariants,
};
