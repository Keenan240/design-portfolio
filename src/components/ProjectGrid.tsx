"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { createPortal } from "react-dom";
import { IBM_Plex_Mono } from "next/font/google";
import { motion, useMotionValue } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import { homeProjects, type HomeProject } from "@/data/home-projects";

const EDGE_GAP = 8;
const PILL_PADDING = 16;

const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: "500" });

// useLayoutEffect warns during server rendering.
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function ProjectGrid() {
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  /** Stays set while the pill closes so its text doesn't vanish mid-morph. */
  const [pill, setPill] = useState<HomeProject["pill"]>(homeProjects[0].pill);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => setMounted(true), []);

  /** Centre the pill exactly on the cursor, with no easing, but keep it inside the viewport. */
  function moveTo(clientX: number, clientY: number) {
    pointer.current = { x: clientX, y: clientY };
    const half = (labelRef.current?.offsetWidth ?? 0) / 2 + PILL_PADDING;
    const max = window.innerWidth - half - EDGE_GAP;
    x.set(Math.max(half + EDGE_GAP, Math.min(max, clientX)));
    y.set(clientY);
  }

  const follow = (event: PointerEvent) => moveTo(event.clientX, event.clientY);

  // The next project's text can be wider, so clamp again once it has rendered.
  useIsomorphicLayoutEffect(() => {
    if (open) moveTo(pointer.current.x, pointer.current.y);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pill, open]);

  function show(event: PointerEvent, next: HomeProject["pill"]) {
    // Touch and pen have no cursor to replace.
    if (event.pointerType !== "mouse") return;
    follow(event);
    setPill(next);
    setOpen(true);
  }

  const hide = () => setOpen(false);

  return (
    <>
      {/* Floats let each card sit right under the one above it in its column
          while the markup stays in reading order for phones and keyboards. */}
      <section aria-label="Projects" className="-mb-14 flow-root md:-mb-8">
        {homeProjects.map((item) => (
          <div
            key={item.project.id}
            className={`mb-14 md:mb-8 lg:w-[calc(50%-8px)] ${
              item.column === "left"
                ? "lg:float-left lg:clear-left"
                : "lg:float-right lg:clear-right"
            } ${open ? "[&_*]:cursor-none" : ""}`}
          >
            <ProjectCard
              item={item}
              onPointerEnter={(event) => show(event, item.pill)}
              onPointerMove={follow}
              onPointerLeave={hide}
              onClick={hide}
            />
          </div>
        ))}
      </section>

      {mounted &&
        createPortal(
          <motion.div
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-50"
            style={{ x, y }}
          >
            {/* A dot at the cursor that widens into the pill. */}
            <div
              className={`grid w-max -translate-x-1/2 -translate-y-1/2 items-center overflow-hidden rounded-full duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                open
                  ? "h-9 grid-cols-[1fr] px-4 opacity-100"
                  : "h-3 grid-cols-[0fr] px-1.5 opacity-0"
              }`}
              style={{
                backgroundColor: pill.background,
                color: pill.color,
                transitionProperty:
                  "grid-template-columns, height, padding, opacity, background-color",
              }}
            >
              <span className="flex min-w-0 justify-center overflow-hidden">
                <span
                  ref={labelRef}
                  className={`${mono.className} shrink-0 whitespace-nowrap text-[12px] uppercase leading-5`}
                >
                  {pill.text}
                </span>
              </span>
            </div>
          </motion.div>,
          document.body,
        )}
    </>
  );
}
