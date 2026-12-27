"use client";

import { useEffect, useRef, useState, type HTMLAttributes } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import FadeImage, { mediaFadeClass } from "@/components/FadeImage";
import type { HomeCardMedia, HomeProject } from "@/data/home-projects";
import { isCaseStudyLocked, isPasscodeGated } from "@/lib/case-study";
import { useTheme } from "@/lib/theme";
import PasscodeGate from "@/components/case-study/PasscodeGate";
import { readPasscodeUnlock } from "@/lib/passcode";

function CardMedia({ media }: { media: HomeCardMedia }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const [posterLoaded, setPosterLoaded] = useState(false);
  const poster = media.type === "video" ? media.poster : null;
  const cover = "absolute inset-0 h-full w-full object-cover";

  useEffect(() => {
    // Started here, not with autoPlay, so reduced motion keeps the poster.
    // Some browsers refuse autoplay in low power mode, which also keeps it.
    if (!reduceMotion) videoRef.current?.play().catch(() => {});
  }, [reduceMotion]);

  useEffect(() => {
    if (!poster) return;
    // Videos don't report their poster loading, so load it alongside.
    const image = new Image();
    image.onload = image.onerror = () => setPosterLoaded(true);
    image.src = poster;
    return () => {
      image.onload = image.onerror = null;
    };
  }, [poster]);

  if (media.type === "image") {
    return <FadeImage src={media.src} className={cover} />;
  }

  return (
    <video
      ref={videoRef}
      className={`${cover} ${mediaFadeClass(posterLoaded)}`}
      src={media.src}
      poster={media.poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
    />
  );
}

interface ProjectCardProps extends Pick<
  HTMLAttributes<HTMLElement>,
  "onPointerEnter" | "onPointerMove" | "onPointerLeave" | "onClick"
> {
  item: HomeProject;
}

export default function ProjectCard({
  item,
  onClick,
  ...pointerHandlers
}: ProjectCardProps) {
  const { project, name, status, touchStatus, pill, media } = item;
  const { isDark } = useTheme();
  const router = useRouter();
  const [passcodeOpen, setPasscodeOpen] = useState(false);

  const body = (
    <>
      <span
        data-artwork
        className={`relative block overflow-hidden ${
          isDark ? "bg-[#2A2A2A]" : "bg-white"
        }`}
        style={{
          aspectRatio: media ? `${media.width} / ${media.height}` : "430 / 275",
        }}
      >
        {/* The project's colour holds the space until the artwork is in. */}
        <span
          className="absolute inset-0 opacity-30"
          style={{ backgroundColor: pill.background }}
        />
        {media && <CardMedia media={media} />}
        {/* Over the artwork, so the stroke darkens the artwork's own edge. */}
        <span
          className={`pointer-events-none absolute inset-0 border-[0.5px] ${
            isDark ? "border-white/10" : "border-black/10"
          }`}
        />
      </span>
      <span
        className={`mt-[10px] block text-[14px] font-medium leading-5 ${
          isDark ? "text-white" : "text-ink"
        }`}
      >
        {name}{" "}
        <span className={isDark ? "text-[#5A5A5A]" : "text-[#CFCECE]"}>/</span>{" "}
        <span className={isDark ? "text-[#8A8A8A]" : "text-[#A0A0A0]"}>
          {touchStatus ? (
            <>
              <span className="[@media(hover:none)]:hidden">{status}</span>
              <span className="hidden [@media(hover:none)]:inline">
                {touchStatus}
              </span>
            </>
          ) : (
            status
          )}
        </span>
        <span
          className={`sr-only ${touchStatus ? "[@media(hover:none)]:hidden" : ""}`}
        >
          . {pill.text}
        </span>
      </span>
    </>
  );

  const interactive = `group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 ${
    isDark
      ? "focus-visible:ring-white/40 focus-visible:ring-offset-[#1E1E1E]"
      : "focus-visible:ring-black/20 focus-visible:ring-offset-[#FCFCFC]"
  }`;

  if (isPasscodeGated(project)) {
    return (
      <>
        <button
          type="button"
          className={interactive}
          {...pointerHandlers}
          onClick={(event) => {
            onClick?.(event);
            if (readPasscodeUnlock(project.id)) {
              router.push(project.link);
              return;
            }
            setPasscodeOpen(true);
          }}
        >
          {body}
        </button>
        <PasscodeGate
          open={passcodeOpen}
          projectId={project.id}
          caseStudyTitle={project.title}
          onClose={() => setPasscodeOpen(false)}
          onSuccess={() => {
            setPasscodeOpen(false);
            router.push(project.link);
          }}
        />
      </>
    );
  }

  if (isCaseStudyLocked(project)) {
    return (
      <div className="group" {...pointerHandlers}>
        {body}
      </div>
    );
  }

  if (project.link.startsWith("http")) {
    return (
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className={interactive}
        {...pointerHandlers}
        onClick={onClick}
      >
        {body}
      </a>
    );
  }

  return (
    <Link
      href={project.link}
      className={interactive}
      {...pointerHandlers}
      onClick={onClick}
    >
      {body}
    </Link>
  );
}
