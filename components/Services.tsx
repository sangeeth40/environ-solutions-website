"use client";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="relative bg-abyss py-32 md:py-48">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <div className="section-label mb-6"><span>Practice · 02</span></div>
            <h2 className="font-display text-display-1 leading-[0.95] max-w-3xl">
              From concept to <span className="display-italic text-emerald2">commissioning</span> — every drop, engineered.
            </h2>
          </div>
          <p className="max-w-md text-bone-dim leading-relaxed text-[15px]">
            Five disciplines under one accountable team. Skid-mounted, plant-scale, or service-only — we engineer water across its full lifecycle.
          </p>
        </div>

        <div className="space-y-4">
          {services.map((s, i) => (
            <StickyCard key={s.id} index={i} total={services.length} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StickyCard({
  number, title, kicker, blurb, points, image, index, total,
}: {
  number: string; title: string; kicker: string; blurb: string; points: string[]; image: string; index: number; total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const top = `calc(80px + ${index * 12}px)`;
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const opacity = useTransform(scrollYProgress, [0.6, 1], [1, 0.55]);

  return (
    <div ref={ref} className="sticky" style={{ top }}>
      <motion.article
        style={{ scale, opacity }}
        className="relative overflow-hidden rounded-md border border-bone/[0.08] bg-abyss-rise/80 backdrop-blur-sm"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 min-h-[420px]">
          {/* Visual */}
          <div className="md:col-span-5 relative overflow-hidden">
            <div className="media h-64 md:h-full">
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width:768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-7 p-8 md:p-12 flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="body-mono text-bone-mute text-[10px]">
                <span className="text-emerald2">{number}</span> / {String(total).padStart(2, "0")}
              </div>
              <div className="body-mono text-bone-mute text-[10px]">{kicker}</div>
            </div>

            <div className="mt-10">
              <h3 className="font-display text-display-2 leading-[1.02]">
                {title}
              </h3>
              <p className="mt-6 max-w-xl text-bone-dim text-[15px] leading-relaxed">
                {blurb}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-px bg-bone/[0.06] rounded overflow-hidden">
              {points.map((p) => (
                <div key={p} className="bg-abyss-rise px-4 py-3 text-[12.5px] text-bone-dim">
                  <span className="text-emerald2 mr-2">·</span>{p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
