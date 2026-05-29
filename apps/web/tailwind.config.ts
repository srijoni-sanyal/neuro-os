import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  safelist: [
    "bg-mauve", "bg-sage", "bg-rose",
    "text-mauve", "text-sage", "text-rose",
    "ring-mauve", "ring-sage", "ring-rose",
  ],
  theme: {
    extend: {
      colors: {
        // Warm, organic foundation — never clinical white, never cold blue
        canvas: "#FAF6F1",
        canvasSoft: "#F4EDE4",
        ink: "#43403B",
        inkSoft: "#6E665E",
        // Emotional state modifiers (from the NeuroOS design tokens)
        mauve: "#B39DDB",
        sage: "#A5C8A4",
        rose: "#E8A0A0",
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-dmsans)", "system-ui", "sans-serif"],
        ui: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(120, 100, 140, 0.25)",
        glow: "0 0 60px -10px rgba(179, 157, 219, 0.45)",
      },
      keyframes: {
        breathe: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.85" },
          "50%": { transform: "scale(1.06)", opacity: "1" },
        },
        drift: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        breathe: "breathe 6s ease-in-out infinite",
        drift: "drift 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
