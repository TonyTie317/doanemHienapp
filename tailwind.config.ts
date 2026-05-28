import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./modules/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#0EA5E9",
          dark: "#0284C7",
          deep: "#0C4A6E",
          soft: "#E0F2FE",
          mist: "#F0F9FF",
        },
        accent: {
          DEFAULT: "#F97316",
          dark: "#EA580C",
          soft: "#FFEDD5",
        },
        aurora: {
          sky: "#38BDF8",
          violet: "#A78BFA",
          mint: "#34D399",
          peach: "#FB923C",
        },
        danger: {
          DEFAULT: "#EF4444",
          dark: "#DC2626",
          soft: "#FEE2E2",
        },
        ink: {
          DEFAULT: "#0F172A",
          muted: "#475569",
          soft: "#64748B",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          alt: "#F8FAFC",
          line: "#E2E8F0",
        },
      },
      fontFamily: {
        sans: [
          "var(--font-be-vietnam)",
          "var(--font-noto)",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(14, 165, 233, 0.18)",
        glow: "0 8px 32px -12px rgba(14, 165, 233, 0.35)",
        card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.08)",
      },
      backgroundImage: {
        "aurora-hero":
          "radial-gradient(at 20% 10%, #BAE6FD 0px, transparent 50%), radial-gradient(at 80% 0%, #FED7AA 0px, transparent 45%), radial-gradient(at 70% 70%, #DDD6FE 0px, transparent 50%), linear-gradient(180deg, #F0F9FF 0%, #FFFFFF 100%)",
        "aurora-soft":
          "linear-gradient(135deg, #F0F9FF 0%, #FFF7ED 60%, #FAF5FF 100%)",
        "brand-gradient":
          "linear-gradient(135deg, #0EA5E9 0%, #38BDF8 50%, #A78BFA 100%)",
        "accent-gradient":
          "linear-gradient(135deg, #F97316 0%, #FB923C 100%)",
        "danger-gradient":
          "linear-gradient(135deg, #EF4444 0%, #F87171 100%)",
      },
      animation: {
        "aurora-shift": "auroraShift 14s ease-in-out infinite",
        "fade-up": "fadeUp 240ms ease-out",
      },
      keyframes: {
        auroraShift: {
          "0%,100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(2%,-2%,0) scale(1.05)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
