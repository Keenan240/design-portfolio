"use client";

import { useEffect, type FocusEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  FileIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/ContactIcons";
import SiteFooter from "@/components/SiteFooter";
import { useTheme } from "@/components/ThemeProvider";
import { EMAIL, GITHUB, LINKEDIN, PAGES, RESUME } from "@/lib/links";

const smoothEase = [0.16, 1, 0.3, 1] as const;

const CONTACT_LINKS = [
  { label: EMAIL, href: `mailto:${EMAIL}`, Icon: MailIcon },
  { label: "Resume", href: RESUME, Icon: FileIcon },
  { label: "LinkedIn", href: LINKEDIN, Icon: LinkedInIcon },
  { label: "GitHub", href: GITHUB, Icon: GitHubIcon },
];

export default function PortfolioShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { isDark } = useTheme();

  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }
    const reset = () => window.scrollTo(0, 0);
    reset();
    const raf = requestAnimationFrame(reset);
    const t = window.setTimeout(reset, 0);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, [pathname]);

  /** Keyboard focus can land on footer links while they are still covered. */
  const revealFooter = (event: FocusEvent<HTMLElement>) => {
    // Skip mouse focus: scrolling mid-click would move the link away.
    if (!event.target.matches(":focus-visible")) return;
    window.scrollTo({ top: document.documentElement.scrollHeight });
  };

  const pageSurface = isDark ? "bg-[#161616]" : "bg-[#F4F4F6]";
  const primaryText = isDark ? "text-white" : "text-[#303030]";
  const mutedText = isDark ? "text-[#6F6F6F]" : "text-[#CFCECE]";
  const mutedHover = isDark ? "hover:text-white" : "hover:text-[#303030]";
  const focusRing = `rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 ${
    isDark
      ? "focus-visible:ring-white/40 focus-visible:ring-offset-[#1E1E1E]"
      : "focus-visible:ring-black/20 focus-visible:ring-offset-[#FCFCFC]"
  }`;

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${pageSurface} ${
        isDark ? "text-white" : "text-[#303030]"
      }`}
    >
      {/* Opaque layer: slides up at the end of the page to uncover the footer. */}
      <div
        className={`relative z-10 transition-colors duration-300 ${pageSurface}`}
      >
        <div
          className={`mx-auto max-w-[1304px] px-5 transition-colors duration-300 md:grid md:min-h-screen md:grid-cols-[210px_minmax(0,1fr)] md:gap-x-8 md:px-[35px] lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-x-12 min-[1304px]:grid-cols-[260px_minmax(0,1fr)] min-[1304px]:gap-x-[85px] min-[1304px]:border-x ${
            isDark
              ? "border-white/10 bg-[#1E1E1E]"
              : "border-[#E9E9E9] bg-[#FCFCFC]"
          }`}
        >
          <motion.aside
            className="flex flex-col pb-10 pt-12 font-medium tracking-[-0.07em] md:sticky md:top-0 md:h-screen md:pb-[72px] md:pt-[73px]"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: smoothEase }}
          >
            <h1 className={`text-[32px] leading-[39px] ${primaryText}`}>
              Keenan Yang
            </h1>
            <p className={`mt-2 text-[16px] leading-[19px] ${mutedText}`}>
              Product designer that builds from zero
            </p>

            <nav
              aria-label="Main"
              className="mt-8 flex gap-5 text-[16px] leading-[19px] md:mt-[clamp(32px,20vh,176px)] md:flex-col md:gap-3"
            >
              {PAGES.map((page) => {
                const isActive = pathname === page.href;
                return (
                  <Link
                    key={page.href}
                    href={page.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`w-fit transition-colors ${focusRing} ${
                      isActive ? primaryText : `${mutedText} ${mutedHover}`
                    }`}
                  >
                    {page.label}
                  </Link>
                );
              })}
            <a
              href={RESUME}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-fit transition-colors md:hidden ${focusRing} ${mutedText} ${mutedHover}`}
            >
              Resume
            </a>
            </nav>

            <ul className="mt-auto hidden flex-col gap-3 text-[16px] leading-[19px] md:flex">
              {CONTACT_LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className={`flex w-fit items-center gap-[10px] transition-opacity hover:opacity-60 ${focusRing} ${primaryText}`}
                  >
                    <Icon />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.aside>

          <div className="min-w-0 pb-16 md:pb-[110px] md:pt-[73px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.42,
                  ease: smoothEase,
                }}
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Pinned behind the content when the viewport is tall enough to fit it. */}
      <div
        className="lg:[@media(min-height:640px)]:sticky lg:[@media(min-height:640px)]:bottom-0"
        onFocus={revealFooter}
      >
        <SiteFooter />
      </div>
    </div>
  );
}
