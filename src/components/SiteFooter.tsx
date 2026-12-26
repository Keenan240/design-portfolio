"use client";

import Link from "next/link";
import { useTheme } from "@/components/ThemeProvider";
import { EMAIL, LINKEDIN, PAGES } from "@/lib/links";

export default function SiteFooter() {
  const { isDark } = useTheme();
  const heading = isDark ? "text-white" : "text-[#1A1A1A]";
  const label = isDark ? "text-[#8A8A8A]" : "text-[#A0A0A0]";
  const link = `w-fit whitespace-nowrap transition-opacity hover:opacity-60 ${heading}`;

  return (
    <footer className="text-[14px] font-medium leading-5 tracking-[-0.02em]">
      <div className="mx-auto flex max-w-[1304px] flex-col gap-10 px-5 pt-14 md:flex-row md:justify-between md:px-8 min-[1304px]:pl-[41px] min-[1304px]:pr-[68px]">
        <div>
          <h2
            className={`text-[28px] leading-[1.1] tracking-[-0.03em] md:text-[34px] ${heading}`}
          >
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

      {/* The border is the ground line, so it spans any screen width. */}
      <div
        role="img"
        aria-label="Pixel silhouette of the Toronto skyline"
        className={`mt-20 h-[172px] border-b-4 border-black bg-[url(/home/toronto-silhouette.svg)] bg-bottom bg-no-repeat ${
          isDark ? "invert" : ""
        }`}
      />
    </footer>
  );
}
