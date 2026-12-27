"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Project } from "@/data/projects";
import { useBlurReveal } from "@/lib/use-blur-reveal";

/**
 * Three report screens: the middle one plays and runs off the bottom edge, and
 * the outer two hang from the top.
 */
function WealthsimplePhones() {
  const screenRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // Started here, not with autoPlay, so reduced motion keeps the poster.
    if (!reduceMotion) screenRef.current?.play().catch(() => {});
  }, [reduceMotion]);

  const phone =
    "absolute w-[36%] transition-transform duration-300 group-hover:scale-[0.98] md:w-[27%]";
  const hanging = "block h-auto w-full -translate-y-1/3";

  return (
    <div className="relative aspect-[4/3] w-full md:aspect-[2/1]">
      <div className={`${phone} -left-[8%] top-0 origin-top md:left-[5%]`}>
        <img
          src="/case-study/wealthsimple-screen-why.webp"
          width={438}
          height={904}
          alt="Report screen showing Duolingo's share of the portfolio"
          className={hanging}
        />
      </div>
      <div className={`${phone} bottom-0 left-[32%] origin-bottom md:left-[36.5%]`}>
        {/* Frame and screen are both already cropped to the top three quarters. */}
        <img
          src="/case-study/wealthsimple-hero-phone.webp"
          width={884}
          height={1360}
          alt="Live Report on a phone: Duolingo drops 14%, impacting your portfolio by 2.1%"
          className="block h-auto w-full"
        />
        <video
          ref={screenRef}
          src="/case-study/wealthsimple-hero-screen.mp4"
          poster="/case-study/wealthsimple-hero-screen.webp"
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden
          className="absolute object-fill"
          style={{
            // Where the screen sits in the 884 x 1360 frame image.
            left: `${(40 / 884) * 100}%`,
            top: `${(48 / 1360) * 100}%`,
            width: `${(794 / 884) * 100}%`,
            height: `${(1312 / 1360) * 100}%`,
            borderRadius: `${(115 / 794) * 100}% ${(115 / 794) * 100}% 0 0 / ${(115 / 1312) * 100}% ${(115 / 1312) * 100}% 0 0`,
          }}
        />
      </div>
      <div className={`${phone} -right-[8%] top-0 origin-top md:right-[5%]`}>
        <img
          src="/case-study/wealthsimple-screen-bottom-line.webp"
          width={438}
          height={904}
          alt="Report screen with the bottom line and a Re-balance portfolio button"
          className={hanging}
        />
      </div>
    </div>
  );
}

interface CaseStudyHeroProps {
  project: Project;
  theme?: "light" | "dark";
  compact?: boolean;
}

export default function CaseStudyHero({
  project,
  theme = "light",
  compact = false,
}: CaseStudyHeroProps) {
  const reveal = useBlurReveal();
  const isDark = theme === "dark";
  const titleClass = isDark ? "text-white" : "text-ink";
  const bodyClass = isDark ? "text-[#B0B0B0]" : "text-[#9A9A9A]";
  const valueClass = isDark ? "text-white" : "text-ink";
  const surfaceClass = isDark ? "bg-[#252525]" : "bg-[#F5F5F5]";
  const mutedClass = isDark ? "text-[#ACACAC]" : "text-[#A3A3A3]";
  const headline = project.heroTitle ?? project.title;
  const isPhoneOverviewVideo =
    (project.id === "trevo" ||
      project.id === "scotiabank-unreleased-feature") &&
    Boolean(project.overviewVideo);

  return (
    <section className={compact ? "pb-8 pt-6" : "pb-8 pt-28"}>
      <div className="w-full">
        <div className="mb-[72px] flex flex-col gap-6 md:flex-row md:items-start md:justify-between md:gap-12">
          <div className="min-w-0 flex-1">
            <motion.h1
              id="case-study-hero-title"
              initial={reveal.hidden}
              animate={reveal.shown()}
              className={`mb-4 text-left text-[34px] font-semibold leading-tight md:text-[40px] ${titleClass}`}
            >
              {headline}
            </motion.h1>
            <motion.p
              initial={reveal.hidden}
              animate={reveal.shown(0.06)}
              className={`text-left text-[18px] leading-relaxed ${bodyClass}`}
            >
              {project.overview}
            </motion.p>
          </div>

          {project.role && (
            <motion.div
              initial={reveal.hidden}
              animate={reveal.shown(0.12)}
              className="w-full shrink-0 px-0 py-0 md:w-auto md:max-w-[280px] md:text-right"
            >
              <div className="space-y-4 text-left md:text-right">
                <div>
                  <p className={`text-[12px] font-semibold uppercase ${mutedClass}`}>Role</p>
                  <p className={`mt-1 text-[16px] font-medium ${valueClass}`}>{project.role}</p>
                </div>
                <div>
                  <p className={`text-[12px] font-semibold uppercase ${mutedClass}`}>Timeline</p>
                  <p className={`mt-1 text-[16px] font-medium ${valueClass}`}>{project.timeline}</p>
                </div>
                <div>
                  <p className={`text-[12px] font-semibold uppercase ${mutedClass}`}>Team</p>
                  <div className="mt-1 space-y-1">
                    {project.team?.map((member) => (
                      <p key={member} className={`text-[16px] font-medium ${valueClass}`}>
                        {member}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-[25px]">
          <motion.div
            initial={reveal.hidden}
            animate={reveal.shown(0.18)}
            className={`group w-full overflow-hidden ${surfaceClass} ${
              isPhoneOverviewVideo
                ? "relative min-h-[560px]"
                : project.id === "wealthsimple-live-reports"
                  ? ""
                  : "min-h-[360px]"
            }`}
          >
            {isPhoneOverviewVideo ? (
              <div className="flex h-full min-h-[560px] w-full items-center justify-center px-[60px] py-[64px]">
                <div className="w-[230px] max-w-full overflow-hidden rounded-[40px] transition-transform duration-300 group-hover:scale-[0.97]">
                  <video
                    src={project.overviewVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    className="block h-auto w-full object-contain object-center"
                    onEnded={(e) => {
                      const video = e.currentTarget;
                      video.currentTime = 0;
                      void video.play();
                    }}
                  />
                </div>
              </div>
            ) : project.id === "wealthsimple-live-reports" ? (
              <WealthsimplePhones />
            ) : (
              <div className="flex h-full w-full items-center justify-center px-[60px] py-[80px]">
                {project.overviewVideo ? (
                  <video
                    src={project.overviewVideo}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="mx-auto block h-auto w-[70%] max-w-full object-contain object-center transition-transform duration-300 group-hover:scale-[0.97]"
                    style={{ clipPath: "inset(6px 10px)" }}
                  />
                ) : project.id === "trax" ? (
                  <img
                    src="/case-study/trax-main-placeholder.svg"
                    alt="Trax library flow"
                    className="h-auto w-[56%] max-w-full object-contain transition-transform duration-300 group-hover:scale-[0.97]"
                  />
                ) : null}
              </div>
            )}
          </motion.div>
          <div className="grid grid-cols-1 gap-[25px] md:grid-cols-2">
            <motion.div
              initial={reveal.hidden}
              animate={reveal.shown(0.24)}
              className={`group relative h-[380px] w-full overflow-hidden ${surfaceClass}`}
            >
              {project.id === "nucleus" && (
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <img
                    src="/case-study/nucleus-left-logo.svg"
                    alt="Nucleus icon cluster"
                    className="w-[152px] transition-transform duration-200 ease-out group-hover:scale-[0.95] group-hover:-rotate-12"
                  />
                </div>
              )}
              {project.id === "trax" && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src="/case-study/trax-bottom-left-library-card.svg"
                    alt="Trax library card"
                    className="h-[164px] w-auto max-w-[90%] transition-transform duration-300 group-hover:scale-[0.98]"
                  />
                </div>
              )}
              {project.id === "trevo" && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <img
                    src="/case-study/trevo-bottom-left.png"
                    alt="Trevo wordmark"
                    className="h-auto w-[72%] max-w-[280px] object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
              )}
              {project.id === "wealthsimple-live-reports" && (
                <div className="absolute inset-0 flex items-center justify-center px-8">
                  <img
                    src="/case-study/wealthsimple-hero-chart.webp"
                    alt="Profit expectations chart: 29.5% in 2025, about 25% guided for 2026"
                    className="h-auto w-full max-w-[320px] transition-transform duration-300 group-hover:scale-[0.97]"
                  />
                </div>
              )}
              {project.id === "scotiabank-unreleased-feature" && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="scotia-flying-s h-[132px] w-[132px] md:h-[152px] md:w-[152px]"
                    role="img"
                    aria-label="Scotiabank"
                  />
                </div>
              )}
            </motion.div>
            <motion.div
              initial={reveal.hidden}
              animate={reveal.shown(0.3)}
              className={`group relative h-[380px] w-full overflow-hidden ${surfaceClass}`}
            >
              {project.id === "nucleus" && (
                <img
                  src="/case-study/nucleus-bottom-right-placeholder.svg"
                  alt="Nucleus weekly view detail"
                  className="absolute -bottom-[480px] -right-[310px] w-[744px] max-w-none origin-bottom-right transition-transform duration-300 group-hover:scale-[1.03]"
                />
              )}
              {project.id === "trax" && (
                <div className="flex h-full w-full items-center justify-center px-8 py-8">
                  <video
                    src="/case-study/trax-bottom-right-loop-upscaled.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="mx-auto block h-auto max-h-full w-auto max-w-full object-contain object-center transition-transform duration-300 group-hover:scale-[0.97]"
                  />
                </div>
              )}
              {project.id === "trevo" && (
                <div className="absolute inset-0 flex items-center justify-center px-8 py-8">
                  <img
                    src="/case-study/trevo-bottom-right.png"
                    alt="Trevo itinerary place cards"
                    className="h-auto max-h-full w-[88%] max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
              )}
              {project.id === "wealthsimple-live-reports" && (
                <div className="absolute inset-0 flex items-center justify-center px-5 md:px-6">
                  <img
                    src="/case-study/wealthsimple-hero-cards.webp"
                    alt="Report cards on user growth, monetization and future expectations"
                    className="h-auto w-full max-w-[500px] transition-transform duration-300 group-hover:scale-[0.97]"
                  />
                </div>
              )}
              {project.id === "scotiabank-unreleased-feature" && (
                <div className="absolute inset-0 flex items-center justify-center px-8 py-8 md:px-10 md:py-10">
                  <img
                    src="/case-study/scotia-overview-trust-card.png"
                    alt="Trust this location card"
                    className="h-auto max-h-[78%] w-full max-w-[320px] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
