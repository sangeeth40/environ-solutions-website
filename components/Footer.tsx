"use client";
import { company, navLinks } from "@/lib/data";
import { useEffect, useState } from "react";

export default function Footer() {
  return (
    <footer className="relative bg-abyss-deep border-t border-bone/[0.06]">
      {/* HUGE wordmark */}
      <div className="relative overflow-hidden">
        <div className="mx-auto max-w-[1480px] px-6 lg:px-10 pt-16 pb-8">
          <div className="font-display text-[clamp(4rem,18vw,16rem)] leading-[0.85] tracking-tightest text-bone select-none">
            Environ<span className="display-italic text-emerald2">.</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1480px] px-6 lg:px-10 pb-10">
        <div className="hairline mb-12" />

        <div className="grid grid-cols-12 gap-y-10 md:gap-8">
          <div className="col-span-12 md:col-span-5">
            <p className="font-display text-display-3 leading-tight max-w-md">
              Clean water.{" "}
              <span className="display-italic text-emerald2">Sustainable</span>{" "}
              future.
            </p>
            <p className="mt-6 text-[14px] text-bone-dim max-w-sm leading-relaxed">
              {company.hq.line1}, {company.hq.line2}, {company.hq.city} —{" "}
              {company.hq.pin}, {company.hq.state}, {company.hq.country}.
            </p>
          </div>

          <div className="col-span-6 md:col-span-3">
            <div className="body-mono text-bone-mute text-[10px] mb-5">
              Navigate
            </div>
            <ul className="space-y-3 text-[14px]">
              <li>
                <a href="#top" className="link-underline hover:text-emerald2">
                  Top
                </a>
              </li>
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="link-underline hover:text-emerald2"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-6 md:col-span-4">
            <div className="body-mono text-bone-mute text-[10px] mb-5">
              Direct lines
            </div>
            <ul className="space-y-3 text-[13px] sm:text-[14px] break-words">
              <li>
                <a
                  href={`tel:${company.contact.phoneRaw}`}
                  className="link-underline hover:text-emerald2"
                >
                  {company.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.contact.emailSales}`}
                  className="link-underline hover:text-emerald2 break-all"
                >
                  {company.contact.emailSales}
                </a>
              </li>
              <li>
                <a
                  href={company.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline hover:text-emerald2"
                >
                  LinkedIn ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hairline mt-16 mb-6" />

        <div className="flex flex-col md:flex-row justify-between gap-4 body-mono text-[10px] text-bone-mute">
          <div>
            © {new Date().getFullYear()} {company.name}. All rights reserved.
          </div>
          <Clock />
          <div>v1.0 · F-202509 · Designed in Kochi</div>
        </div>
      </div>
    </footer>
  );
}

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      const t = new Date().toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      });
      setTime(t);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="tabular">
      <span className="text-emerald2 mr-2">●</span> Kochi · {time || "—:—:—"}{" "}
      IST
    </div>
  );
}
