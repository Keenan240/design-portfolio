/** Ordered-dither animation on a small canvas, one canvas pixel per dot. */

const DOT_PX = 2;
/** Tone is sampled once per block of 2 x 2 dots. */
export const DOTS_PER_BLOCK = 2;
export const BLOCK_PX = DOT_PX * DOTS_PER_BLOCK;

const FRAME_MS = 1000 / 20;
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

export const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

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

/** Layered noise, mostly 0 to 1. */
export function waves(x: number, y: number) {
  return (
    Math.abs(noise(x, y)) +
    0.3 * Math.abs(noise(x * 3, y * 3)) +
    0.09 * Math.abs(noise(x * 9, y * 9))
  );
}

export type Rgb = readonly [red: number, green: number, blue: number];

interface DitherOptions {
  /** Share of dots to fill in a block, 0 to 1. Zero or less leaves it empty. */
  ink: (bx: number, by: number, seconds: number, blocksWide: number) => number;
  /** Dot colour for a block, where it differs from the text colour. */
  tint?: (bx: number, by: number) => Rgb | undefined;
  /** Whether the dots thin out around the mouse. Defaults to true. */
  followMouse?: boolean;
  /** Lowest share left in filled blocks when the pointer thins them out. */
  floor?: number;
  /** Fixed height in blocks. Defaults to the parent's height. */
  blocksHigh?: number;
  /** Whether the canvas can be seen, checked before each frame. */
  isVisible: () => boolean;
}

/**
 * Fills the canvas's parent with animated dither in the canvas's text colour.
 * Returns a cleanup function.
 */
export function mountDither(
  canvas: HTMLCanvasElement,
  { ink, tint, followMouse = true, floor = 0, blocksHigh, isVisible }: DitherOptions
) {
  const wrapper = canvas.parentElement;
  const ctx = canvas.getContext("2d");
  if (!wrapper || !ctx) return () => {};

  const textColor = (
    getComputedStyle(canvas).color.match(/[\d.]+/g) ?? ["0", "0", "0"]
  ).map(Number) as unknown as Rgb;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: -1e4, y: -1e4 };
  let image = ctx.createImageData(1, 1);
  let dot = DOT_PX;
  let frame = 0;
  let lastDraw = -Infinity;

  const draw = (ms: number) => {
    const { width: cols, height: rows } = canvas;
    const { data } = image;
    data.fill(0);
    const box = canvas.getBoundingClientRect();
    const block = dot * DOTS_PER_BLOCK;
    const px = (pointer.x - box.left) / block;
    const py = (pointer.y - box.top) / block;
    const blocksWide = cols / DOTS_PER_BLOCK;

    for (let by = 0; by * DOTS_PER_BLOCK < rows; by++) {
      for (let bx = 0; bx < blocksWide; bx++) {
        let share = ink(bx, by, ms / 1000, blocksWide);
        if (share <= 0) continue;
        const near = 1 - Math.hypot(bx - px, by - py) / POINTER_RADIUS_BLOCKS;
        if (near > 0) share -= 0.6 * fade(near);
        share = Math.max(share, floor);
        const [red, green, blue] = tint?.(bx, by) ?? textColor;

        for (let j = 0; j < DOTS_PER_BLOCK; j++) {
          for (let i = 0; i < DOTS_PER_BLOCK; i++) {
            const cx = bx * DOTS_PER_BLOCK + i;
            const cy = by * DOTS_PER_BLOCK + j;
            if (cx >= cols || cy >= rows || share < BAYER[cy % 8][cx % 8])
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
    canvas.width = Math.max(1, Math.ceil(wrapper.clientWidth / dot));
    canvas.height = blocksHigh
      ? blocksHigh * DOTS_PER_BLOCK
      : Math.max(1, Math.ceil(wrapper.clientHeight / dot));
    canvas.style.width = `${canvas.width * dot}px`;
    canvas.style.height = `${canvas.height * dot}px`;
    image = ctx.createImageData(canvas.width, canvas.height);
    draw(performance.now());
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (now - lastDraw < FRAME_MS - 4 || !isVisible()) return;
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
  observer.observe(wrapper);
  updateMotion();
  reduceMotion.addEventListener("change", updateMotion);
  if (followMouse) {
    window.addEventListener("pointermove", onPointerMove, { passive: true });
  }
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    reduceMotion.removeEventListener("change", updateMotion);
    window.removeEventListener("pointermove", onPointerMove);
  };
}
