"use client";

import { useState, type HTMLAttributes } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import type { HomeCardMedia, HomeProject } from "@/data/home-projects";
import { isCaseStudyLocked, isPasscodeGated } from "@/lib/case-study";
import { useTheme } from "@/components/ThemeProvider";
import PasscodeGate from "@/components/case-study/PasscodeGate";
import { readPasscodeUnlock } from "@/lib/passcode";

function CardMedia({ media }: { media: HomeCardMedia }) {
  const reduceMotion = useReducedMotion();
  const cover = "absolute inset-0 h-full w-full object-cover";

  if (media.type === "video") {
    return (
      <video
        // Remount when the motion preference resolves so autoplay follows it.
        key={reduceMotion ? "still" : "playing"}
        className={cover}
        src={media.src}
        poster={media.poster}
        autoPlay={!reduceMotion}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden
      />
    );
  }

  if (media.type === "logo") {
    return (
      <>
        <img src={media.background} alt="" className={cover} />
        <img
          src={media.logo}
          alt=""
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        />
        <img
          src={media.hover}
          alt=""
          className={`${cover} opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100`}
        />
      </>
    );
  }

  return <img src={media.src} alt="" className={cover} />;
}

interface ProjectCardProps
  extends Pick<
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
  const { project, name, status, media, pill } = item;
  const { isDark } = useTheme();
  const router = useRouter();
  const [passcodeOpen, setPasscodeOpen] = useState(false);

  const body = (
    <>
      <span
        className={`relative block aspect-[430/275] overflow-hidden border ${
          isDark ? "border-white/20 bg-[#2A2A2A]" : "border-black/20 bg-[#D9D9D9]"
        }`}
      >
        <CardMedia media={media} />
      </span>
      <span
        className={`mt-3 block text-[16px] font-medium leading-[19px] tracking-[-0.07em] ${
          isDark ? "text-white" : "text-black"
        }`}
      >
        {name}{" "}
        <span className={isDark ? "text-[#5A5A5A]" : "text-[#CFCECE]"}>/</span>{" "}
        <span className={isDark ? "text-[#8A8A8A]" : "text-[#B4B3B3]"}>
          {status}
        </span>
        <span className="sr-only">. {pill.text}</span>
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
