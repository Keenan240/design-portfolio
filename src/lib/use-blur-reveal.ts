import { useReducedMotion } from "framer-motion";

/** A little quicker than the home page's 1.15s, so it never holds up reading. */
const DURATION = 0.8;
const ease = [0.25, 1, 0.5, 1] as const;

/**
 * The home page's blur fade for case studies. Pass `hidden` as a motion element's
 * `initial`, and `shown(delay)` as its `animate` or `whileInView`.
 */
export function useBlurReveal() {
  const reduceMotion = useReducedMotion();

  return {
    hidden: { opacity: 0, filter: "blur(10px)" },
    // The transition lives on the target so hover effects keep their own timing.
    shown: (delay = 0) => ({
      opacity: 1,
      filter: "blur(0px)",
      transition: reduceMotion ? { duration: 0 } : { duration: DURATION, delay, ease },
      transitionEnd: { filter: "none" },
    }),
  };
}
