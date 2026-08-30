import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{ts,tsx,mdx}",
    "./app/**/*.{ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#e6fff7",
          100: "#b3ffe8",
          200: "#80ffd9",
          300: "#4dffca",
          400: "#1affbb",
          500: "#00d4a0",  // Primary teal
          600: "#00b388",
          700: "#009973",
          800: "#00805e",
          900: "#004d38",
        },
        dark: {
          50: "#e8eaf0",
          100: "#c5c9d6",
          200: "#9fa5b8",
          300: "#79819a",
          400: "#5c6684",
          500: "#3f4b6e",
          600: "#394466",
          700: "#313b5b",
          800: "#293351",
          900: "#1b243e",
          950: "#0d1422",
        },
        surface: {
          DEFAULT: "#0f1923",
          50: "#f0f2f5",
          100: "#1a2332",
          200: "#1e2a3a",
          300: "#243447",
          400: "#2d3f54",
          500: "#3d5168",
          600: "#5a7090",
          700: "#8892a0",
          800: "#b0b8c4",
          900: "#d8dde3",
          950: "#ffffff",
        },
        accent: {
          teal: "#00d4a0",
          purple: "#7c3aed",
          blue: "#3b82f6",
          red: "#ef4444",
          gold: "#f59e0b",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["'Barlow Condensed'", "'Arial Narrow'", "sans-serif"],
        condensed: ["'Barlow Condensed'", "'Arial Narrow'", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-in-out",
        "slide-up": "slideUp 0.3s ease-out",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "marquee": "marquee 30s linear infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0, 212, 160, 0.4)" },
          "50%": { boxShadow: "0 0 0 8px rgba(0, 212, 160, 0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
