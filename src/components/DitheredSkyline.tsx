"use client";

import { useEffect, useRef } from "react";

/** The skyline SVG is drawn on a 660 x 42 grid of 4px blocks. */
const SKYLINE = "/home/toronto-silhouette.svg";
const SKYLINE_COLS = 660;
const SKYLINE_ROWS = 42;
const DOTS_PER_BLOCK = 2;
const DOT_PX = 2;
const ROWS = SKYLINE_ROWS * DOTS_PER_BLOCK;

const FRAME_MS = 1000 / 20;
/** Wave size and drift, in skyline blocks and blocks per second. */
const WAVE_BLOCKS = 34;
const DRIFT = 3.2;
const POINTER_RADIUS_BLOCKS = 26;

/** 8 x 8 ordered-dither thresholds, 0 to 1. */
const BAYER = (() => {
  let m = [[0]];
  while (m.length < 8) {
    const n = m.length;
    m = Array.from({ length: n * 2 }, (_, y) =>
      Array.from({ length: n * 2 }, (_, x) => {
        const offset = [
          [0, 2],
          [3, 1],
        ][y < n ? 0 : 1][x < n ? 0 : 1];
        return m[y % n][x % n] * 4 + offset;
      })
    );
  }
  return m.map((row) => row.map((v) => (v + 0.5) / 64));
})();

const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

function gradient(ix: number, iy: number, dx: number, dy: number) {
  let h = Math.imul(ix, 374761393) ^ Math.imul(iy, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  const angle = ((h ^ (h >>> 16)) & 255) * (Math.PI / 128);
  return Math.cos(angle) * dx + Math.sin(angle) * dy;
}

/** 2D Perlin noise, roughly -1 to 1. */
function noise(x: number, y: number) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const u = fade(fx);
  const top =
    gradient(ix, iy, fx, fy) * (1 - u) + gradient(ix + 1, iy, fx - 1, fy) * u;
  const bottom =
    gradient(ix, iy + 1, fx, fy - 1) * (1 - u) +
    gradient(ix + 1, iy + 1, fx - 1, fy - 1) * u;
  const v = fade(fy);
  return 1.5 * (top * (1 - v) + bottom * v);
}

function waves(x: number, y: number) {
  return (
    Math.abs(noise(x, y)) +
    0.3 * Math.abs(noise(x * 3, y * 3)) +
    0.09 * Math.abs(noise(x * 9, y * 9))
  );
}

/** Toronto skyline filled with drifting, dithered noise in the text colour. */
export default function DitheredSkyline({
  className = "",
}: {
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !wrapper || !ctx) return;

    const [red, green, blue] = (
      getComputedStyle(canvas).color.match(/[\d.]+/g) ?? ["0", "0", "0"]
    ).map(Number);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -1e4, y: -1e4 };
    let shape: Uint8ClampedArray | null = null;
    let image = ctx.createImageData(1, 1);
    let dot = DOT_PX;
    let frame = 0;
    let lastDraw = -Infinity;

    const draw = (ms: number) => {
      if (!shape) return;
      const cols = canvas.width;
      const { data } = image;
      data.fill(0);
      const drift = (ms / 1000) * (DRIFT / WAVE_BLOCKS);
      const box = canvas.getBoundingClientRect();
      const block = dot * DOTS_PER_BLOCK;
      const px = (pointer.x - box.left) / block;
      const py = (pointer.y - box.top) / block;
      // Centre the skyline, and repeat it on screens wider than it is.
      const start = Math.floor((SKYLINE_COLS - cols / DOTS_PER_BLOCK) / 2);

      for (let by = 0; by < SKYLINE_ROWS; by++) {
        for (let bx = 0; bx * DOTS_PER_BLOCK < cols; bx++) {
          const sx =
            (((bx + start) % SKYLINE_COLS) + SKYLINE_COLS) % SKYLINE_COLS;
          if (shape[(by * SKYLINE_COLS + sx) * 4 + 3] < 128) continue;

          const x = (bx + start) / WAVE_BLOCKS;
          const y = by / WAVE_BLOCKS;
          const warp = waves(x - drift, y - drift);
          let ink = 0.3 + 0.95 * waves(x + warp, y + warp);
          const near = 1 - Math.hypot(bx - px, by - py) / POINTER_RADIUS_BLOCKS;
          if (near > 0) ink -= 0.6 * fade(near);

          for (let j = 0; j < DOTS_PER_BLOCK; j++) {
            for (let i = 0; i < DOTS_PER_BLOCK; i++) {
              const cx = bx * DOTS_PER_BLOCK + i;
              const cy = by * DOTS_PER_BLOCK + j;
              if (cx >= cols || Math.max(ink, 0.16) < BAYER[cy % 8][cx % 8])
                continue;
              const at = (cy * cols + cx) * 4;
              data[at] = red;
              data[at + 1] = green;
              data[at + 2] = blue;
              data[at + 3] = 255;
            }
          }
        }
      }
      ctx.putImageData(image, 0, 0);
    };

    const resize = () => {
      // Whole device pixels per dot, so the pattern stays even at any zoom.
      const dpr = window.devicePixelRatio || 1;
      dot = Math.max(1, Math.round(DOT_PX * dpr)) / dpr;
      canvas.width = Math.ceil(wrapper.clientWidth / dot);
      canvas.height = ROWS;
      canvas.style.width = `${canvas.width * dot}px`;
      canvas.style.height = `${ROWS * dot}px`;
      image = ctx.createImageData(canvas.width, ROWS);
      draw(performance.now());
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - lastDraw < FRAME_MS - 4) return;
      // The footer waits behind the page, so only run near the end of it.
      const page = document.documentElement;
      const remaining = page.scrollHeight - window.scrollY - window.innerHeight;
      if (remaining > window.innerHeight) return;
      lastDraw = now;
      draw(now);
    };

    const updateMotion = () => {
      cancelAnimationFrame(frame);
      if (!reduceMotion.matches) frame = requestAnimationFrame(tick);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || reduceMotion.matches) return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const observer = new ResizeObserver(resize);
    const skyline = new Image();
    skyline.onload = () => {
      const source = document.createElement("canvas");
      source.width = SKYLINE_COLS;
      source.height = SKYLINE_ROWS;
      const sourceCtx = source.getContext("2d");
      if (!sourceCtx) return;
      sourceCtx.drawImage(skyline, 0, 0, SKYLINE_COLS, SKYLINE_ROWS);
      shape = sourceCtx.getImageData(0, 0, SKYLINE_COLS, SKYLINE_ROWS).data;
      observer.observe(wrapper);
      updateMotion();
    };
    skyline.src = SKYLINE;

    reduceMotion.addEventListener("change", updateMotion);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      skyline.onload = null;
      cancelAnimationFrame(frame);
      observer.disconnect();
      reduceMotion.removeEventListener("change", updateMotion);
      window.removeEventListener("pointermove", onPointerMove);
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
