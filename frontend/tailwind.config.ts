import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#0F2F26",
          hover: "#17473A",
          dark: "#081C17",
          light: "#1A463B",
        },
        sage: {
          DEFAULT: "#3A6B5A",
          light: "#528573",
          dark: "#2A4E42",
        },
        ivory: {
          DEFAULT: "#FAF8F4",
          dark: "#F4EFF6",
          pure: "#FFFFFF",
        },
        charcoal: {
          DEFAULT: "#1F1F1F",
          light: "#333333",
          deep: "#121212",
        },
        muted: {
          grey: "#6B7280",
          light: "#9CA3AF",
          dark: "#4B5563",
        },
        beige: {
          DEFAULT: "#E7DED8",
          light: "#F2EDE6",
          dark: "#D6CDBF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
      maxWidth: {
        site: "1200px",
      },
      borderRadius: {
        card: "10px",
      },
      boxShadow: {
        nav: "0 4px 20px -2px rgba(15, 47, 38, 0.05)",
        card: "0 10px 30px -5px rgba(15, 47, 38, 0.04)",
        "card-hover": "0 20px 40px -10px rgba(15, 47, 38, 0.08)",
      },
    },
  },
  plugins: [],
};
export default config;
