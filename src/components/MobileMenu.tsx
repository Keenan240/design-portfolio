"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CONTACT_LINKS } from "@/components/ContactIcons";
import { PAGES } from "@/lib/links";

const ease = [0.16, 1, 0.3, 1] as const;
const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20";

/** Phone navigation: a floating pill that names the page and drops a menu. */
export default function MobileMenu() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const current = PAGES.find((page) => page.href === pathname)?.label ?? "Menu";

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const bar =
    "absolute left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none";

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center gap-2 text-[14px] font-medium leading-5 text-ink md:hidden"
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={`${open ? "Close" : "Open"} menu, current page: ${current}`}
        className={`blur-in pointer-events-auto flex h-10 items-center gap-2 rounded-full border px-4 text-[12px] shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-colors ${focusRing} ${
          open ? "border-black/20 bg-[#F4F4F6]" : "border-black/10 bg-white"
        }`}
      >
        <span aria-hidden className="relative h-[10px] w-[14px]">
          <span
            className={`${bar} top-[1px] ${open ? "translate-y-[3.25px] rotate-45" : ""}`}
          />
          <span
            className={`${bar} bottom-[1px] ${open ? "-translate-y-[3.25px] -rotate-45" : ""}`}
          />
        </span>
        {current}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.24, ease }}
            className="pointer-events-auto max-h-[calc(100dvh-80px)] w-[256px] overflow-y-auto rounded-[2px] border border-black/10 bg-white px-6 py-4 shadow-[0_8px_24px_rgba(0,0,0,0.05)]"
          >
            <nav aria-label="Main">
              <ul>
                {PAGES.map((page) => {
                  const isActive = pathname === page.href;
                  return (
                    <li key={page.href}>
                      <Link
                        href={page.href}
                        aria-current={isActive ? "page" : undefined}
                        onClick={() => setOpen(false)}
                        className={`flex items-center gap-2 rounded-sm py-2 ${focusRing} ${
                          isActive ? "" : "text-[#757575]"
                        }`}
                      >
                        {isActive && (
                          <span aria-hidden className="h-[5px] w-[5px] bg-ink" />
                        )}
                        {page.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <p className="mb-2 mt-3 border-t border-black/10 pt-4 text-[12px] leading-4 text-[#757575]">
              Open to Summer 2027 Product or Design internships!
            </p>

            <ul>
              {CONTACT_LINKS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-2 rounded-sm py-2 ${focusRing}`}
                  >
                    <Icon />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
