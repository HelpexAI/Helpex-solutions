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
        brand: {
          dark: "#07080B",
          surface: "#0F1117",
          elevated: "#171923",
          border: "#1E2230",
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
