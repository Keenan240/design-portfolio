"use client";

import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/** Blurred and clear until the media has loaded, then it sharpens in. */
export const mediaFadeClass = (loaded: boolean) =>
  `transition-[opacity,filter] duration-1000 motion-reduce:transition-none ${
    loaded ? "" : "opacity-0 blur-[6px]"
  }`;

/** An image that sharpens in once it has loaded instead of popping in. */
export default function FadeImage({
  className = "",
  alt = "",
  ...props
}: ImgHTMLAttributes<HTMLImageElement>) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  // A cached image can finish before React attaches onLoad.
  useEffect(() => {
    if (ref.current?.complete) setLoaded(true);
  }, []);

  return (
    <img
      ref={ref}
      alt={alt}
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(true)}
      className={`${className} ${mediaFadeClass(loaded)}`}
      {...props}
    />
  );
}
