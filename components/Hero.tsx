"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { heroMeta } from "@/lib/data";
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
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const poster =
    theme === "light" ? "/hero-poster-light.png" : "/hero-poster-dark.png";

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
        <video
          key={poster}
          autoPlay
          muted
          loop
          playsInline
          poster={poster}
          className="w-full h-full object-cover"
        >
          <source
            src="https://videos.pexels.com/video-files/3997798/3997798-uhd_2560_1440_25fps.mp4"
            type="video/mp4"
          />
        </video>
      </motion.div>

      {/* Cinematic gradient veils (theme-aware) */}
      <div className="absolute inset-0 veil-vignette" />
      <div className="absolute inset-0 veil-vertical" />
      <div className="absolute inset-0 veil-horizontal" />

      {/* Atmospheric emerald glow */}
      <div className="absolute -top-32 -right-20 h-[40rem] w-[40rem] rounded-full bg-emerald2/20 blob animate-drift-slow" />
      <div className="absolute -bottom-40 -left-20 h-[36rem] w-[36rem] rounded-full bg-emerald2-mist/10 blob animate-drift-slower" />

      {/* Content */}
      <motion.div
        style={{ y: yTitle, opacity }}
        className="relative z-10 mx-auto max-w-[1480px] h-full px-6 lg:px-10 flex flex-col justify-between pt-32 pb-12"
      >
        {/* Top eyebrow row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
          className="flex items-center justify-between text-bone-dim"
        >
          <div className="section-label">
            <span>A Water Engineering Practice · Kochi, India</span>
          </div>
          <div className="hidden md:flex items-center gap-3 body-mono text-bone-mute">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald2 opacity-75 animate-pulse-ring" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald2" />
            </span>
            <span>Onsite — 12 active sites today</span>
          </div>
        </motion.div>

        {/* Headline */}
        <div className="max-w-[1300px]">
          <h1 className="font-display text-display-1 text-bone leading-[0.92]">
            {["Engineering", "water."].map((w, i) => (
              <span
                key={i}
                className="inline-block overflow-hidden align-bottom"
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
                className="inline-block overflow-hidden align-bottom"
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

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 0.9 }}
            className="mt-8 max-w-xl text-[15px] md:text-[17px] text-bone-dim leading-relaxed"
          >
            We design, manufacture and maintain water treatment, wastewater, RO
            and swimming-pool systems for India's industries and communities —
            engineered end-to-end, under one accountable team.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.55, duration: 0.9 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a href="#services" className="btn-emerald" data-cursor="hover">
              See our practice
              <ArrowDown />
            </a>
            <a href="#contact" className="btn-ghost" data-cursor="hover">
              Request a site survey
            </a>
          </motion.div>
        </div>

        {/* Bottom meta strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.7, duration: 0.9 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-bone/[0.08] border border-bone/[0.08] rounded-md overflow-hidden"
        >
          {heroMeta.map((m) => (
            <div
              key={m.k}
              className="bg-abyss-deep/60 backdrop-blur-sm px-5 py-4"
            >
              <div className="body-mono text-bone-mute text-[10px]">{m.k}</div>
              <div className="mt-1 font-display text-[18px] tracking-tight text-bone">
                {m.v}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.0, duration: 1 }}
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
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
