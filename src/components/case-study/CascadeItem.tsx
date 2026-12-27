"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { useBlurReveal } from "@/lib/use-blur-reveal";

/** Staggered blur fade for cards / blocks inside case study sections. */
export default function CascadeItem({
  children,
  index = 0,
  className = "",
}: {
  children: ReactNode;
  index?: number;
  className?: string;
}) {
  const reveal = useBlurReveal();

  return (
    <motion.div
      initial={reveal.hidden}
      whileInView={reveal.shown(index * 0.08)}
      viewport={{ once: true, margin: "-60px 0px" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
