"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { manifesto } from "@/lib/data";
import { useTheme } from "@/lib/useTheme";

export default function Manifesto() {
  const theme = useTheme();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  // Light needs more presence — the marble/water clip is bright already; dark needs the screen-blend kick
  const videoOpacity = useTransform(
    scrollYProgress,
    [0, 0.2, 0.85, 1],
    theme === "light" ? [0.35, 0.85, 0.85, 0.4] : [0.18, 0.55, 0.55, 0.2],
  );
  const videoSrc =
    theme === "light" ? "/manifesto-loop-light.mp4" : "/manifesto-loop.mp4";

  return (
    <section
      id="manifesto"
      ref={ref}
      className="relative bg-abyss-deep py-44 md:py-64 overflow-hidden"
    >
      {/* Background loop: meditative ripple — swaps with theme */}
      <motion.div
        aria-hidden
        style={{ scale: videoScale, opacity: videoOpacity }}
        className="absolute inset-0 will-change-transform"
      >
        <video
          key={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover video-screen"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      </motion.div>

      {/* Veils: keep type legible, push the loop deeper */}
      <div className="absolute inset-0 veil-manifesto" />
      <div className="absolute inset-0 bg-gradient-to-b from-abyss via-transparent to-abyss" />

      {/* Drifting emerald atmosphere */}
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [-80, 80]) }}
        className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-emerald2/10 blob"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [60, -80]) }}
        className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-emerald2-mist/[0.06] blob"
      />

      <div className="mx-auto max-w-[1480px] px-6 lg:px-10 relative">
        <div className="grid grid-cols-12 gap-y-10 md:gap-8">
          <div className="col-span-12 md:col-span-3">
            <div className="section-label mb-6">
              <span>Why us?</span>
            </div>
            <div className="hairline-emerald w-12" />
            <p className="mt-6 body-mono text-bone-mute text-[10px] leading-relaxed">
              A statement, signed by our founding team.
              <br />
              Kochi · 2010
            </p>
          </div>

          <div className="col-span-12 md:col-span-9">
            <h2 className="font-display text-display-1 text-bone-dim/50 leading-[1.05]">
              {manifesto.map((line, i) => (
                <Line
                  key={i}
                  index={i}
                  text={line}
                  progress={scrollYProgress}
                  total={manifesto.length}
                />
              ))}
            </h2>

            <div className="mt-16 flex items-center gap-6 text-bone-mute">
              <span className="font-display italic text-emerald2 text-2xl">
                — Environ Solutions
              </span>
              <span className="hairline w-32" />
              <span className="body-mono text-[10px]">F-202509</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Line({
  index,
  text,
  progress,
  total,
}: {
  index: number;
  text: string;
  progress: any;
  total: number;
}) {
  const theme = useTheme();
  const start = (index / total) * 0.7;
  const end = start + 0.3;
  const opacity = useTransform(progress, [start, end], [0.18, 1]);
  // Steel → fully-readable foreground, per theme
  const range =
    theme === "light"
      ? ["#A09A8E", "#0E1413"] // light: warm steel → ink
      : ["#3B484C", "#F2F5F3"]; // dark:  steel → bone
  const color = useTransform(progress, [start, end], range);

  return (
    <motion.span style={{ opacity, color }} className="block">
      {text}{" "}
    </motion.span>
  );
}
