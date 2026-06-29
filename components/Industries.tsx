"use client";
import Image from "next/image";
import { clients } from "@/lib/data";

export default function Industries() {
  // Duplicate the row so the marquee loops seamlessly.
  const row = [...clients, ...clients];

  return (
    <section className="relative bg-abyss-deep py-28 md:py-36 border-y border-bone/[0.06] overflow-hidden">
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10 mb-14 md:mb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="section-label mb-6">
              <span>Clients served</span>
            </div>
            <h2 className="font-display text-display-2 max-w-2xl">
              Trusted by the{" "}
              <span className="display-italic text-emerald2">teams</span> we
              engineer water for.
            </h2>
          </div>
        </div>
      </div>

      {/* Edge fade masks — keep the marquee feeling continuous and expensive. */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 w-24 md:w-40 z-10 pointer-events-none bg-gradient-to-r from-abyss-deep to-transparent" />
        <div className="absolute inset-y-0 right-0 w-24 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-abyss-deep to-transparent" />

        <div className="marquee py-2">
          <div className="marquee-track marquee-reverse">
            {row.map((c, i) => (
              <div
                key={`${c.name}-${i}`}
                className="shrink-0 px-4 md:px-5 flex items-center"
              >
                <div
                  className="client-tile relative w-[200px] h-[110px] md:w-[240px] md:h-[130px] bg-white flex items-center justify-center p-5 overflow-hidden"
                  title={c.name}
                >
                  <Image
                    src={c.src}
                    alt={c.name}
                    fill
                    sizes="(max-width:768px) 200px, 240px"
                    className="object-contain client-logo p-3"
                    priority={i < clients.length}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
