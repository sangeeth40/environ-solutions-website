"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useTheme } from "@/lib/useTheme";

export default function Hero() {
  const theme = useTheme();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yMedia = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const yTitle = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  // object-contain fits the full poster; tiny scroll-parallax zoom keeps it alive.
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.04]);

  // Desktop landscape and mobile portrait versions per theme.
  const posterDesktop =
    theme === "light" ? "/hero-poster-light.png" : "/hero-poster-dark.png";
  const posterMobile =
    theme === "light"
      ? "/hero-poster-mobile-light.png"
      : "/hero-poster-mobile-dark.png";

  return (
    <section
      id="top"
      ref={ref}
      className="relative h-[100svh] w-full overflow-hidden bg-abyss-deep"
    >
      {/* Video / image bed */}
      <motion.div
        style={{ y: yMedia, scale }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Theme-aware poster — portrait composition for mobile + tablet portrait
            (island in lower half), landscape composition for desktop (island on the right).
            Tablet portrait covers iPad Pro 12.9" via the orientation media query.
            Light-mode mobile/tablet shifts the island ~10% leftward via object-position. */}
        <picture key={`${posterDesktop}|${posterMobile}`}>
          <source
            media="(max-width: 1023px), (orientation: portrait) and (max-width: 1366px)"
            srcSet={posterMobile}
          />
          <img
            src={posterDesktop}
            alt="A miniature floating-island reverse-osmosis plant"
            className={`w-full h-full object-cover object-center lscape:object-[58%_center] select-none pointer-events-none`}
            draggable={false}
          />
        </picture>
      </motion.div>

      {/* Cinematic gradient veils (theme-aware) */}
      <div className="absolute inset-0 veil-vignette" />
      <div className="absolute inset-0 veil-vertical" />
      <div className="absolute inset-0 veil-horizontal" />

      {/* Atmospheric emerald glow — only in light theme, where the poster's
          warm bone sky welcomes a soft accent. In dark theme the poster stays
          crystal-clear (no fogginess). */}
      {theme === "light" && (
        <>
          <div className="absolute -top-32 -right-20 h-[40rem] w-[40rem] rounded-full bg-emerald2/20 blob animate-drift-slow" />
          <div className="absolute -bottom-40 -left-20 h-[36rem] w-[36rem] rounded-full bg-emerald2-mist/10 blob animate-drift-slower" />
        </>
      )}

      {/* Content */}
      <motion.div
        style={{ y: yTitle, opacity }}
        className="relative z-10 mx-auto max-w-[1480px] h-full px-6 lg:px-10 flex flex-col justify-start pt-24 md:pt-28 lscape:pt-32 pb-10 sm:pb-12"
      >
        {/* Top eyebrow row */}

        {/* Headline — on mobile + tablet portrait sits in the empty TOP HALF of
            the poster, centered to match the floating island below; on landscape
            desktop sits in the left empty-sky column. */}
        <div className="w-full lscape:w-[44%] lscape:mr-auto text-center lscape:text-left mt-3 md:mt-6 lscape:mt-[26vh]">
          <h1 className="font-display text-[clamp(1.85rem,8vw,2.35rem)] md:text-[clamp(2.75rem,5.5vw,4.25rem)] lscape:text-[clamp(2.25rem,4vw,3.5rem)] text-bone leading-[1.05] md:leading-[1.02] tracking-tightest">
            {["Engineering", "water."].map((w, i) => (
              <span
                key={i}
                className="inline-block overflow-hidden align-bottom pb-[0.18em]"
              >
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: 1.7 + i * 0.07,
                    duration: 0.95,
                    ease: [0.2, 0.7, 0.2, 1],
                  }}
                  className="inline-block pr-[0.18em]"
                >
                  {w}
                </motion.span>
              </span>
            ))}
            <br />
            {["Sustaining", "tomorrow."].map((w, i) => (
              <span
                key={i}
                className="inline-block overflow-hidden align-bottom pb-[0.18em]"
              >
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: 1.95 + i * 0.07,
                    duration: 0.95,
                    ease: [0.2, 0.7, 0.2, 1],
                  }}
                  className="inline-block pr-[0.18em] display-italic text-emerald2"
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.55, duration: 0.9 }}
            className="mt-6 md:mt-8 lscape:mt-10 flex flex-wrap items-center gap-3 md:gap-4 justify-center lscape:justify-start"
          >
            <a href="#services" className="btn-emerald md:text-[15px] md:px-6 md:py-3.5" data-cursor="hover">
              See our practice
              <ArrowDown />
            </a>
            <a href="#contact" className="btn-ghost md:text-[15px] md:px-6 md:py-3.5" data-cursor="hover">
              Request a site survey
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue — desktop only (mobile has the metadata strip at the bottom already) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.0, duration: 1 }}
        className="hidden lscape:flex absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-2"
      >
        <span className="body-mono text-bone-mute text-[9px]">Scroll</span>
        <span className="block h-12 w-px bg-gradient-to-b from-emerald2 to-transparent" />
      </motion.div>
    </section>
  );
}

function ArrowDown() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 2v10M7 12L2.5 7.5M7 12l4.5-4.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
