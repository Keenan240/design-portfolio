"use client";

import { useHoverPill } from "@/components/HoverPill";
import ProjectCard from "@/components/ProjectCard";
import { homeProjects } from "@/data/home-projects";

export default function ProjectGrid() {
  const { pillElement, cursorClass, pillHandlers } = useHoverPill(
    homeProjects[0].pill,
  );

  return (
    <>
      {/* Floats let each card sit right under the one above it in its column
          while the markup stays in reading order for phones and keyboards. */}
      <section aria-label="Projects" className="-mb-14 flow-root md:-mb-8">
        {homeProjects.map((item) => (
          <div
            key={item.project.id}
            className={`mb-14 md:mb-8 lg:w-[calc(50%-8px)] ${
              item.column === "left"
                ? "lg:float-left lg:clear-left"
                : "lg:float-right lg:clear-right"
            } ${cursorClass}`}
          >
            <ProjectCard item={item} {...pillHandlers(item.pill)} />
          </div>
        ))}
      </section>

      {pillElement}
    </>
  );
}
