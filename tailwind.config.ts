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
        primary: {
          50: "#eff5fc",
          100: "#dce9f8",
          200: "#b8d2f0",
          300: "#85b2e5",
          400: "#5592dc",
          500: "#18529b",
          600: "#144583",
          700: "#10386b",
          800: "#0c2b54",
          900: "#081e3b",
          950: "#071a33",
        },
        brand: {
          dark: "rgb(var(--brand-dark) / <alpha-value>)",
          surface: "rgb(var(--brand-surface) / <alpha-value>)",
          elevated: "rgb(var(--brand-elevated) / <alpha-value>)",
          border: "rgb(var(--brand-border) / <alpha-value>)",
          emerald: "#18529b",
          emeraldDark: "#144583",
          emeraldLight: "#5592dc",
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Plus Jakarta Sans', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'primary-glow': '0 0 25px rgba(24, 82, 155, 0.45)',
        'primary-glow-sm': '0 0 15px rgba(24, 82, 155, 0.25)',
        'emerald-glow': '0 0 25px rgba(24, 82, 155, 0.45)',
        'emerald-glow-sm': '0 0 15px rgba(24, 82, 155, 0.25)',
      },
    },
  },
  plugins: [],
};
export default config;
