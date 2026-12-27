"use client";

import { useEffect, useRef } from "react";
import { BLOCK_PX, mountDither, waves } from "@/lib/dither";

/** Matches the container in PortfolioShell. */
const CONTAINER_PX = 1264;
const PADDING_PX = 48;
/** Where the first line of text starts, which the left corner stays clear of. */
const TEXT_TOP_PX = 56;

const DRIFT = 0.16;

type Side = "left" | "right";

/** How far the corner reaches along the top and down the side, in blocks. */
function reach(side: Side) {
  const viewport = document.documentElement.clientWidth;
  if (viewport < 768) {
    return side === "left" ? null : { across: 34, down: 44, textLeft: 0 };
  }
  const textLeft = Math.max(0, (viewport - CONTAINER_PX) / 2) + PADDING_PX;
  const down = Math.min(440, Math.max(150, textLeft * 3));
  const across = textLeft / (1 - TEXT_TOP_PX / down);
  const scale = side === "right" ? 1.2 : 1;
  return {
    across: (across * scale) / BLOCK_PX,
    down: (down * scale) / BLOCK_PX,
    textLeft: textLeft / BLOCK_PX,
  };
}

function Corner({ side }: { side: Side }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let size = reach(side);
    const measure = () => {
      size = reach(side);
    };
    window.addEventListener("resize", measure);

    const unmount = mountDither(canvas, {
      ink: (bx, by, seconds, blocksWide) => {
        if (!size) return 0;
        const x = side === "left" ? bx : blocksWide - 1 - bx;
        // 0 in the corner, 1 along the diagonal between the two reaches.
        const distance = x / size.across + by / size.down;
        if (distance > 1.2) return 0;
        // Noise stretched along the diagonal gives slanted streaks.
        const along = (x - by) / 70 + (side === "left" ? 0 : 40);
        const outward = (x + by) / 22 - seconds * DRIFT;
        const streaks = waves(along + 0.4 * waves(along, outward), outward);
        let share = (1 - distance) * 0.75 + (streaks - 0.42) * 0.9;
        // Thin out past the diagonal, and before reaching the text.
        share -= Math.max(0, distance - 0.85) * 1.6;
        if (side === "left")
          share -=
            Math.max(0, (x - size.textLeft) / 8 + 1.6) *
            Math.min(1, Math.max(0, by / 6 - 1));
        return share;
      },
      isVisible: () => window.scrollY < canvas.clientHeight,
    });
    return () => {
      window.removeEventListener("resize", measure);
      unmount();
    };
  }, [side]);

  return (
    <div
      className={`absolute top-0 h-[640px] w-1/2 max-w-[620px] overflow-hidden ${
        side === "left" ? "left-0" : "right-0"
      }`}
    >
      <canvas
        ref={canvasRef}
        className="absolute left-0 top-0 max-w-none [image-rendering:pixelated]"
      />
    </div>
  );
}

/**
 * Diagonal dithered texture in the two top corners. It scrolls away with the
 * page and fades as it goes, so it is never on screen with the skyline.
 */
export default function DitheredCorners() {
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const page = document.documentElement;
      const scrollable = page.scrollHeight - window.innerHeight;
      const fadeOver = Math.max(1, Math.min(320, scrollable * 0.4));
      if (layerRef.current)
        layerRef.current.style.opacity = String(
          Math.max(0, 1 - window.scrollY / fadeOver)
        );
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      ref={layerRef}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 text-ink"
    >
      <Corner side="left" />
      <Corner side="right" />
    </div>
  );
}
