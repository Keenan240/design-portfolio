"use client";

import FadeIn from "@/components/FadeIn";
import { useTheme } from "@/lib/theme";
import { sideStuffItems } from "@/data/side-stuff";

export default function SideStuffPage() {
  const { isDark } = useTheme();

  return (
    <section className="font-medium">
      <h2
        className={`text-[20px] leading-[26px] ${
          isDark ? "text-white" : "text-ink"
        }`}
      >
        Designed and captured by me
      </h2>
      <p
        className={`mt-1 text-balance text-[14px] leading-5 ${
          isDark ? "text-[#8A8A8A]" : "text-[#A0A0A0]"
        }`}
      >
        Photos have been my full time side hobby since I was 8
      </p>

      <FadeIn className="mt-10 columns-2 gap-3 lg:columns-3 lg:gap-4">
        {sideStuffItems.map((item) => (
          <img
            key={item.src}
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            loading="lazy"
            className={`mb-3 block h-auto w-full break-inside-avoid border lg:mb-4 ${
              isDark ? "border-white/20" : "border-black/20"
            }`}
          />
        ))}
      </FadeIn>
    </section>
  );
}
