"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { capabilities } from "@/lib/data";

const phases = [
  "https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1505672678657-cc7037095e60?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1581094488379-6d3b1b9fbbf9?auto=format&fit=crop&w=1600&q=80",
];

export default function Capabilities() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section ref={ref} className="relative bg-abyss py-20 md:py-24">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="mb-8 md:mb-10">
          <h2 className="font-display text-display-1 max-w-4xl leading-[0.95]">
            One team, the{" "}
            <span className="display-italic text-emerald2">whole</span>{" "}
            lifecycle.
          </h2>
        </div>

        <div className="grid grid-cols-12 gap-y-10 md:gap-8">
          {/* Sticky media column */}
          <div className="hidden md:block md:col-span-6">
            <div className="sticky top-24">
              <div className="relative aspect-[41/40] rounded-md overflow-hidden border border-bone/[0.08]">
                {phases.map((src, i) => (
                  <Phase
                    key={src}
                    src={src}
                    i={i}
                    total={phases.length}
                    progress={scrollYProgress}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-abyss-deep/60 via-transparent to-transparent" />
                <div className="absolute top-5 left-5 body-mono text-emerald2 text-[10px]">
                  Site Diary · Phase
                </div>
                <PhaseLabel progress={scrollYProgress} total={phases.length} />
              </div>
            </div>
          </div>

          {/* Steps column */}
          <div className="col-span-12 md:col-span-6 space-y-16 md:space-y-32 md:pt-24">
            {capabilities.map((c, i) => (
              <Step
                key={c.title}
                index={i}
                total={capabilities.length}
                {...c}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Phase({
  src,
  i,
  total,
  progress,
}: {
  src: string;
  i: number;
  total: number;
  progress: any;
}) {
  const start = i / total;
  const end = (i + 1) / total;
  const opacity = useTransform(
    progress,
    [Math.max(0, start - 0.05), start, end, Math.min(1, end + 0.05)],
    [0, 1, 1, 0],
  );
  const scale = useTransform(progress, [start, end], [1.05, 1]);
  return (
    <motion.div style={{ opacity, scale }} className="absolute inset-0">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${src})` }}
      />
    </motion.div>
  );
}

function PhaseLabel({ progress, total }: { progress: any; total: number }) {
  const idx = useTransform(progress, (v: number) =>
    String(Math.min(total - 1, Math.floor(v * total)) + 1).padStart(2, "0"),
  );
  return (
    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
      <motion.span className="font-display text-7xl leading-none text-bone tabular">
        {idx}
      </motion.span>
      <span className="body-mono text-bone-dim text-[10px]">
        / {String(total).padStart(2, "0")}
      </span>
    </div>
  );
}

function Step({
  index,
  total,
  title,
  body,
}: {
  index: number;
  total: number;
  title: string;
  body: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1] }}
      className="border-t border-bone/[0.1] pt-6"
    >
      <div className="flex items-baseline gap-5">
        <span className="body-mono text-emerald2 text-[10px]">
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(total).padStart(2, "0")}
        </span>
        <span className="hairline-emerald flex-1" />
      </div>
      <h3 className="mt-6 font-display text-display-3">{title}</h3>
      <p className="mt-4 text-bone-dim text-[15px] leading-relaxed max-w-lg">
        {body}
      </p>
    </motion.div>
  );
}
