"use client";
import { industries } from "@/lib/data";

export default function Industries() {
  return (
    <section className="relative bg-abyss-deep py-32 md:py-40 border-y border-bone/[0.06] overflow-hidden">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10 mb-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="section-label mb-6"><span>Sectors served</span></div>
            <h2 className="font-display text-display-2 max-w-2xl">
              Practiced across <span className="display-italic text-emerald2">ten</span> sectors that depend on water.
            </h2>
          </div>
          <p className="max-w-sm text-bone-dim text-[15px] leading-relaxed">
            Every sector carries its own water profile and compliance regime. We design to each.
          </p>
        </div>
      </div>

      {/* Marquee row 1 */}
      <div className="marquee py-6">
        <div className="marquee-track">
          {[...industries, ...industries].map((s, i) => (
            <span key={i} className="flex items-center gap-6 font-display text-[clamp(2.5rem,6vw,5rem)] leading-none whitespace-nowrap">
              <Dot />
              <span className={i % 2 ? "display-italic text-emerald2" : "text-bone"}>{s}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Marquee row 2 (reverse via reversed array) */}
      <div className="marquee py-6 opacity-50">
        <div className="marquee-track" style={{ animationDirection: "reverse", animationDuration: "52s" }}>
          {[...industries.slice().reverse(), ...industries.slice().reverse()].map((s, i) => (
            <span key={i} className="flex items-center gap-6 font-display text-[clamp(1.75rem,4vw,3rem)] leading-none whitespace-nowrap text-bone-dim">
              <Dot small />
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Dot({ small = false }: { small?: boolean }) {
  return (
    <svg width={small ? 12 : 18} height={small ? 12 : 18} viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="1.6" fill="#2DD4A5" />
      <circle cx="9" cy="9" r="7.5" stroke="#2DD4A5" strokeOpacity="0.35" />
    </svg>
  );
}
