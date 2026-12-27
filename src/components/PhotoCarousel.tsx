"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface CarouselPhoto {
  src: string;
  alt: string;
  /** CSS object-position for the crop. */
  focus: string;
}

const HOLD_MS = 4000;
const MOVE_SECONDS = 0.9;
const EASE = [0.65, 0, 0.15, 1] as const;

/** Each photo behind the front one is this much smaller than the last. */
const STEP_SCALE = 0.8;
/** How far each right edge sticks out, as a share of the front photo's width. */
const EDGES = [0, 0.32, 0.576];

/** Where a photo sits, given how many places it is behind the front one. */
function pose(place: number, count: number) {
  if (place === count - 1) {
    // Just left the front: it slips away on top while the next one grows.
    return { x: "-6%", scale: 1, opacity: 0, zIndex: count + 1 };
  }
  const depth = Math.min(place, EDGES.length - 1);
  return {
    x: `${EDGES[depth] * 100}%`,
    scale: STEP_SCALE ** Math.min(place, EDGES.length),
    opacity: [1, 1, 0.5][place] ?? 0,
    zIndex: count - place,
  };
}

/** A stack of photos that deals the front one away every few seconds. */
export default function PhotoCarousel({ photos }: { photos: CarouselPhoto[] }) {
  const reduceMotion = useReducedMotion();
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = photos.length;

  // Restarts after every change, so a manual move gets the full hold too.
  useEffect(() => {
    if (paused || reduceMotion) return;
    const timer = setInterval(() => {
      if (!document.hidden) setFront((i) => (i + 1) % count);
    }, HOLD_MS);
    return () => clearInterval(timer);
  }, [front, paused, reduceMotion, count]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Photos"
      className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,black_90%,transparent)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[3/2] w-[63.4%]">
        {photos.map((photo, index) => {
          const place = (index - front + count) % count;
          const { zIndex, ...target } = pose(place, count);
          return (
            <motion.button
              key={photo.src}
              type="button"
              aria-label={
                place === 0
                  ? `${photo.alt}. Show the next photo`
                  : `Show photo: ${photo.alt}`
              }
              tabIndex={place < EDGES.length ? 0 : -1}
              aria-hidden={place >= EDGES.length}
              initial={false}
              animate={target}
              transition={{
                duration: reduceMotion ? 0 : MOVE_SECONDS,
                ease: EASE,
              }}
              style={{
                zIndex,
                transformOrigin: "right center",
                pointerEvents: place < EDGES.length ? "auto" : "none",
              }}
              className="absolute inset-0 overflow-hidden rounded-[4px] bg-[#F5F5F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-black/40"
              onClick={() => setFront(place === 0 ? (front + 1) % count : index)}
            >
              <img
                src={photo.src}
                alt=""
                draggable={false}
                className="h-full w-full object-cover"
                style={{ objectPosition: photo.focus }}
              />
              <span className="pointer-events-none absolute inset-0 rounded-[4px] border-[0.5px] border-black/10" />
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
