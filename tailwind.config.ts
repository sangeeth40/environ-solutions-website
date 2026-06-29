import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        // "True desktop" — landscape orientation AND >= 1024px wide.
        // Used by the hero so iPad-Pro-portrait (1024×1366) keeps the
        // mobile-portrait composition instead of flipping to desktop layout.
        lscape: { raw: "(min-width: 1024px) and (orientation: landscape)" },
      },
      colors: {
        // Tokens reference CSS variables so they swap with the theme.
        abyss: {
          DEFAULT: "rgb(var(--c-bg) / <alpha-value>)",
          deep: "rgb(var(--c-bg-deep) / <alpha-value>)",
          rise: "rgb(var(--c-surface) / <alpha-value>)",
          mist: "rgb(var(--c-surface-2) / <alpha-value>)",
        },
        emerald2: {
          DEFAULT: "rgb(var(--c-green) / <alpha-value>)",
          deep: "rgb(var(--c-green-deep) / <alpha-value>)",
          mist: "rgb(var(--c-green-mist) / <alpha-value>)",
          glow: "rgb(var(--c-green-glow) / <alpha-value>)",
        },
        bone: {
          DEFAULT: "rgb(var(--c-fg) / <alpha-value>)",
          dim: "rgb(var(--c-fg-dim) / <alpha-value>)",
          mute: "rgb(var(--c-muted) / <alpha-value>)",
          steel: "rgb(var(--c-steel) / <alpha-value>)",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.045em",
        snug: "-0.02em",
        widest2: "0.32em",
      },
      fontSize: {
        "mega": ["clamp(3.5rem, 11vw, 12rem)", { lineHeight: "0.88", letterSpacing: "-0.045em" }],
        "display-1": ["clamp(2.75rem, 7.5vw, 7.5rem)", { lineHeight: "0.92", letterSpacing: "-0.04em" }],
        "display-2": ["clamp(2.25rem, 5vw, 4.75rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-3": ["clamp(1.5rem, 3vw, 2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.02em" }],
        "eyebrow": ["0.72rem", { lineHeight: "1", letterSpacing: "0.32em" }],
      },
      animation: {
        "drift-slow": "drift 28s ease-in-out infinite",
        "drift-slower": "drift 42s ease-in-out infinite reverse",
        "shimmer": "shimmer 3.5s linear infinite",
        "pulse-ring": "pulseRing 2.4s ease-out infinite",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate3d(-2%, 1%, 0) scale(1.02)" },
          "50%": { transform: "translate3d(2%, -1%, 0) scale(1.05)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.6)", opacity: "0.8" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
