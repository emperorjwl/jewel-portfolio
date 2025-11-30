import { heroui } from "@heroui/theme";

/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
    },
  },
  theme: {
    extend: {
      colors: {
        background: "#121212",
        foreground: "#f5f5f5",
        primary: "#ff2d2d",
        red: "#ff2d2d",
        "red-dark": "#c21e1e",
        gray: "#2e2e2e",
        "gray-light": "#bfbfbf",
        border: "#3a3a3a",
      },
    },
  },

  darkMode: "class",
  plugins: [heroui()],
};

module.exports = config;
