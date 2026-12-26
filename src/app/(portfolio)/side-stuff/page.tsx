"use client";

import FadeIn from "@/components/FadeIn";
import { useTheme } from "@/components/ThemeProvider";
import { funPhotos } from "@/data/fun-photos";

export default function SideStuffPage() {
  const { isDark } = useTheme();

  return (
    <section className="font-medium tracking-[-0.07em]">
      <h2
        className={`text-[32px] leading-[39px] ${
          isDark ? "text-white" : "text-[#303030]"
        }`}
      >
        Captured by me
      </h2>
      <p
        className={`mt-2 text-[16px] leading-[19px] ${
          isDark ? "text-[#8A8A8A]" : "text-[#B4B3B3]"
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
