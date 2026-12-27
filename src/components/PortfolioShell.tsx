"use client";

import { useEffect, useState, type FocusEvent, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CONTACT_LINKS } from "@/components/ContactIcons";
import MobileMenu from "@/components/MobileMenu";
import SiteFooter from "@/components/SiteFooter";
import NavNote from "@/components/NavNote";
import { handwriting } from "@/lib/fonts";
import { useTheme } from "@/lib/theme";
import { PAGES } from "@/lib/links";

const smoothEase = [0.16, 1, 0.3, 1] as const;

export default function PortfolioShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const { isDark } = useTheme();
  const [notedPage, setNotedPage] = useState<string | null>(null);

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
  const primaryText = isDark ? "text-white" : "text-ink";
  const mutedText = isDark ? "text-[#7A7A7A]" : "text-[#A0A0A0]";
  const mutedHover = isDark ? "hover:text-white" : "hover:text-ink";
  const focusRing = `rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 ${
    isDark
      ? "focus-visible:ring-white/40 focus-visible:ring-offset-[#1E1E1E]"
      : "focus-visible:ring-black/20 focus-visible:ring-offset-[#FCFCFC]"
  }`;

  return (
    // Set on every element: an inherited em value would keep the root's pixels.
    <div
      className={`min-h-screen transition-colors duration-300 ${pageSurface} ${
        isDark ? "text-white" : "text-ink"
      }`}
    >
      <MobileMenu />

      {/* Opaque layer: slides up at the end of the page to uncover the footer. */}
      <div
        className={`relative z-10 px-[14px] transition-colors duration-300 md:px-0 ${pageSurface}`}
      >
        <div
          className={`mx-auto max-w-[1344px] px-6 transition-colors max-md:border-x duration-300 md:grid md:min-h-screen md:grid-cols-[210px_minmax(0,912px)] md:justify-between md:gap-x-8 md:px-12 lg:gap-x-12 min-[1344px]:border-x min-[1344px]:px-[47px] ${
            isDark
              ? "border-white/[0.04] bg-[#1E1E1E]"
              : "border-black/[0.03] bg-[#FCFCFC]"
          }`}
        >
          <motion.aside
            className="relative z-[1] flex flex-col pb-14 pt-[120px] text-[14px] font-medium leading-5 md:sticky md:top-0 md:h-screen md:pb-[88px] md:pt-14"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: smoothEase }}
          >
            <h1
              className={`${handwriting.className} text-[40px] leading-[32px] ${primaryText}`}
            >
              Keenan Yang
            </h1>
            <p className={`mt-1 min-[1216px]:whitespace-nowrap ${mutedText}`}>
              Product designer that builds from zero
            </p>

            <nav
              aria-label="Main"
              className="mt-[55px] hidden flex-col gap-[3.5px] md:flex"
            >
              {PAGES.map((page) => {
                const isActive = pathname === page.href;
                return (
                  <Link
                    key={page.href}
                    href={page.href}
                    aria-current={isActive ? "page" : undefined}
                    onPointerEnter={(event) =>
                      event.pointerType === "mouse" && setNotedPage(page.href)
                    }
                    onPointerLeave={() => setNotedPage(null)}
                    onFocus={(event) =>
                      event.currentTarget.matches(":focus-visible") &&
                      setNotedPage(page.href)
                    }
                    onBlur={() => setNotedPage(null)}
                    className={`relative w-fit transition-colors ${focusRing} ${
                      isActive ? primaryText : `${mutedText} ${mutedHover}`
                    }`}
                  >
                    {page.label}
                    <NavNote href={page.href} show={notedPage === page.href} />
                  </Link>
                );
              })}
            </nav>

            <ul className="mt-auto hidden flex-col gap-[10px] md:flex">
              {CONTACT_LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className={`flex w-fit items-center gap-[6px] transition-opacity hover:opacity-60 ${focusRing} ${primaryText}`}
                  >
                    <Icon />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.aside>

          <div className="relative z-[1] min-w-0 pb-20 md:pb-[110px] md:pt-14">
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

        {/* Phones: content softens into the bottom edge until the footer. */}
        <div
          aria-hidden
          className="pointer-events-none sticky bottom-0 z-[2] -mx-[14px] -mt-16 h-16 bg-gradient-to-t from-[#FCFCFC] to-transparent md:hidden"
        />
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
