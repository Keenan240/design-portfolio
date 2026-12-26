"use client";

import Link from "next/link";
import { useTheme } from "@/components/ThemeProvider";
import { EMAIL, LINKEDIN, PAGES } from "@/lib/links";

export default function SiteFooter() {
  const { isDark } = useTheme();
  const heading = isDark ? "text-white" : "text-ink";
  const label = isDark ? "text-[#8A8A8A]" : "text-[#A0A0A0]";
  const link = `w-fit whitespace-nowrap transition-opacity hover:opacity-60 ${heading}`;

  return (
    <footer className="text-[14px] font-medium leading-5">
      <div className="mx-auto flex max-w-[1216px] flex-col gap-10 px-5 pt-14 md:flex-row md:justify-between md:px-8 min-[1216px]:pl-[41px] min-[1216px]:pr-[72px]">
        <div>
          <h2 className={`text-[24px] leading-[1.1] md:text-[28px] ${heading}`}>
            Based in Toronto,{" "}
            <span className="whitespace-nowrap">
              Canada{" "}
              <img
                src="/home/flag-canada.svg"
                alt=""
                className="inline-block h-[1em] w-[1em] align-[-0.12em]"
              />
            </span>
          </h2>
          <p className={`mt-4 ${label}`}>
            Open to Summer 2027 Product or Design internships!
          </p>
        </div>

        <div className="flex gap-12">
          <nav aria-label="Footer" className="flex flex-col gap-[10px]">
            <p className={label}>Pages</p>
            {PAGES.map((page) => (
              <Link key={page.href} href={page.href} className={link}>
                {page.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-[10px]">
            <p className={label}>Let’s connect!</p>
            <a href={`mailto:${EMAIL}`} className={link}>
              {EMAIL}
            </a>
            <a
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* A mask, so the skyline takes the same black as the text. */}
      <div
        role="img"
        aria-label="Pixel silhouette of the Toronto skyline"
        className={`mt-20 h-[168px] [mask:url(/home/toronto-silhouette.svg)_repeat-x_bottom] ${
          isDark ? "bg-white" : "bg-ink"
        }`}
      />
      <div className={`h-1 ${isDark ? "bg-white" : "bg-ink"}`} />
    </footer>
  );
}
