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
        warmIvory: {
          50: "#FFFDF9",
          100: "#FAF6ED",
          200: "#F5ECE0",
          300: "#EFE1CE",
          400: "#E3CCA7",
        },
        templeMaroon: {
          DEFAULT: "#5A121A",
          dark: "#3D0B10",
          light: "#781D26",
          deep: "#2B060A",
        },
        templeGold: {
          light: "#FDE68A",
          DEFAULT: "#E5A93C",
          bright: "#F5C84C",
          dark: "#B3740A",
          bronze: "#9A6308",
        },
        sacredSaffron: {
          light: "#FB923C",
          DEFAULT: "#EA580C",
          dark: "#C2410C",
          flame: "#FF6B00",
        },
        teakCharcoal: {
          DEFAULT: "#1E1815",
          muted: "#4A3F3B",
          light: "#786B66",
        },
      },
      fontFamily: {
        display: ["'Cinzel Decorative'", "'Cinzel'", "Georgia", "serif"],
        serif: ["'Playfair Display'", "'Cinzel'", "Georgia", "serif"],
        sans: ["'Plus Jakarta Sans'", "'Noto Sans Tamil'", "sans-serif"],
        tamil: ["'Noto Sans Tamil'", "sans-serif"],
      },
      boxShadow: {
        "warm-gold": "0 8px 30px -4px rgba(229, 169, 60, 0.25), 0 2px 10px -2px rgba(229, 169, 60, 0.15)",
        "warm-maroon": "0 10px 30px -5px rgba(90, 18, 26, 0.15), 0 4px 12px -2px rgba(90, 18, 26, 0.08)",
        "3d-card": "0 15px 35px -8px rgba(58, 24, 28, 0.12), 0 0 0 1px rgba(229, 169, 60, 0.35)",
        "3d-hover": "0 25px 50px -12px rgba(90, 18, 26, 0.22), 0 0 25px rgba(229, 169, 60, 0.35)",
      },
    },
  },
  plugins: [],
};
export default config;
