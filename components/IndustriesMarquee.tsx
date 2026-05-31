"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { industries } from "@/lib/data";

export default function IndustriesMarquee() {
  // Duplicate for seamless loop
  const items = [...industries, ...industries];
  return (
    <section className="relative bg-ink text-bone py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal as="div" className="max-w-2xl">
          <div className="text-[11px] uppercase tracking-[0.28em] text-bone/55">
            Industries served
          </div>
          <h2 className="mt-5 font-serif text-display-2">
            Trusted across sectors <span className="italic">where water matters.</span>
          </h2>
        </Reveal>
      </div>

      <div className="relative mt-16 md:mt-20">
        <div className="absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-ink to-transparent" />
        <div className="absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-ink to-transparent" />

        <motion.div
          className="flex gap-16 whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        >
          {items.map((label, i) => (
            <span
              key={i}
              className="font-serif italic text-4xl md:text-6xl text-bone/85"
            >
              {label}
              <span className="ml-16 text-bone/25">·</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
