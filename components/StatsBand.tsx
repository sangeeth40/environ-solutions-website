"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { stats } from "@/lib/data";

export default function StatsBand() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="bg-bone py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="hairline mb-16" />
        <div
          ref={ref}
          className="grid grid-cols-2 md:grid-cols-4 gap-y-12 md:gap-y-0"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="md:border-l md:first:border-l-0 md:border-ink/10 md:px-8 first:pl-0"
            >
              <div className="font-serif text-display-2 leading-none text-ink">
                {s.value}
              </div>
              <div className="mt-3 text-[12px] uppercase tracking-[0.22em] text-muted">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
        <div className="hairline mt-16" />
      </div>
    </section>
  );
}
