"use client";
import { motion } from "framer-motion";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section className="relative bg-abyss py-24 md:py-32 border-t border-bone/[0.06]">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-y-10 md:gap-8 md:items-center">
          <div className="col-span-12 md:col-span-3">
            <div className="section-label mb-4"><span>Compliance</span></div>
            <p className="font-display text-display-3 leading-tight">
              Built to <span className="display-italic text-emerald2">code</span>, by design.
            </p>
          </div>
          <div className="col-span-12 md:col-span-9">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-bone/[0.08] border border-bone/[0.08] rounded-md overflow-hidden">
              {certifications.map((c, i) => (
                <motion.div
                  key={c.code}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="bg-abyss-rise px-6 py-6 flex flex-col gap-2"
                >
                  <span className="body-mono text-emerald2 text-[10px]">CERT · 0{i + 1}</span>
                  <span className="font-display text-[20px] tracking-tight">{c.code}</span>
                  <span className="text-bone-mute text-[12.5px]">{c.scope}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
