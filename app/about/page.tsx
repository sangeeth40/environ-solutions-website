import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import StatsBand from "@/components/StatsBand";
import Certifications from "@/components/Certifications";
import { values, company } from "@/lib/data";

export const metadata: Metadata = {
  title: "About — Environ Solutions",
  description:
    "Established in 2010 in Kerala, Environ Solutions designs, builds and maintains water treatment systems for industry and community across India.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero />
      <Story />
      <VisionMission />
      <StatsBand />
      <Values />
      <Certifications />
      <CTASection />
    </>
  );
}

function PageHero() {
  return (
    <section className="relative bg-ink text-bone pt-[160px] md:pt-[200px] pb-24 md:pb-32 overflow-hidden grain">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(70% 60% at 10% 0%, rgba(79,179,217,0.18) 0%, rgba(79,179,217,0) 55%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-[11px] uppercase tracking-[0.28em] text-bone/55">
            About
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-6 font-serif text-display-1 max-w-4xl">
            A practice built around water, <span className="italic">since 2010.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-bone/70">
            From a single workshop in Kochi to projects across India — our
            engineers, our systems and our standards have grown together.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function Story() {
  return (
    <section className="bg-bone py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid md:grid-cols-12 gap-y-12 md:gap-x-12">
          <Reveal as="div" className="md:col-span-5">
            <div className="text-[11px] uppercase tracking-[0.28em] text-muted">
              Our story
            </div>
            <h2 className="mt-5 font-serif text-display-2 text-ink">
              In-house. <span className="italic">Accountable. End to end.</span>
            </h2>
          </Reveal>
          <Reveal as="div" delay={0.12} className="md:col-span-7 space-y-6 text-[16.5px] leading-relaxed text-muted">
            <p>
              Environ Solutions is a water treatment and environmental
              engineering practice headquartered in Kochi, Kerala. We design,
              manufacture, install and maintain cutting-edge water systems for
              residential, commercial and industrial clients across India.
            </p>
            <p>
              Every project is delivered by our own engineers and environmental
              specialists — no subcontractor chain, no diluted accountability.
              From a domestic RO unit to a multi-thousand-litre industrial
              effluent plant, you work with one team from concept to AMC.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function VisionMission() {
  return (
    <section className="bg-ink text-bone py-24 md:py-32 relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 50% at 90% 100%, rgba(79,179,217,0.16) 0%, rgba(79,179,217,0) 60%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <Reveal as="div">
            <div className="text-[11px] uppercase tracking-[0.28em] text-bone/55">
              Vision
            </div>
            <p className="mt-6 font-serif text-display-3 text-bone leading-tight">
              To be India's most trusted water engineering practice — ensuring
              every home, industry and community has access to{" "}
              <span className="italic">clean, safe, sustainable water.</span>
            </p>
          </Reveal>
          <Reveal as="div" delay={0.12}>
            <div className="text-[11px] uppercase tracking-[0.28em] text-bone/55">
              Mission
            </div>
            <ul className="mt-6 space-y-5 text-[16px] leading-relaxed text-bone/80">
              <li className="flex gap-4">
                <span className="font-serif italic text-aqua/80 shrink-0">i.</span>
                Deliver high-quality, cost-effective treatment solutions to every sector.
              </li>
              <li className="flex gap-4">
                <span className="font-serif italic text-aqua/80 shrink-0">ii.</span>
                Promote sustainability through responsible water management.
              </li>
              <li className="flex gap-4">
                <span className="font-serif italic text-aqua/80 shrink-0">iii.</span>
                Build long-term client relationships through exceptional service.
              </li>
              <li className="flex gap-4">
                <span className="font-serif italic text-aqua/80 shrink-0">iv.</span>
                Continuously innovate by adopting the latest treatment technologies.
              </li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Values() {
  return (
    <section className="bg-bone py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-[11px] uppercase tracking-[0.28em] text-muted">
            Principles
          </div>
          <h2 className="mt-5 font-serif text-display-2 text-ink max-w-2xl">
            Four values, applied to <span className="italic">every project.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-ink/10 border border-ink/10">
          {values.map((v, i) => (
            <Reveal
              key={v.title}
              delay={i * 0.08}
              as="div"
              className="bg-bone p-8 md:p-10 min-h-[220px] flex flex-col justify-between"
            >
              <div className="text-[11px] uppercase tracking-[0.24em] text-aqua-deep">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div>
                <h3 className="font-serif text-2xl md:text-3xl text-ink">
                  {v.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                  {v.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
