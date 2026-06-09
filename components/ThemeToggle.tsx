"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

type Theme = "dark" | "light";

export default function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const [theme, setThemeState] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = (document.documentElement.getAttribute("data-theme") as Theme) || "dark";
    setThemeState(t);
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("environ-theme", next);
    } catch {}
  };

  // Avoid hydration mismatch — render an empty shell pre-mount
  if (!mounted) {
    return (
      <span
        aria-hidden
        className={`inline-block ${compact ? "h-9 w-[68px]" : "h-9 w-[68px]"} rounded-full border border-bone/[0.12]`}
      />
    );
  }

  const isLight = theme === "light";

  return (
    <button
      type="button"
      onClick={toggle}
      data-cursor="hover"
      aria-label={`Switch to ${isLight ? "dark" : "light"} theme`}
      aria-pressed={isLight}
      title={isLight ? "Switch to dark" : "Switch to light"}
      className="group relative inline-flex items-center h-9 w-[68px] rounded-full border border-bone/[0.18] bg-bone/[0.04] backdrop-blur-md hover:border-emerald2/50 transition-colors duration-300 overflow-hidden"
    >
      {/* Sliding emerald pill */}
      <motion.span
        aria-hidden
        layout
        initial={false}
        animate={{ x: isLight ? 32 : 0 }}
        transition={{ type: "spring", stiffness: 460, damping: 32 }}
        className="absolute top-1 left-1 h-7 w-7 rounded-full"
        style={{ background: "rgb(var(--c-btn-bg))" }}
      />

      {/* Icons */}
      <span className="relative z-10 flex w-full items-center justify-between px-2">
        <MoonIcon active={!isLight} />
        <SunIcon active={isLight} />
      </span>
    </button>
  );
}

function MoonIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      style={{ color: active ? "rgb(var(--c-btn-fg))" : "rgb(var(--c-muted))" }}
      className="transition-colors duration-300"
      aria-hidden
    >
      <path
        d="M12 8.4A4.6 4.6 0 0 1 5.6 2 5.4 5.4 0 1 0 12 8.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SunIcon({ active }: { active: boolean }) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      style={{ color: active ? "rgb(var(--c-btn-fg))" : "rgb(var(--c-muted))" }}
      className="transition-colors duration-300"
      aria-hidden
    >
      <circle cx="7" cy="7" r="2.4" fill="currentColor" />
      <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <line x1="7" y1="1.2" x2="7" y2="2.6" />
        <line x1="7" y1="11.4" x2="7" y2="12.8" />
        <line x1="1.2" y1="7" x2="2.6" y2="7" />
        <line x1="11.4" y1="7" x2="12.8" y2="7" />
        <line x1="3" y1="3" x2="4" y2="4" />
        <line x1="10" y1="10" x2="11" y2="11" />
        <line x1="3" y1="11" x2="4" y2="10" />
        <line x1="10" y1="4" x2="11" y2="3" />
      </g>
    </svg>
  );
}
