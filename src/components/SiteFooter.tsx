"use client";

import Link from "next/link";
import { useTheme } from "@/components/ThemeProvider";
import { EMAIL, LINKEDIN, PAGES } from "@/lib/links";

export default function SiteFooter() {
  const { isDark } = useTheme();
  const heading = isDark ? "text-white" : "text-black";
  const label = isDark ? "text-[#8A8A8A]" : "text-[#B4B3B3]";
  const link = `w-fit transition-opacity hover:opacity-60 ${heading}`;

  return (
    <footer className="grid font-medium tracking-[-0.07em] lg:min-h-[466px] lg:grid-cols-[46.7%_minmax(0,1fr)]">
      <div className="relative aspect-[236/156] lg:aspect-auto lg:min-h-[30.87vw]">
        <img
          src={`/home/toronto-skyline-${isDark ? "dark" : "light"}.png`}
          alt="Pixel art of the Toronto skyline over Lake Ontario"
          className="absolute inset-0 h-full w-full object-cover object-bottom"
        />
      </div>

      <div className="px-6 pb-32 pt-12 md:px-[50px] md:pb-16 md:pt-[47px]">
        <h2
          className={`text-[34px] leading-[1.21] md:text-[40px] xl:text-[48px] ${heading}`}
        >
          Based in Toronto, Canada{" "}
          <img
            src="/home/flag-canada.svg"
            alt=""
            className="inline-block h-[1em] w-[1em] align-[-0.12em]"
          />
        </h2>
        <p
          className={`mt-6 text-[16px] leading-[19px] md:mt-[45px] ${
            isDark ? "text-[#E4E4E4]" : "text-[#303030]"
          }`}
        >
          Open to Summer 2027 Product or Design internships!
        </p>

        <div className="mt-10 flex gap-12 text-[16px] leading-[19px] md:mt-[45px]">
          <nav aria-label="Footer" className="flex flex-col gap-[14px]">
            <p className={label}>Pages</p>
            {PAGES.map((page) => (
              <Link key={page.href} href={page.href} className={link}>
                {page.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-[14px]">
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
    </footer>
  );
}
