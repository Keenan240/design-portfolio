"use client";

import { useEffect, useRef } from "react";
import { mountDither, waves } from "@/lib/dither";

/** The skyline SVG is drawn on a 660 x 42 grid of 4px blocks. */
const SKYLINE = "/home/toronto-silhouette.svg";
const SKYLINE_COLS = 660;
const SKYLINE_ROWS = 42;

/** Wave size and drift, in skyline blocks and blocks per second. */
const WAVE_BLOCKS = 34;
const DRIFT = 3.2;

/** Toronto skyline filled with drifting, dithered noise in the text colour. */
export default function DitheredSkyline({
  className = "",
}: {
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let unmount = () => {};

    const skyline = new Image();
    skyline.onload = () => {
      const source = document.createElement("canvas");
      source.width = SKYLINE_COLS;
      source.height = SKYLINE_ROWS;
      const sourceCtx = source.getContext("2d");
      if (!sourceCtx) return;
      sourceCtx.drawImage(skyline, 0, 0, SKYLINE_COLS, SKYLINE_ROWS);
      const shape = sourceCtx.getImageData(0, 0, SKYLINE_COLS, SKYLINE_ROWS)
        .data;

      unmount = mountDither(canvas, {
        blocksHigh: SKYLINE_ROWS,
        floor: 0.16,
        ink: (bx, by, seconds, blocksWide) => {
          // Centre the skyline, and repeat it on screens wider than it is.
          const col = bx + Math.floor((SKYLINE_COLS - blocksWide) / 2);
          const sx = ((col % SKYLINE_COLS) + SKYLINE_COLS) % SKYLINE_COLS;
          if (shape[(by * SKYLINE_COLS + sx) * 4 + 3] < 128) return 0;
          const x = col / WAVE_BLOCKS;
          const y = by / WAVE_BLOCKS;
          const drift = (seconds * DRIFT) / WAVE_BLOCKS;
          const warp = waves(x - drift, y - drift);
          return 0.3 + 0.95 * waves(x + warp, y + warp);
        },
        // The footer waits behind the page, so only run near the end of it.
        isVisible: () =>
          document.documentElement.scrollHeight -
            window.scrollY -
            window.innerHeight <=
          window.innerHeight,
      });
    };
    skyline.src = SKYLINE;

    return () => {
      skyline.onload = null;
      unmount();
    };
  }, []);

  return (
    <div
      role="img"
      aria-label="Pixel skyline of Toronto"
      className={`relative h-[168px] overflow-hidden ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="absolute bottom-0 left-0 max-w-none [image-rendering:pixelated]"
      />
    </div>
  );
}
