import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0B1F33",
          50: "#E6EAEF",
          100: "#B8C2CC",
          900: "#06121F",
        },
        aqua: {
          DEFAULT: "#4FB3D9",
          deep: "#0369A1",
          mist: "#D6ECF5",
        },
        bone: {
          DEFAULT: "#F5F1E8",
          2: "#EFEADC",
        },
        muted: {
          DEFAULT: "#5B6B7B",
          soft: "#94A3B8",
        },
      },
      fontFamily: {
        serif: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        snug: "-0.02em",
      },
      fontSize: {
        "display-1": ["clamp(2.75rem, 7vw, 6.5rem)", { lineHeight: "0.95", letterSpacing: "-0.04em" }],
        "display-2": ["clamp(2.25rem, 5vw, 4.5rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-3": ["clamp(1.75rem, 3.5vw, 3rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(11,31,51,0.04), 0 8px 24px rgba(11,31,51,0.06)",
        lift: "0 2px 4px rgba(11,31,51,0.06), 0 24px 48px rgba(11,31,51,0.10)",
      },
      animation: {
        "wave-slow": "wave 14s ease-in-out infinite",
        "wave-slower": "wave 22s ease-in-out infinite reverse",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        wave: {
          "0%, 100%": { transform: "translateX(-2%)" },
          "50%": { transform: "translateX(2%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
