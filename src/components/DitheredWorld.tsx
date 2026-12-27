"use client";

import { useEffect, useRef } from "react";
import { travels } from "@/data/travels";
import { mountDither, waves, type Rgb } from "@/lib/dither";
import { projectToMap, WORLD_ASPECT } from "@/lib/world-projection";

const LAND_IMAGE = "/about/world-land.png";

/** Wave size and drift, in blocks and blocks per second. */
const WAVE_BLOCKS = 34;
const DRIFT = 3.2;

/** Muted colours for the visited places, in the order of `travels`. */
const PLACE_COLORS: Rgb[] = [
  [178, 112, 98], // clay
  [98, 131, 158], // slate blue
  [188, 148, 82], // ochre
  [142, 115, 156], // mauve
  [112, 142, 104], // sage
  [184, 124, 74], // terracotta
];

const SEA = 0;
const LAND = 1;
/** Blocks from here up belong to the visited place at `value - PLACE`. */
const PLACE = 2;

/** Shrinks the land to one value per block and marks the visited places. */
function mapBlocks(land: HTMLImageElement, cols: number, rows: number) {
  const source = document.createElement("canvas");
  source.width = cols;
  source.height = rows;
  const ctx = source.getContext("2d", { willReadFrequently: true });
  const blocks = new Uint8Array(cols * rows);
  if (!ctx) return blocks;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(land, 0, 0, cols, rows);
  const { data } = ctx.getImageData(0, 0, cols, rows);
  for (let i = 0; i < blocks.length; i++) {
    blocks[i] = data[i * 4 + 3] > 110 ? LAND : SEA;
  }

  const radius = Math.max(2.3, Math.min(5, cols / 46));
  const places = travels.map(({ lat, lng }) => {
    const { x, y } = projectToMap(lat, lng);
    return { x: Math.floor(x * cols), y: Math.floor(y * rows) };
  });
  // Colour the land around each place, split halfway where two are close.
  for (let by = 0; by < rows; by++) {
    for (let bx = 0; bx < cols; bx++) {
      if (blocks[by * cols + bx] !== LAND) continue;
      let nearest = radius;
      places.forEach((place, index) => {
        const distance = Math.hypot(bx - place.x, by - place.y);
        if (distance > nearest) return;
        nearest = distance;
        blocks[by * cols + bx] = PLACE + index;
      });
    }
  }
  // Small islands can round down to sea, so always mark the place itself.
  places.forEach((place, index) => {
    blocks[place.y * cols + place.x] = PLACE + index;
  });
  return blocks;
}

/** World map in drifting, dithered noise, with visited places in colour. */
export default function DitheredWorld() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let unmount = () => {};

    const land = new Image();
    land.onload = () => {
      let blocks = new Uint8Array();
      let cols = 0;
      let rows = 0;

      unmount = mountDither(canvas, {
        ink: (bx, by, seconds, blocksWide) => {
          const wide = Math.ceil(blocksWide);
          if (wide !== cols) {
            cols = wide;
            rows = Math.round(cols / WORLD_ASPECT);
            blocks = mapBlocks(land, cols, rows);
          }
          const block = by < rows ? blocks[by * cols + bx] : SEA;
          if (block === SEA) return 0;
          const x = bx / WAVE_BLOCKS;
          const y = by / WAVE_BLOCKS;
          const drift = (seconds * DRIFT) / WAVE_BLOCKS;
          const warp = waves(x - drift, y - drift);
          const tone = 0.7 * waves(x + warp, y + warp);
          // Places are denser, so their colour reads against the land.
          return (block === LAND ? 0.22 : 0.5) + tone;
        },
        tint: (bx, by) => {
          const place = blocks[by * cols + bx] - PLACE;
          return place >= 0
            ? PLACE_COLORS[place % PLACE_COLORS.length]
            : undefined;
        },
        followMouse: false,
        isVisible: () => {
          const box = canvas.getBoundingClientRect();
          return box.bottom > 0 && box.top < window.innerHeight;
        },
      });
    };
    land.src = LAND_IMAGE;

    return () => {
      land.onload = null;
      unmount();
    };
  }, []);

  return (
    <div
      role="img"
      aria-label="Pixel map of the world"
      className="relative w-full overflow-hidden text-ink"
      style={{ aspectRatio: WORLD_ASPECT }}
    >
      <canvas
        ref={canvasRef}
        className="absolute left-0 top-0 max-w-none [image-rendering:pixelated]"
      />
    </div>
  );
}
