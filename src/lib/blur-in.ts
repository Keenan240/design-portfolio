import type { CSSProperties } from "react";

const STEP_MS = 60;
/** Later steps share a delay, so a long gallery doesn't keep visitors waiting. */
const MAX_STEP = 12;

/** Place in the page's entrance: pair with the `blur-in` class. */
export function blurInStep(step: number): CSSProperties {
  return {
    "--blur-in-delay": `${Math.min(step, MAX_STEP) * STEP_MS}ms`,
  } as CSSProperties;
}

/** First step for page content, once the name and links have started. */
export const CONTENT_STEP = 3;
