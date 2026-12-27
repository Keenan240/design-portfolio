"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DitheredWorld from "@/components/DitheredWorld";
import { travels } from "@/data/travels";
import { handwriting } from "@/lib/fonts";
import { projectToMap } from "@/lib/world-projection";

export default function WorldMap() {
  const [openPin, setOpenPin] = useState<string | null>(null);

  return (
    <div className="mt-24 flex w-full flex-col items-center gap-10 md:mt-32">
      <div className="flex flex-col items-center gap-2">
        <h2
          className={`${handwriting.className} text-center text-[34px] leading-8 text-ink`}
        >
          world domination
        </h2>
        <p className="text-[14px] leading-5 text-[#757575]">
          travel passport with {travels.length} locations
        </p>
      </div>

      <div className="relative w-full">
        <DitheredWorld />

        {travels.map((pin) => {
          const { x, y } = projectToMap(pin.lat, pin.lng);
          const open = openPin === pin.id;
          return (
            <div
              key={pin.id}
              className={`absolute ${open ? "z-20" : ""}`}
              style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
            >
              <button
                type="button"
                aria-label={`${pin.city}, ${pin.country}${
                  pin.story ? `. ${pin.story}` : ""
                }`}
                className="absolute h-7 w-7 -translate-x-1/2 -translate-y-1/2 cursor-default rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
                onMouseEnter={() => setOpenPin(pin.id)}
                onMouseLeave={() => setOpenPin(null)}
                onFocus={() => setOpenPin(pin.id)}
                onBlur={() => setOpenPin(null)}
              />
              <AnimatePresence>
                {open && (
                  <motion.div
                    aria-hidden
                    initial={{ opacity: 0, y: 6, x: "-50%" }}
                    animate={{ opacity: 1, y: 0, x: "-50%" }}
                    exit={{ opacity: 0, y: 4, x: "-50%" }}
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none absolute bottom-5 left-0 w-max max-w-[200px] rounded-lg border border-ink bg-white px-4 py-2 shadow-xl"
                  >
                    <p className="text-sm font-semibold text-ink">{pin.city}</p>
                    <p className="text-[11px] text-[#757575]">{pin.country}</p>
                    {pin.story && (
                      <p className="mt-1 border-t border-gray-100 pt-1 text-[11px] italic text-gray-700">
                        {pin.story}
                      </p>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
