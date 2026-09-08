import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "rgb(var(--brand-dark) / <alpha-value>)",
          surface: "rgb(var(--brand-surface) / <alpha-value>)",
          elevated: "rgb(var(--brand-elevated) / <alpha-value>)",
          border: "rgb(var(--brand-border) / <alpha-value>)",
          emerald: "#10B981",
          emeraldDark: "#059669",
          emeraldLight: "#34D399",
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'emerald-glow': '0 0 25px rgba(16, 185, 129, 0.35)',
        'emerald-glow-sm': '0 0 15px rgba(16, 185, 129, 0.2)',
      },
    },
  },
  plugins: [],
};
export default config;
