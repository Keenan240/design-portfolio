"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type WheelEvent,
} from "react";
import { useReducedMotion } from "framer-motion";

export interface CarouselPhoto {
  src: string;
  alt: string;
  /** CSS object-position for the crop. */
  focus: string;
}

const HOLD_MS = 3400;
const MOVE = "720ms cubic-bezier(0.16, 1, 0.3, 1)";

/** The visible stack, front to back. `edge` is how far the right edge sticks
    out past the front photo's, as a share of its width. */
const STACK = [
  { scale: 1, edge: 0, opacity: 1 },
  { scale: 0.8, edge: 0.32, opacity: 1 },
  { scale: 0.64, edge: 0.576, opacity: 0.6 },
];
/** Where photos wait out of sight, behind the last visible one. */
const PARKED = { scale: 0.512, edge: 0.576, opacity: 0 };

/** Sideways travel that counts as one swipe, on a trackpad and on touch. */
const WHEEL_STEP = 120;
const TOUCH_STEP = 40;

/** Style for a photo, given how many places it is behind the front one. */
function pose(place: number, count: number): CSSProperties {
  if (place === count - 1) {
    // Just left the front: it slides out to the left, over everything else.
    return {
      transform: "translateX(calc(-100% - var(--ramp)))",
      zIndex: count + 1,
      transition: `transform ${MOVE}, opacity ${MOVE}`,
    };
  }
  const parked = place >= STACK.length;
  const { scale, edge, opacity } = parked ? PARKED : STACK[place];
  return {
    transform: `translateX(${edge * 100}%) scale(${scale})`,
    opacity,
    zIndex: count - place,
    transition: parked ? "none" : `transform ${MOVE}, opacity ${MOVE}`,
  };
}

/**
 * A stack of photos. The front one slides off to the left every few seconds,
 * on click, on a sideways swipe, or with the arrow keys. Hovering pauses it.
 */
export default function PhotoCarousel({ photos }: { photos: CarouselPhoto[] }) {
  const reduceMotion = useReducedMotion();
  const [front, setFront] = useState(0);
  const [paused, setPaused] = useState(false);
  const wheel = useRef({ travel: 0, done: false, timer: 0 });
  const touchX = useRef<number | null>(null);
  const count = photos.length;

  const step = useCallback(
    (by: 1 | -1) => setFront((i) => (i + by + count) % count),
    [count]
  );

  useEffect(() => {
    if (paused || reduceMotion) return;
    // `front` is a dependency so a manual move gets a full hold too.
    const timer = window.setInterval(() => {
      if (!document.hidden) step(1);
    }, HOLD_MS);
    return () => window.clearInterval(timer);
  }, [front, paused, reduceMotion, step]);

  useEffect(() => {
    const state = wheel.current;
    return () => window.clearTimeout(state.timer);
  }, []);

  function onWheel(event: WheelEvent) {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    const state = wheel.current;
    window.clearTimeout(state.timer);
    // One swipe moves one photo, however long its momentum lasts.
    state.timer = window.setTimeout(() => {
      state.travel = 0;
      state.done = false;
    }, 180);
    if (state.done) return;
    state.travel += event.deltaX;
    if (Math.abs(state.travel) < WHEEL_STEP) return;
    step(state.travel > 0 ? 1 : -1);
    state.done = true;
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Photos"
      tabIndex={0}
      className="relative w-full cursor-pointer touch-pan-y select-none rounded-[4px] [--ramp:16px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20 focus-visible:ring-offset-4 lg:[--ramp:72px]"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setPaused(true);
      }}
      onPointerLeave={() => setPaused(false)}
      onFocus={(event) => {
        // A click also focuses, and must not stop the photos for good.
        if (event.currentTarget.matches(":focus-visible")) setPaused(true);
      }}
      onBlur={() => setPaused(false)}
      onClick={() => step(1)}
      onKeyDown={onKeyDown}
      onWheel={onWheel}
      onTouchStart={(event) => {
        touchX.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchX.current === null) return;
        const moved = event.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(moved) >= TOUCH_STEP) step(moved < 0 ? 1 : -1);
      }}
    >
      {/* Starts left of the column, so the leaving photo fades out there. */}
      <div className="-ml-[var(--ramp)] overflow-hidden pl-[var(--ramp)] [mask-image:linear-gradient(to_right,transparent,black_var(--ramp),black_calc(100%-40px),transparent)]">
        <div className="relative aspect-[3/2] w-[63.4%]">
          {photos.map((photo, index) => {
            const place = (index - front + count) % count;
            return (
              <div
                key={photo.src}
                aria-hidden={place !== 0}
                className="absolute inset-0 origin-right overflow-hidden rounded-[4px] bg-[#F5F5F5] motion-reduce:!transition-none"
                style={pose(place, count)}
              >
                <img
                  src={photo.src}
                  alt={place === 0 ? photo.alt : ""}
                  draggable={false}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: photo.focus }}
                />
                <span className="pointer-events-none absolute inset-0 rounded-[4px] border-[0.5px] border-black/10" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
