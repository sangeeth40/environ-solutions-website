import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services — Environ Solutions",
  description:
    "RO plants, wastewater treatment, filtration and pool systems — engineered, installed and maintained end-to-end by Environ Solutions.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero />

      <section className="bg-bone pb-24 md:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="space-y-24 md:space-y-32">
            {services.map((s, i) => (
              <ServiceBlock key={s.id} {...s} flip={i % 2 === 1} index={i} />
            ))}
          </div>

          <Reveal className="mt-28 md:mt-36">
            <div className="hairline mb-12" />
            <div className="grid md:grid-cols-12 gap-y-6 md:gap-x-10 items-end">
              <div className="md:col-span-7">
                <div className="text-[11px] uppercase tracking-[0.28em] text-muted">
                  And also
                </div>
                <h3 className="mt-4 font-serif text-display-3 text-ink">
                  AMC, water quality testing & product supply.
                </h3>
              </div>
              <p className="md:col-span-5 text-[15.5px] leading-relaxed text-muted">
                Annual maintenance contracts, IS 10500-compliant testing, and a
                full catalogue of membranes, pumps, vessels, UV systems and
                consumables — supplied alongside every project.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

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
            "radial-gradient(70% 60% at 80% 10%, rgba(79,179,217,0.18) 0%, rgba(79,179,217,0) 60%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="text-[11px] uppercase tracking-[0.28em] text-bone/55">
            Services
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mt-6 font-serif text-display-1 max-w-4xl">
            End-to-end water and wastewater systems,{" "}
            <span className="italic">designed in-house.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-bone/70">
            Four core practices, one engineering team. From feasibility and
            design to commissioning and ongoing maintenance — without handing
            you off to subcontractors.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ServiceBlock({
  number,
  title,
  kicker,
  blurb,
  points,
  flip,
  index,
}: {
  number: string;
  title: string;
  kicker: string;
  blurb: string;
  points: string[];
  flip: boolean;
  index: number;
}) {
  return (
    <Reveal delay={index * 0.05} className="grid md:grid-cols-12 gap-y-10 md:gap-x-10 items-center">
      <div className={`md:col-span-7 ${flip ? "md:order-2" : ""}`}>
        <Visual flip={flip} hue={index} />
      </div>
      <div className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
        <div className="font-serif text-aqua-deep/70 text-2xl">{number}</div>
        <div className="mt-3 text-[11px] uppercase tracking-[0.26em] text-muted">
          {kicker}
        </div>
        <h2 className="mt-4 font-serif text-display-2 text-ink">{title}</h2>
        <p className="mt-6 text-[16px] leading-relaxed text-muted max-w-md">
          {blurb}
        </p>
        <ul className="mt-8 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-[14.5px] text-ink/85">
              <span
                aria-hidden
                className="mt-2 inline-block h-px w-5 bg-ink/40"
              />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}

function Visual({ flip, hue }: { flip: boolean; hue: number }) {
  // Editorial visual block: layered translucent shapes — pure CSS/SVG, lightweight
  const palettes = [
    { from: "#0B1F33", to: "#1B3D5E" },
    { from: "#1B3D5E", to: "#4FB3D9" },
    { from: "#0B1F33", to: "#4FB3D9" },
    { from: "#1B3D5E", to: "#0B1F33" },
  ];
  const p = palettes[hue % palettes.length];
  return (
    <div
      className="relative aspect-[5/4] md:aspect-[6/4] w-full overflow-hidden rounded-2xl"
      style={{
        background: `linear-gradient(${flip ? "210deg" : "150deg"}, ${p.from}, ${p.to})`,
      }}
    >
      {/* Grain */}
      <div className="absolute inset-0 grain" />
      {/* Concentric rings */}
      <svg
        viewBox="0 0 600 480"
        className="absolute inset-0 w-full h-full opacity-70"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden
      >
        <defs>
          <radialGradient id={`ring-${hue}`} cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor="#F5F1E8" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#F5F1E8" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#F5F1E8" stopOpacity="0" />
          </radialGradient>
        </defs>
        {[0.5, 0.68, 0.86, 1.05, 1.25].map((r, i) => (
          <circle
            key={i}
            cx="300"
            cy="270"
            r={120 * r}
            fill="none"
            stroke="#F5F1E8"
            strokeOpacity={0.08 + i * 0.02}
            strokeWidth="1"
          />
        ))}
        <circle cx="300" cy="270" r="90" fill={`url(#ring-${hue})`} />
      </svg>
      {/* Slow wave inside */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-[-10%] w-[120%] h-[55%] opacity-60 animate-wave-slow"
        aria-hidden
      >
        <path
          d="M0,120 C220,80 420,170 680,130 C920,94 1100,180 1320,140 C1380,128 1410,132 1440,130 L1440,220 L0,220 Z"
          fill="#4FB3D9"
          fillOpacity="0.25"
        />
      </svg>
    </div>
  );
}
