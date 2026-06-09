"use client";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="projects" className="relative bg-abyss-deep py-32 md:py-48 border-t border-bone/[0.06]">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="section-label mb-6"><span>Selected work</span></div>
            <h2 className="font-display text-display-1 max-w-3xl leading-[0.95]">
              A few of the <span className="display-italic text-emerald2">plants</span><br/> we have signed off.
            </h2>
          </div>
          <a href="#contact" className="btn-ghost self-start md:self-end" data-cursor="hover">
            See the project ledger
          </a>
        </div>

        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {projects.map((p, i) => (
            <Card key={p.title} index={i} {...p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ title, place, image, index }: { title: string; place: string; image: string; index: number }) {
  // Editorial layout: alternate spans
  const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7", "md:col-span-6", "md:col-span-6"];
  const span = spans[index] || "md:col-span-6";
  const aspect = index % 3 === 0 ? "aspect-[16/10]" : "aspect-[4/3]";

  return (
    <motion.a
      href="#contact"
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay: index * 0.05 }}
      className={`col-span-12 ${span} group relative block`}
      data-cursor="hover"
    >
      <div className={`media ${aspect}`}>
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[1400ms] ease-out group-hover:scale-105"
          style={{ backgroundImage: `url(${image})` }}
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-6">
        <div>
          <h3 className="font-display text-[24px] md:text-[28px] tracking-tight">{title}</h3>
          <div className="body-mono text-bone-mute text-[10px] mt-1">{place}</div>
        </div>
        <span className="body-mono text-emerald2 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          PROJ-{String(index + 1).padStart(3, "0")} →
        </span>
      </div>
    </motion.a>
  );
}
