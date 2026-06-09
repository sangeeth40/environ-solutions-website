"use client";
import { motion, useInView, useMotionValue, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { numbers } from "@/lib/data";

export default function Numbers() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="relative atmos py-32 md:py-48 overflow-hidden">
      {/* Background image w/ heavy treatment */}
      <div className="absolute inset-0 opacity-[0.15] mix-blend-luminosity">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1559825481-12a05cc00344?auto=format&fit=crop&w=2200&q=80')",
          }}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-abyss via-transparent to-abyss" />

      <div ref={ref} className="relative mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="section-label mb-6"><span>Practice · 03</span></div>
            <h2 className="font-display text-display-2 max-w-2xl">
              Counted, audited and <span className="display-italic text-emerald2">documented</span>.
            </h2>
          </div>
          <p className="max-w-sm text-bone-dim text-[15px] leading-relaxed">
            Numbers that compound — drawn from plants that are still running today.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-bone/[0.08] border border-bone/[0.08] rounded-md overflow-hidden">
          {numbers.map((n, i) => (
            <Tile key={n.label} {...n} delay={i * 0.15} active={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Tile({ v, suffix, label, k, delay, active }: { v: number; suffix: string; label: string; k: string; delay: number; active: boolean }) {
  const [display, setDisplay] = useState(0);
  const mv = useMotionValue(0);

  useEffect(() => {
    if (!active) return;
    const controls = animate(mv, v, {
      duration: 2.2,
      delay,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (val) => setDisplay(Math.round(val)),
    });
    return () => controls.stop();
  }, [active, v, delay, mv]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={active ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
      className="bg-abyss/70 backdrop-blur-sm p-8 md:p-10 min-h-[260px] flex flex-col justify-between group"
    >
      <div className="font-display text-[clamp(2.25rem,4.25vw,4.5rem)] leading-[0.95] tabular text-bone group-hover:text-emerald2 transition-colors duration-500 whitespace-nowrap">
        {display.toLocaleString("en-IN")}
        <span className="text-emerald2 whitespace-nowrap">{suffix}</span>
      </div>
      <div>
        <div className="font-display text-[18px] tracking-tight">{label}</div>
        <div className="mt-2 body-mono text-bone-mute text-[10px]">{k}</div>
      </div>
    </motion.div>
  );
}
