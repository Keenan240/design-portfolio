"use client";

import ExperienceList from "@/components/ExperienceList";
import PhotoCarousel, { type CarouselPhoto } from "@/components/PhotoCarousel";
import WorldMap from "@/components/WorldMap";
import FadeIn from "@/components/FadeIn";
import { experience, sideStuff } from "@/data/experience";
import { useTheme } from "@/lib/theme";

/** `focus` is the part of the photo kept in view when it is cropped. */
const ABOUT_PHOTOS: CarouselPhoto[] = [
  { src: "/about/about-7.png", focus: "50% 50%", alt: "A big group of friends laughing around a table" },
  { src: "/about/about-1.png", focus: "50% 55%", alt: "Two iced and hot matcha lattes" },
  { src: "/about/about-2.png", focus: "50% 78%", alt: "Sitting on the steps of a stone building with tall columns" },
  { src: "/about/about-3.png", focus: "50% 62%", alt: "Five people around a Queen's Sports Analytics Organization banner" },
  { src: "/about/about-5.png", focus: "50% 60%", alt: "Waving in front of a whiteboard, wearing a purple flower lei" },
  { src: "/about/about-6.png", focus: "50% 45%", alt: "A tray of iced drinks and a mango dessert" },
  { src: "/about/about-8.png", focus: "50% 75%", alt: "A tote bag resting on a laptop covered in stickers" },
  { src: "/about/about-9.png", focus: "50% 22%", alt: "Reaching up to hit a question mark block" },
];

export default function About() {
  const { theme } = useTheme();

  return (
    <section className="flex min-w-0 flex-col gap-16 px-4 pb-28 md:gap-16 md:px-0 md:pb-16 lg:gap-20">
      <FadeIn>
        <PhotoCarousel photos={ABOUT_PHOTOS} />
      </FadeIn>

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
