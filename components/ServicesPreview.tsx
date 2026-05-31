"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { services } from "@/lib/data";

export default function ServicesPreview() {
  return (
    <section className="bg-bone py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid md:grid-cols-12 gap-y-10 md:gap-x-12 items-end">
          <Reveal as="div" className="md:col-span-7">
            <div className="text-[11px] uppercase tracking-[0.28em] text-muted">
              What we do
            </div>
            <h2 className="mt-5 font-serif text-display-2 text-ink">
              Four practices. <span className="italic">One standard.</span>
            </h2>
          </Reveal>
          <Reveal as="div" delay={0.1} className="md:col-span-5">
            <p className="text-[16px] leading-relaxed text-muted">
              From municipal-scale plants to a single hotel pool, every system
              is designed, built and maintained by our own engineers — under
              ISO, BIS and CPCB standards.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 md:mt-24 divide-y divide-ink/10 border-y border-ink/10">
          {services.map((s, i) => (
            <ServiceRow key={s.id} i={i} {...s} />
          ))}
        </div>

        <Reveal className="mt-14 flex justify-center">
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 rounded-full border border-ink/20 px-6 py-3 text-[14px] text-ink hover:bg-ink hover:text-bone transition-colors cursor-pointer"
          >
            View all services
            <Arrow />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceRow({
  number,
  title,
  kicker,
  blurb,
  i,
}: {
  number: string;
  title: string;
  kicker: string;
  blurb: string;
  i: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group grid md:grid-cols-12 gap-y-4 md:gap-x-10 py-10 md:py-14 relative"
    >
      {/* Hover wash */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,31,51,0.025) 0%, rgba(11,31,51,0) 60%)",
        }}
      />
      <div className="md:col-span-1 text-[12px] tracking-[0.22em] text-muted/70">
        {number}
      </div>
      <div className="md:col-span-5">
        <div className="text-[11px] uppercase tracking-[0.24em] text-aqua-deep">
          {kicker}
        </div>
        <h3 className="mt-2 font-serif text-display-3 text-ink">{title}</h3>
      </div>
      <p className="md:col-span-5 text-[15.5px] leading-relaxed text-muted md:max-w-md">
        {blurb}
      </p>
      <div className="md:col-span-1 self-end md:self-center justify-self-end opacity-60 group-hover:opacity-100 transition-opacity">
        <Arrow />
      </div>
    </motion.div>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 14 14" fill="none" aria-hidden>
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
