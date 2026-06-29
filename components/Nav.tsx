"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks, company } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
    <header
      className={[
        "fixed inset-x-0 top-0 z-40 transition-all duration-500",
        scrolled
          ? "bg-abyss/70 backdrop-blur-xl border-b border-bone/[0.06]"
          : "bg-transparent",
      ].join(" ")}
    >
      <div className="mx-auto max-w-[1480px] px-6 lg:px-10">
        <div className="flex h-[72px] items-center justify-between">
          <Link href="#top" aria-label="Environ Solutions" className="group flex items-center gap-3">
            <div className="relative w-9 h-9 rounded-full overflow-hidden bg-[#F2F5F3]">
              <Image
                src="/environ_solutions_logo.png"
                alt="Environ Solutions"
                fill
                sizes="36px"
                className="object-contain p-1"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-[15px] tracking-tight text-bone">Environ</span>
              <span className="hidden sm:block body-mono text-[9px] text-bone-mute mt-0.5 whitespace-nowrap">SOLUTIONS · EST. {company.foundedYear}</span>
              <span className="sm:hidden body-mono text-[9px] text-bone-mute mt-0.5 whitespace-nowrap">SOLUTIONS</span>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 lg:gap-7 xl:gap-10">
            {navLinks.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[12px] lg:text-[13px] text-bone/80 hover:text-emerald2 link-underline flex items-center gap-1.5 lg:gap-2 transition-colors whitespace-nowrap"
              >
                <span className="body-mono text-[9px] lg:text-[10px] text-bone-mute">
                  /0{i + 1}
                </span>
                {l.label}
              </Link>
            ))}
            <ThemeToggle />
            <Link href="#contact" className="btn-emerald text-[12px] lg:text-[13px] py-2 lg:py-2.5 px-3 lg:px-4 whitespace-nowrap">
              <span className="hidden xl:inline">Request a survey</span>
              <span className="xl:hidden">Survey</span>
              <ArrowRight />
            </Link>
          </nav>

          <div className="lg:hidden flex items-center gap-3">
            <ThemeToggle />
            <button
              aria-label="Toggle menu"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-bone/15"
            >
              <span className="sr-only">Menu</span>
              <div className="relative h-3 w-5">
                <span className={`absolute left-0 top-0 h-px w-5 bg-bone transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`absolute left-0 bottom-0 h-px w-5 bg-bone transition-transform duration-300 ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

    </header>
    <AnimatePresence>
        {open && (
          <motion.div
            key="drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 bg-abyss/95 backdrop-blur-2xl border-t border-bone/[0.06] overflow-y-auto"
          >
            <div className="px-6 pt-6 pb-10 flex flex-col min-h-full">
              <div className="body-mono text-[10px] text-bone-mute mb-2">Menu</div>
              <div className="hairline-emerald w-12 mb-2" />

              <nav className="mt-2 -mx-6">
                {navLinks.map((l, i) => (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + i * 0.06, duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between px-6 py-5 border-b border-bone/[0.08] active:bg-bone/[0.03] transition-colors"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="body-mono text-emerald2 text-[10px]">/0{i + 1}</span>
                        <span className="font-sans font-light tracking-snug text-[24px] leading-none text-bone group-hover:text-emerald2 transition-colors">
                          {l.label}
                        </span>
                      </div>
                      <ArrowRight />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.06 + navLinks.length * 0.06, duration: 0.5 }}
                className="mt-8"
              >
                <Link
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="btn-emerald w-full justify-center text-[14px]"
                >
                  Request a survey
                  <ArrowRight />
                </Link>
              </motion.div>

              <div className="mt-auto pt-12">
                <div className="hairline mb-6" />
                <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                  <div>
                    <div className="body-mono text-emerald2 text-[9px] mb-2">Direct line</div>
                    <a
                      href={`tel:${company.contact.phoneRaw}`}
                      onClick={() => setOpen(false)}
                      className="block font-sans font-light text-[14px] tracking-tight text-bone hover:text-emerald2 transition-colors"
                    >
                      {company.contact.phone}
                    </a>
                  </div>
                  <div>
                    <div className="body-mono text-emerald2 text-[9px] mb-2">Studio</div>
                    <p className="font-sans font-light text-[14px] tracking-tight text-bone leading-snug">
                      {company.hq.city}<br />
                      {company.hq.state}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <div className="body-mono text-emerald2 text-[9px] mb-2">Enquiries</div>
                    <a
                      href={`mailto:${company.contact.emailSales}`}
                      onClick={() => setOpen(false)}
                      className="block font-sans font-light text-[14px] tracking-tight text-bone hover:text-emerald2 transition-colors break-all"
                    >
                      {company.contact.emailSales}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
