"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

export default function CTASection() {
  return (
    <section className="relative bg-ink text-bone overflow-hidden">
      {/* Subtle radial */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 60% at 50% 100%, rgba(79,179,217,0.20) 0%, rgba(79,179,217,0) 70%)",
        }}
      />
      {/* Slow wave */}
      <svg
        aria-hidden
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-[-5%] w-[110%] h-[120px] opacity-40 animate-wave-slower"
      >
        <path
          d="M0,120 C220,80 420,170 680,130 C920,94 1100,180 1320,140 C1380,128 1410,132 1440,130 L1440,200 L0,200 Z"
          fill="#4FB3D9"
        />
      </svg>

      <div className="relative mx-auto max-w-5xl px-6 lg:px-10 py-28 md:py-40 text-center">
        <Reveal as="div">
          <div className="text-[11px] uppercase tracking-[0.28em] text-bone/55">
            Begin a project
          </div>
        </Reveal>
        <Reveal as="div" delay={0.08}>
          <h2 className="mt-6 font-serif text-display-1">
            Let's design your <span className="italic">water system.</span>
          </h2>
        </Reveal>
        <Reveal as="div" delay={0.16}>
          <p className="mt-8 mx-auto max-w-xl text-[17px] leading-relaxed text-bone/70">
            Tell us about your site and requirement. Our engineers will respond
            within one business day with a survey schedule.
          </p>
        </Reveal>
        <Reveal as="div" delay={0.24}>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-bone px-7 py-4 text-[15px] text-ink hover:bg-white transition-colors cursor-pointer"
            >
              Request a Site Survey
              <Arrow />
            </Link>
            <a
              href="tel:+918590941625"
              className="inline-flex items-center gap-2 rounded-full border border-bone/30 px-7 py-4 text-[15px] text-bone hover:bg-bone/10 transition-colors cursor-pointer"
            >
              Call +91 85909 41625
            </a>
          </div>
        </Reveal>
      </div>
    </section>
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
