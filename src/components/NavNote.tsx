"use client";

import { Nanum_Pen_Script } from "next/font/google";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const handwriting = Nanum_Pen_Script({ weight: "400", subsets: ["latin"] });

interface Note {
  text: string;
  /** Hand-drawn arrow on a 48 x 40 canvas that starts at the link's right edge. */
  shaft: string;
  head: string;
  /** Offset of the arrow and the text from the link's top right corner. */
  arrowTop: number;
  textTop: number;
  tilt: number;
}

const NOTES: Record<string, Note> = {
  // Swoops down from above.
  "/": {
    text: "what i’m proud of",
    shaft: "M44 8C31 4 14 9 7 27",
    head: "M4 17.5C4.8 21 5.8 24.5 6.8 27.5C9.5 25.6 12.5 24 16 23",
    arrowTop: -20,
    textTop: -23,
    tilt: -4,
  },
  // Loops once on its way in.
  "/side-stuff": {
    text: "what i’m workin’ on",
    shaft: "M45 22C36 27 25 24 25 16.5C25 10 34 10.5 33 17.5C31.5 26 17 25 6 19",
    head: "M13 13C10.5 15 8 17 5.5 18.8C8.5 21 11 23.5 13 26.5",
    arrowTop: -9,
    textTop: 1,
    tilt: 2,
  },
  // Curls up from below.
  "/about": {
    text: "see what i’ve done",
    shaft: "M44 32C28 36 12 29 7 12",
    head: "M3.5 21.5C4.3 18 5.4 14.8 6.8 11.5C9.6 13.6 12.8 15.4 16.5 16.5",
    arrowTop: 0,
    textTop: 20,
    tilt: 3,
  },
};

/** Handwritten aside that points at a nav link while hovered, where it fits. */
export default function NavNote({ href, show }: { href: string; show: boolean }) {
  const reduceMotion = useReducedMotion();
  const note = NOTES[href];
  if (!note) return null;

  const stroke = (delay: number, duration: number) => ({
    initial: reduceMotion ? false : { pathLength: 0, opacity: 0 },
    animate: { pathLength: 1, opacity: 1 },
    transition: {
      pathLength: { delay, duration, ease: "easeInOut" },
      opacity: { delay, duration: 0.01 },
    },
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.span
          aria-hidden
          className="pointer-events-none absolute left-full top-0 hidden text-ink min-[1200px]:block"
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <svg
            width="48"
            height="40"
            viewBox="0 0 48 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="absolute left-[3px] max-w-none"
            style={{ top: note.arrowTop }}
          >
            {/* Drawn from the words to the link, then the head. */}
            <motion.path d={note.shaft} {...stroke(0.12, 0.3)} />
            <motion.path d={note.head} {...stroke(0.4, 0.16)} />
          </svg>
          <motion.span
            className={`${handwriting.className} absolute left-[54px] whitespace-nowrap text-[21px] leading-5`}
            style={{ top: note.textTop, rotate: note.tilt, originX: 0 }}
            initial={
              reduceMotion
                ? false
                : { opacity: 0, clipPath: "inset(-20% 100% -20% 0%)" }
            }
            animate={{ opacity: 1, clipPath: "inset(-20% -5% -20% 0%)" }}
            transition={{ duration: 0.38, ease: "easeOut" }}
          >
            {note.text}
          </motion.span>
        </motion.span>
      )}
    </AnimatePresence>
  );
}
