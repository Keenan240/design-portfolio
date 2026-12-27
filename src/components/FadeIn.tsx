"use client";

import { motion, HTMLMotionProps, useReducedMotion } from "framer-motion";

const smoothEase = [0.25, 1, 0.5, 1] as const;

/** Blur fade for content further down, played once as it scrolls into view. */
export default function FadeIn({ children, ...props }: HTMLMotionProps<"div">) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, filter: "blur(10px)" }}
      whileInView={{
        opacity: 1,
        filter: "blur(0px)",
        transitionEnd: { filter: "none" },
      }}
      viewport={{ once: true, margin: "-80px 0px -12% 0px" }}
      transition={{ duration: reduceMotion ? 0 : 1.15, ease: smoothEase }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
