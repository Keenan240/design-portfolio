"use client";

import ExperienceList from "@/components/ExperienceList";
import WorldMap from "@/components/WorldMap";
import FadeImage from "@/components/FadeImage";
import FadeIn from "@/components/FadeIn";
import { experience, sideStuff } from "@/data/experience";
import { blurInStep, CONTENT_STEP } from "@/lib/blur-in";
import { useTheme } from "@/lib/theme";

/** `focus` is the part of the photo kept in view when it is cropped. */
const ABOUT_PHOTOS = [
  { src: "/about/about-1.png", focus: "50% 55%", alt: "Two iced and hot matcha lattes" },
  { src: "/about/about-2.png", focus: "50% 78%", alt: "Sitting on the steps of a stone building with tall columns" },
  { src: "/about/about-3.png", focus: "50% 62%", alt: "Five people around a Queen's Sports Analytics Organization banner" },
  { src: "/about/about-5.png", focus: "50% 60%", alt: "Waving in front of a whiteboard, wearing a purple flower lei" },
  { src: "/about/about-6.png", focus: "50% 45%", alt: "A tray of iced drinks and a mango dessert" },
  { src: "/about/about-7.png", focus: "50% 50%", alt: "A big group of friends laughing around a table" },
  { src: "/about/about-8.png", focus: "50% 75%", alt: "A tote bag resting on a laptop covered in stickers" },
  { src: "/about/about-9.png", focus: "50% 22%", alt: "Reaching up to hit a question mark block" },
];

export default function About() {
  const { theme } = useTheme();

  return (
    <section className="flex min-w-0 flex-col gap-16 md:pb-16 lg:gap-20">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 lg:gap-4">
        {ABOUT_PHOTOS.map((photo, index) => (
          <div
            key={photo.src}
            className="blur-in relative aspect-[4/3] overflow-hidden bg-[#F5F5F5]"
            style={blurInStep(CONTENT_STEP + index)}
          >
            <FadeImage
              src={photo.src}
              alt={photo.alt}
              className="h-full w-full object-cover"
              style={{ objectPosition: photo.focus }}
            />
            {/* Over the photo, so the stroke darkens the photo's own edge. */}
            <span className="pointer-events-none absolute inset-0 border-[0.5px] border-black/10" />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-16 md:gap-[100px]">
        <FadeIn>
          <ExperienceList
            title="experience :D"
            items={experience}
            theme={theme}
          />
        </FadeIn>
        <FadeIn>
          <ExperienceList
            title="side stuff :p"
            items={sideStuff}
            theme={theme}
          />
        </FadeIn>
        <FadeIn>
          <WorldMap />
        </FadeIn>
      </div>
    </section>
  );
}
