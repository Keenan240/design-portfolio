"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/links";


const menuItems = [
  { id: "email", label: "Email", href: null as string | null },
  { id: "linkedin", label: "LinkedIn", href: LINKEDIN },
  { id: "github", label: "GitHub", href: GITHUB },
] as const;

/** Arc positions above and to the left of the menu button. */
const arcOffsets = [
  { x: 0, y: -136 },
  { x: -52, y: -72 },
  { x: -72, y: 0 },
] as const;

/** Case studies only: the portfolio pages have their own MobileMenu. */
export default function MobileContactMenu() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showCopiedToast, setShowCopiedToast] = useState(false);
  const clusterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showCopiedToast) return;
    const t = setTimeout(() => setShowCopiedToast(false), 2000);
    return () => clearTimeout(t);
  }, [showCopiedToast]);

  useEffect(() => {
    if (!menuOpen) return;

    function handlePointer(event: MouseEvent | TouchEvent) {
      if (!clusterRef.current) return;
      if (!clusterRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("touchstart", handlePointer);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("touchstart", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setShowCopiedToast(true);
      setMenuOpen(false);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }

  if (!pathname.startsWith("/case-study/")) return null;

  const fabSurface =
    "border-black/10 bg-white/95 text-ink shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:bg-[#F5F5F5] focus-visible:ring-black/20";

  const pillSurface =
    "border-black/10 bg-white/95 text-ink shadow-[0_8px_24px_rgba(0,0,0,0.12)]";

  return (
    <>
      <div
        ref={clusterRef}
        className="fixed bottom-6 right-5 z-[110] md:hidden"
      >
        <div className="relative flex h-14 w-14 items-center justify-center">
          <AnimatePresence>
            {menuOpen &&
              menuItems.map((item, index) => {
                const offset = arcOffsets[index] ?? arcOffsets[0];
                const content = (
                  <span
                    className="px-4 py-2.5 text-[15px] font-semibold"
                  >
                    {item.label}
                  </span>
                );

                return (
                  <motion.div
                    key={item.id}
                    initial={
                      reduceMotion
                        ? { opacity: 1, x: offset.x, y: offset.y, scale: 1 }
                        : { opacity: 0, x: 0, y: 0, scale: 0.7 }
                    }
                    animate={{ opacity: 1, x: offset.x, y: offset.y, scale: 1 }}
                    exit={
                      reduceMotion
                        ? undefined
                        : { opacity: 0, x: 0, y: 0, scale: 0.7 }
                    }
                    transition={{
                      duration: reduceMotion ? 0 : 0.28,
                      delay: reduceMotion ? 0 : index * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="absolute right-0 top-1/2 -translate-y-1/2"
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center rounded-full border backdrop-blur-md ${pillSurface}`}
                        onClick={() => setMenuOpen(false)}
                      >
                        {content}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={copyEmail}
                        className={`inline-flex items-center justify-center rounded-full border backdrop-blur-md ${pillSurface}`}
                      >
                        {content}
                      </button>
                    )}
                  </motion.div>
                );
              })}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-full border backdrop-blur-md transition-colors focus-visible:outline-none focus-visible:ring-2 ${fabSurface}`}
            aria-label={menuOpen ? "Close contact menu" : "Open contact menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {showCopiedToast && (
        <div
          className="fixed bottom-24 left-1/2 z-[120] -translate-x-1/2 rounded-lg px-4 py-2.5 text-sm font-medium shadow-lg md:bottom-8 bg-[#1E1E1E] text-white"
          role="status"
          aria-live="polite"
        >
          Copied Email
        </div>
      )}
    </>
  );
}
