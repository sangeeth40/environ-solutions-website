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
              <span className="body-mono text-[9px] text-bone-mute mt-0.5">SOLUTIONS · EST. {company.foundedYear}</span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-[13px] text-bone/80 hover:text-emerald2 link-underline flex items-center gap-2 transition-colors"
              >
                <span className="body-mono text-[10px] text-bone-mute">
                  /0{i + 1}
                </span>
                {l.label}
              </Link>
            ))}
            <ThemeToggle />
            <Link href="#contact" className="btn-emerald text-[13px] py-2.5 px-4">
              Request a survey
              <ArrowRight />
            </Link>
          </nav>

          <div className="md:hidden flex items-center gap-3">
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

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden bg-abyss-rise border-t border-bone/5"
          >
            <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col gap-6">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-display italic text-4xl text-bone"
                >
                  {l.label}
                </Link>
              ))}
              <Link href="#contact" onClick={() => setOpen(false)} className="btn-emerald justify-center">
                Request a survey
                <ArrowRight />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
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
