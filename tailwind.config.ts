import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/modules/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FFF7ED",
          100: "#FFEDD5",
          200: "#FED7AA",
          300: "#FDBA74",
          400: "#FB923C",
          500: "#F97316",
          600: "#EA580C",
          700: "#C2410C",
          800: "#9A3412",
          900: "#7C2D12",
          950: "#431407",
        },
        autumn: {
          700: "#4A352B",
          800: "#382820",
          850: "#2E211B",
          900: "#261B16",
          950: "#1D1410",
        },
        surface: {
          50: "#FFFDF9",
          100: "#FFF7ED",
          200: "#FFEDD5",
        },
      },
      fontFamily: {
        pixel: ['"Silkscreen"', "monospace"],
        display: ['"Outfit"', '"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        body: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 4px 16px -4px rgba(124, 45, 18, 0.07), 0 2px 6px -2px rgba(28, 25, 23, 0.04)",
        "soft-md": "0 14px 32px -6px rgba(234, 88, 12, 0.14), 0 6px 14px -4px rgba(124, 45, 18, 0.06)",
        "glow-autumn": "0 10px 26px -6px rgba(249, 115, 22, 0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.35s ease-out",
        "float-slow": "float-slow 3.5s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
