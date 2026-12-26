"use client";

import { useState, type HTMLAttributes } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { HomeProject } from "@/data/home-projects";
import { isCaseStudyLocked, isPasscodeGated } from "@/lib/case-study";
import { useTheme } from "@/components/ThemeProvider";
import PasscodeGate from "@/components/case-study/PasscodeGate";
import { readPasscodeUnlock } from "@/lib/passcode";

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
  const { project, name, status, pill } = item;
  const { isDark } = useTheme();
  const router = useRouter();
  const [passcodeOpen, setPasscodeOpen] = useState(false);

  const body = (
    <>
      {/* Grey placeholder until each project's artwork is designed. */}
      <span
        className={`block aspect-[430/275] border-[0.5px] ${
          isDark
            ? "border-white/10 bg-[#2A2A2A]"
            : "border-black/10 bg-[#D9D9D9]"
        }`}
      />
      <span
        className={`mt-[10px] block text-[14px] font-medium leading-5 tracking-[-0.02em] ${
          isDark ? "text-white" : "text-[#1A1A1A]"
        }`}
      >
        {name}{" "}
        <span className={isDark ? "text-[#5A5A5A]" : "text-[#CFCECE]"}>/</span>{" "}
        <span className={isDark ? "text-[#8A8A8A]" : "text-[#A0A0A0]"}>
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
