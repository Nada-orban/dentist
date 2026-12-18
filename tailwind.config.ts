import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/utils/**/*.{js,ts,jsx,tsx}",
    "./src/data/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ["Hanken Grotesk", "system-ui", "sans-serif"],
      },
      colors: {
        "primary-color": "#8A6D1F", // text-safe gold (4.9:1 on cream, white text on it passes AA)
        "dark-primary-color": "#6F5718",
        "gold-light": "#D9BE6C", // gold for text on dark backgrounds
        "secondary-color": "#C0C1C5",
        "main-color": "#1F2A2B",
        "light-main-color": "#9AA9AA",
        "cream": "#F5F4F0",

      },
      keyframes: {
        "menu-in": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        "menu-out": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(100%)" },
        },
        // same slide, but from the left (used when the page reads right to left)
        "menu-in-rtl": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(0)" },
        },
        "menu-out-rtl": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-100%)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "fade-out": {
          from: { opacity: "1" },
          to: { opacity: "0" },
        },
      },
      animation: {
        "menu-in": "menu-in 350ms cubic-bezier(0.22, 1, 0.36, 1)",
        "menu-out": "menu-out 300ms cubic-bezier(0.4, 0, 1, 1) forwards",
        "menu-in-rtl": "menu-in-rtl 350ms cubic-bezier(0.22, 1, 0.36, 1)",
        "menu-out-rtl": "menu-out-rtl 300ms cubic-bezier(0.4, 0, 1, 1) forwards",
        "fade-in": "fade-in 300ms ease-out",
        "fade-out": "fade-out 300ms ease-out forwards",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
export default config;
