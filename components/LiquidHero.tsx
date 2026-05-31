"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function LiquidHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden bg-ink text-bone min-h-[100svh] grain"
    >
      {/* Soft radial wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% 110%, rgba(79,179,217,0.35) 0%, rgba(79,179,217,0) 55%), radial-gradient(60% 50% at 10% 0%, rgba(79,179,217,0.10), transparent 60%)",
        }}
      />

      {/* Top hairline */}
      <div aria-hidden className="absolute top-[72px] inset-x-0 hairline-ink" />

      {/* Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 pt-[120px] md:pt-[160px] pb-[28vh] md:pb-[32vh]"
      >
        <Eyebrow />

        <h1 className="mt-8 font-serif text-display-1 text-bone">
          <span className="block">Engineering water.</span>
          <span className="block italic text-bone/90">Sustaining tomorrow.</span>
        </h1>

        <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-bone/70">
          Treatment, RO, effluent and pool systems — engineered end-to-end for
          industry, hospitality and community. Pan-India since 2010, from Kochi.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 rounded-full bg-bone px-6 py-3.5 text-[15px] text-ink hover:bg-white transition-colors cursor-pointer"
          >
            Request a Site Survey
            <Arrow />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[15px] text-bone/80 hover:text-bone link-underline"
          >
            Explore Services
          </Link>
        </div>
      </motion.div>

      {/* Floating droplet */}
      <Droplet />

      {/* Wave surface — two layers */}
      <Waves />

      {/* Scroll cue */}
      <ScrollCue />
    </section>
  );
}

function Eyebrow() {
  return (
    <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-bone/55">
      <span className="h-px w-8 bg-bone/40" />
      <span>Water Treatment · Kochi · Pan-India</span>
    </div>
  );
}

function Arrow() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      className="transition-transform duration-300 group-hover:translate-x-0.5"
      aria-hidden
    >
      <path
        d="M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Droplet() {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="absolute right-[6%] top-[22%] hidden md:block z-[5]"
    >
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <svg width="180" height="220" viewBox="0 0 180 220" fill="none" aria-hidden>
          <defs>
            <radialGradient id="drop" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#D6ECF5" stopOpacity="0.9" />
              <stop offset="60%" stopColor="#4FB3D9" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#0B1F33" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="dropStroke" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D6ECF5" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#4FB3D9" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <path
            d="M90 10 C90 10 20 95 20 145 C20 184.66 51.34 215 90 215 C128.66 215 160 184.66 160 145 C160 95 90 10 90 10Z"
            fill="url(#drop)"
            stroke="url(#dropStroke)"
            strokeWidth="1"
          />
          {/* highlight */}
          <ellipse cx="65" cy="110" rx="12" ry="22" fill="#F5F1E8" opacity="0.25" />
          <ellipse cx="58" cy="92" rx="5" ry="9" fill="#F5F1E8" opacity="0.45" />
        </svg>
      </motion.div>
    </motion.div>
  );
}

function Waves() {
  return (
    <div aria-hidden className="absolute bottom-0 inset-x-0 z-[3] pointer-events-none">
      {/* back wave */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute bottom-0 w-[120%] left-[-10%] h-[180px] md:h-[220px] animate-wave-slower opacity-50"
      >
        <defs>
          <linearGradient id="waveBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4FB3D9" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0B1F33" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0,120 C200,80 360,180 600,140 C840,100 1040,200 1240,150 C1340,125 1400,140 1440,135 L1440,220 L0,220 Z"
          fill="url(#waveBack)"
        />
      </svg>
      {/* front wave */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute bottom-0 w-[120%] left-[-10%] h-[200px] md:h-[240px] animate-wave-slow opacity-90"
      >
        <defs>
          <linearGradient id="waveFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4FB3D9" stopOpacity="0.55" />
            <stop offset="60%" stopColor="#0B1F33" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#0B1F33" stopOpacity="1" />
          </linearGradient>
        </defs>
        <path
          d="M0,150 C220,110 420,200 680,160 C920,124 1100,210 1320,170 C1380,158 1410,162 1440,160 L1440,220 L0,220 Z"
          fill="url(#waveFront)"
        />
      </svg>
      {/* shimmer hairline at top of front wave */}
      <div className="absolute bottom-[155px] md:bottom-[195px] inset-x-[-10%] h-px bg-gradient-to-r from-transparent via-aqua/40 to-transparent" />
    </div>
  );
}

function ScrollCue() {
  return (
    <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-bone/50">
      <span>Scroll</span>
      <span className="block h-8 w-px bg-bone/30 overflow-hidden relative">
        <span className="absolute top-0 left-0 h-3 w-px bg-bone/80 animate-[float_2.4s_ease-in-out_infinite]" />
      </span>
    </div>
  );
}
