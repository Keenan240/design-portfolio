"use client";

import FadeIn from "@/components/FadeIn";
import { useTheme } from "@/components/ThemeProvider";
import { funPhotos } from "@/data/fun-photos";

export default function SideStuffPage() {
  const { isDark } = useTheme();

  return (
    <section className="font-medium tracking-[-0.02em]">
      <h2
        className={`text-[24px] leading-[30px] tracking-[-0.03em] ${
          isDark ? "text-white" : "text-[#1A1A1A]"
        }`}
      >
        Captured by me
      </h2>
      <p
        className={`mt-1 text-[14px] leading-5 ${
          isDark ? "text-[#8A8A8A]" : "text-[#A0A0A0]"
        }`}
      >
        My full time side hobby since I was 8
      </p>

      <FadeIn className="mt-10 columns-2 gap-3 lg:columns-3 lg:gap-[25px]">
        {funPhotos.map((photo) => (
          <img
            key={photo.id}
            src={photo.src}
            alt={photo.alt}
            className={`mb-3 block h-auto w-full break-inside-avoid border lg:mb-[25px] ${
              isDark ? "border-white/20" : "border-black/20"
            }`}
          />
        ))}
      </FadeIn>
    </section>
  );
}
