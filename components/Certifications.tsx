"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { certifications } from "@/lib/data";

export default function Certifications() {
  return (
    <section className="bg-bone py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid md:grid-cols-12 gap-y-10 md:gap-x-12 items-end">
          <Reveal as="div" className="md:col-span-6">
            <div className="text-[11px] uppercase tracking-[0.28em] text-muted">
              Compliance
            </div>
            <h2 className="mt-5 font-serif text-display-2 text-ink">
              Engineered to the <span className="italic">highest standards.</span>
            </h2>
          </Reveal>
          <Reveal as="div" delay={0.1} className="md:col-span-6">
            <p className="text-[16px] leading-relaxed text-muted max-w-md md:ml-auto">
              Every plant, product and process we deliver is built and audited
              against the international and Indian standards below.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-3 gap-px bg-ink/10 border border-ink/10">
          {certifications.map((c, i) => (
            <motion.div
              key={c.code}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-bone p-8 md:p-10 flex flex-col gap-2 hover:bg-bone-2 transition-colors duration-300"
            >
              <span className="font-serif text-2xl md:text-3xl text-ink">
                {c.code}
              </span>
              <span className="text-[12px] uppercase tracking-[0.2em] text-muted">
                {c.scope}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
