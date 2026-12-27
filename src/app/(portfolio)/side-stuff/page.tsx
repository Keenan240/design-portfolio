"use client";

import FadeImage from "@/components/FadeImage";
import { useTheme } from "@/lib/theme";
import { sideStuffItems } from "@/data/side-stuff";
import { blurInStep, CONTENT_STEP } from "@/lib/blur-in";

/** Roughly one column, so the columns come in side by side from the top. */
const ITEMS_PER_COLUMN = Math.ceil(sideStuffItems.length / 3);

export default function SideStuffPage() {
  const { isDark } = useTheme();

  return (
    <section className="font-medium">
      <h2
        className={`blur-in text-[20px] leading-[26px] ${
          isDark ? "text-white" : "text-ink"
        }`}
        style={blurInStep(CONTENT_STEP)}
      >
        Designed and captured by me
      </h2>
      <p
        className={`blur-in mt-1 text-balance text-[14px] leading-5 ${
          isDark ? "text-[#8A8A8A]" : "text-[#A0A0A0]"
        }`}
        style={blurInStep(CONTENT_STEP + 1)}
      >
        Photos have been my full time side hobby since I was 8
      </p>

      <div className="mt-10 columns-2 gap-3 lg:columns-3 lg:gap-4">
        {sideStuffItems.map((item, index) => (
          <FadeImage
            key={item.src}
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            className={`blur-in mb-3 block h-auto w-full break-inside-avoid border lg:mb-4 ${
              isDark ? "border-white/20" : "border-black/20"
            }`}
            style={blurInStep(CONTENT_STEP + 2 + (index % ITEMS_PER_COLUMN))}
          />
        ))}
      </div>
    </section>
  );
}
