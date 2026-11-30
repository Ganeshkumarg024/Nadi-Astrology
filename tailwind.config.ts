import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Master Premium Nadi Astrology Color System
        primaryBurgundy: {
          DEFAULT: "#4B101D",
          dark: "#3B0A15",
          light: "#5E1826",
        },
        darkWine: {
          DEFAULT: "#321019",
          dark: "#240A11",
          light: "#421822",
        },
        warmIvory: {
          DEFAULT: "#FFF5E6",
          dark: "#F5E6CE",
          light: "#FFFBF2",
          50: "#FFFBF5",
          100: "#FFF5E6",
          200: "#F7E6CC",
          300: "#EBD2AD",
        },
        antiqueGold: {
          DEFAULT: "#D99A32",
          light: "#EBB152",
          dark: "#B87F22",
          glow: "#FFD074",
        },
        champagneBeige: {
          DEFAULT: "#F2DFC0",
          dark: "#E3C9A1",
          light: "#FAF0DC",
        },
        earthBrown: {
          DEFAULT: "#6B4535",
          dark: "#4E2F22",
          light: "#855845",
        },
        // Backward compatibility mappings
        deepBurgundy: {
          DEFAULT: "#4B101D",
          dark: "#321019",
          deep: "#240A11",
          light: "#5E1826",
        },
        royalMaroon: {
          DEFAULT: "#4B101D",
          dark: "#321019",
          light: "#5E1826",
        },
        templeGold: {
          DEFAULT: "#D99A32",
          bright: "#EBB152",
          dark: "#B87F22",
          light: "#FFD074",
        },
        templeMaroon: {
          DEFAULT: "#4B101D",
          dark: "#321019",
          light: "#5E1826",
        },
      },
      fontFamily: {
        heading: ["'Playfair Display'", "Georgia", "serif"],
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'Lato'", "sans-serif"],
        sans: ["'Lato'", "'Noto Sans Tamil'", "sans-serif"],
        tamil: ["'Noto Sans Tamil'", "sans-serif"],
      },
      boxShadow: {
        "gold-glow": "0 0 25px rgba(217, 154, 50, 0.25), 0 0 50px rgba(235, 177, 82, 0.15)",
        "card-luxury": "0 8px 24px -4px rgba(75, 16, 29, 0.06), 0 0 0 1px rgba(217, 154, 50, 0.2)",
        "card-luxury-hover": "0 16px 36px -6px rgba(75, 16, 29, 0.12), 0 0 0 2px rgba(217, 154, 50, 0.5)",
      },
    },
  },
  plugins: [],
};
export default config;
