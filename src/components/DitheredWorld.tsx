"use client";

import { useEffect, useRef } from "react";
import { travels } from "@/data/travels";
import { mountDither, waves } from "@/lib/dither";
import { projectToMap, WORLD_ASPECT } from "@/lib/world-projection";

const LAND = "/about/world-land.png";

/** Wave size and drift, in blocks and blocks per second. */
const WAVE_BLOCKS = 34;
const DRIFT = 3.2;

/** Tone per block: sea and visited places are 0, their outlines 1. */
const LAND_TONE = 0.5;

/** Shrinks the land to one value per block and cuts out the visited places. */
function mapTones(land: HTMLImageElement, cols: number, rows: number) {
  const source = document.createElement("canvas");
  source.width = cols;
  source.height = rows;
  const ctx = source.getContext("2d", { willReadFrequently: true });
  const tones = new Float32Array(cols * rows);
  if (!ctx) return tones;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(land, 0, 0, cols, rows);
  const { data } = ctx.getImageData(0, 0, cols, rows);
  for (let i = 0; i < tones.length; i++) {
    tones[i] = data[i * 4 + 3] > 110 ? LAND_TONE : 0;
  }

  const hole = Math.max(1.5, Math.min(2.6, cols / 88));
  for (const { lat, lng } of travels) {
    const { x, y } = projectToMap(lat, lng);
    const cx = Math.floor(x * cols);
    const cy = Math.floor(y * rows);
    const reach = Math.ceil(hole) + 1;
    for (let by = cy - reach; by <= cy + reach; by++) {
      for (let bx = cx - reach; bx <= cx + reach; bx++) {
        if (bx < 0 || by < 0 || bx >= cols || by >= rows) continue;
        const distance = Math.hypot(bx - cx, by - cy);
        // The outline keeps places on a coast from melting into the sea.
        if (distance <= hole) tones[by * cols + bx] = 0;
        else if (distance <= hole + 1) tones[by * cols + bx] = 1;
      }
    }
  }
  return tones;
}

/** World map in drifting, dithered noise, with visited places left blank. */
export default function DitheredWorld() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let unmount = () => {};

    const land = new Image();
    land.onload = () => {
      let tones = new Float32Array();
      let cols = 0;
      let rows = 0;

      unmount = mountDither(canvas, {
        ink: (bx, by, seconds, blocksWide) => {
          const wide = Math.ceil(blocksWide);
          if (wide !== cols) {
            cols = wide;
            rows = Math.round(cols / WORLD_ASPECT);
            tones = mapTones(land, cols, rows);
          }
          const tone = by < rows ? tones[by * cols + bx] : 0;
          if (tone !== LAND_TONE) return tone * 2;
          const x = bx / WAVE_BLOCKS;
          const y = by / WAVE_BLOCKS;
          const drift = (seconds * DRIFT) / WAVE_BLOCKS;
          const warp = waves(x - drift, y - drift);
          return 0.22 + 0.7 * waves(x + warp, y + warp);
        },
        floor: 0.16,
        isVisible: () => {
          const box = canvas.getBoundingClientRect();
          return box.bottom > 0 && box.top < window.innerHeight;
        },
      });
    };
    land.src = LAND;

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
