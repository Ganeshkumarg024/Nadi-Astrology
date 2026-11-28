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
        // Master Palette: DIVINE HERITAGE — Ancient Wisdom Meets Modern Digital Luxury
        deepBurgundy: {
          DEFAULT: "#21080F",
          dark: "#16040A",
          deep: "#0F0206",
          light: "#2E0C16",
        },
        royalMaroon: {
          DEFAULT: "#3B1018",
          dark: "#2A0910",
          light: "#4F1722",
        },
        antiqueGold: {
          DEFAULT: "#D6A64C",
          light: "#E5BC6A",
          dark: "#B88932",
        },
        champagneGold: {
          DEFAULT: "#E8C77E",
          light: "#F5DB9C",
          dark: "#CFAF63",
        },
        ivoryCream: {
          DEFAULT: "#F8F0DF",
          dark: "#EEDFCA",
          light: "#FCF8F0",
        },
        warmWhite: {
          DEFAULT: "#FFF9ED",
          pure: "#FFFFFF",
          muted: "#FAF2E4",
        },
        templeCopper: {
          DEFAULT: "#B85C36",
          dark: "#964522",
          light: "#D47750",
        },

        // Backward compatibility mappings
        warmIvory: {
          50: "#FFF9ED",
          100: "#F8F0DF",
          200: "#EEDFCA",
          300: "#E3CCA7",
        },
        templeMaroon: {
          DEFAULT: "#3B1018",
          dark: "#21080F",
          light: "#4F1722",
        },
        templeGold: {
          light: "#F5DB9C",
          DEFAULT: "#D6A64C",
          bright: "#E8C77E",
          dark: "#B88932",
        },
        sacredSaffron: {
          light: "#D47750",
          DEFAULT: "#B85C36",
          dark: "#964522",
        },
        teakCharcoal: {
          DEFAULT: "#1E1815",
          muted: "#4A3F3B",
          light: "#786B66",
        },
      },
      fontFamily: {
        display: ["'Cinzel'", "'Cinzel Decorative'", "Georgia", "serif"],
        editorial: ["'Cormorant Garamond'", "Georgia", "serif"],
        serif: ["'Cormorant Garamond'", "'Cinzel'", "Georgia", "serif"],
        sans: ["'Inter'", "'Plus Jakarta Sans'", "'Noto Sans Tamil'", "sans-serif"],
        tamil: ["'Noto Sans Tamil'", "sans-serif"],
      },
      boxShadow: {
        "gold-glow": "0 0 25px rgba(214, 166, 76, 0.25), 0 0 50px rgba(232, 199, 126, 0.15)",
        "burgundy-deep": "0 20px 40px -10px rgba(15, 2, 6, 0.6)",
        "card-luxury": "0 10px 30px -5px rgba(33, 8, 15, 0.08), 0 0 0 1px rgba(214, 166, 76, 0.35)",
        "card-luxury-hover": "0 20px 45px -10px rgba(33, 8, 15, 0.16), 0 0 0 2px rgba(214, 166, 76, 0.65), 0 0 30px rgba(214, 166, 76, 0.2)",
      },
    },
  },
  plugins: [],
};
export default config;
