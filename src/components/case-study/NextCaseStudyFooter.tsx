"use client";

import { useHoverPill } from "@/components/HoverPill";
import ProjectCard from "@/components/ProjectCard";
import { homeProjects } from "@/data/home-projects";
import { isCaseStudyLocked } from "@/lib/case-study";

const CARD_COUNT = 3;

interface NextCaseStudyFooterProps {
  currentProjectId: string;
  theme?: "light" | "dark";
}

/** The home page's project cards, smaller, minus this one and any not open yet. */
export default function NextCaseStudyFooter({
  currentProjectId,
  theme = "light",
}: NextCaseStudyFooterProps) {
  const { pillElement, cursorClass, pillHandlers } = useHoverPill(
    homeProjects[0].pill,
  );
  const items = homeProjects
    .filter(
      ({ project }) =>
        project.id !== currentProjectId && !isCaseStudyLocked(project),
    )
    .slice(0, CARD_COUNT);

  if (items.length === 0) return null;

  const isDark = theme === "dark";

  return (
    <section
      aria-labelledby="next-case-study-heading"
      className="mt-24 pt-16 md:mt-28 md:pt-16"
      style={{
        borderTop: isDark
          ? "1px solid rgba(255,255,255,0.1)"
          : "1px solid rgba(0,0,0,0.06)",
      }}
    >
      <h2
        id="next-case-study-heading"
        className={`text-[28px] font-semibold md:text-[32px] ${
          isDark ? "text-white" : "text-ink"
        }`}
      >
        But wait there&apos;s more!
      </h2>
      <p
        className={`mt-2 text-[15px] md:text-[16px] ${
          isDark ? "text-[#ACACAC]" : "text-[#757575]"
        }`}
      >
        Keep going with another project
      </p>

      <div className="mt-8 grid grid-cols-2 items-start gap-x-4 gap-y-8 lg:grid-cols-3">
        {items.map((item) => (
          <div key={item.project.id} className={cursorClass}>
            <ProjectCard item={item} {...pillHandlers(item.pill)} />
          </div>
        ))}
      </div>

      {pillElement}
    </section>
  );
}
