"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { whyUs } from "@/lib/data";

export default function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const y2 = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);

  return (
    <section id="why-us" ref={ref} className="relative bg-abyss py-32 md:py-48 overflow-hidden">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-y-12 md:gap-10">
          {/* Image collage */}
          <div className="col-span-12 md:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <motion.div style={{ y: y1 }} className="space-y-4">
                <div className="media aspect-[3/4]">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url(https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1200&q=80)" }}
                  />
                </div>
                <div className="media aspect-square">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url(https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1200&q=80)" }}
                  />
                </div>
              </motion.div>
              <motion.div style={{ y: y2 }} className="space-y-4 mt-12">
                <div className="media aspect-square">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url(https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&w=1200&q=80)" }}
                  />
                </div>
                <div className="media aspect-[3/4]">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url(https://images.unsplash.com/photo-1559825481-12a05cc00344?auto=format&fit=crop&w=1200&q=80)" }}
                  />
                </div>
              </motion.div>
            </div>
          </div>

          {/* Copy */}
          <div className="col-span-12 md:col-span-6 md:pl-8 flex flex-col justify-center">
            <div className="section-label mb-6"><span>Why Environ</span></div>
            <h2 className="font-display text-display-1 leading-[0.95] mb-12">
              The work outlives <span className="display-italic text-emerald2">the contract</span>.
            </h2>

            <div className="space-y-8">
              {whyUs.map((w, i) => (
                <motion.div
                  key={w.k}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-15%" }}
                  transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1], delay: i * 0.08 }}
                  className="border-t border-bone/[0.1] pt-5 flex gap-6"
                >
                  <span className="body-mono text-emerald2 text-[10px] pt-1.5 shrink-0">{w.k}</span>
                  <div>
                    <h3 className="font-display text-[22px] tracking-tight">{w.t}</h3>
                    <p className="mt-2 text-bone-dim text-[14.5px] leading-relaxed">{w.b}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
