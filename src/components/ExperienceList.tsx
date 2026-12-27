import { ExperienceItem } from "@/data/experience";
import { handwriting } from "@/lib/fonts";

interface ExperienceListProps {
  title: string;
  items: ExperienceItem[];
  theme?: "light" | "dark";
}

export default function ExperienceList({
  title,
  items,
  theme = "light",
}: ExperienceListProps) {
  const isDark = theme === "dark";

  return (
    <div className="flex w-full flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-16 lg:gap-24">
      <h2
        className={`min-w-0 shrink-0 text-[20px] font-medium leading-[26px] md:w-[180px] ${
          isDark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>

      {/* Right-aligned block with gutter breathing room */}
      <div className="w-full max-w-[680px] md:ml-auto md:w-[min(680px,calc(100%-2rem))] md:pr-6 lg:pr-10 xl:pr-14">
        <div
          className={`${handwriting.className} mb-5 hidden text-[22px] leading-5 md:flex ${
            isDark ? "text-[#ACACAC]" : "text-[#757575]"
          }`}
        >
          <span className="w-[38%] shrink-0 pr-4">company</span>
          <span className="w-[42%] shrink-0 pr-4">role</span>
          <span className="shrink-0">year</span>
        </div>

        <div className="flex flex-col gap-4 md:gap-3">
          {items.map((item, index) => (
            <div
              key={`${item.company}-${index}`}
              className={`grid w-full grid-cols-[1fr_auto] gap-x-4 text-[14px] leading-5 md:flex md:gap-0 ${
                isDark ? "text-white" : "text-ink"
              }`}
            >
              <span className="font-medium md:w-[38%] md:shrink-0 md:pr-4">
                {item.company}
              </span>
              <span
                className={`row-start-2 font-medium md:w-[42%] md:shrink-0 md:pr-4 ${
                  isDark ? "text-[#ACACAC] md:text-white" : "text-[#757575] md:text-ink"
                }`}
              >
                {item.role}
              </span>
              <span
                className={`font-medium md:shrink-0 ${
                  isDark ? "text-[#ACACAC] md:text-white" : ""
                }`}
              >
                {item.year}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
