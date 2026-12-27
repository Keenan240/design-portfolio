"use client";

import Link from "next/link";
import DitheredSkyline from "@/components/DitheredSkyline";
import { useTheme } from "@/lib/theme";
import { EMAIL, LINKEDIN, PAGES } from "@/lib/links";

export default function SiteFooter() {
  const { isDark } = useTheme();
  const heading = isDark ? "text-white" : "text-ink";
  const label = isDark ? "text-[#8A8A8A]" : "text-[#A0A0A0]";
  const link = `w-fit whitespace-nowrap transition-opacity hover:opacity-60 ${heading}`;

  return (
    <footer className="text-[14px] font-medium leading-5">
      <div className="mx-auto flex max-w-[1344px] flex-col gap-10 px-[38px] max-[359px]:px-6 pt-14 md:flex-row md:justify-between md:px-12">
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
          <p className={`mt-4 text-balance ${label}`}>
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

      <DitheredSkyline className={`mt-20 ${heading}`} />
      <div className={`h-1 ${isDark ? "bg-white" : "bg-ink"}`} />
    </footer>
  );
}
