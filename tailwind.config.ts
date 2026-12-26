import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        cream: {
          50: "#FFFDF8",
          100: "#FDF6E9",
          200: "#F6E8D0",
          300: "#EAD4B2",
        },
        chalkboard: {
          700: "#285E48",
          800: "#1F4B39",
          900: "#16382A",
        },
        cork: {
          300: "#DF9C6C",
          400: "#CE824E",
          500: "#B86B38",
          600: "#995326",
        },
        wood: {
          200: "#F2DEC2",
          300: "#E4C090",
          400: "#C9935B",
          600: "#8F5E34",
        },
        ink: {
          900: "#231B15",
          950: "#140F0B",
        },
        sunshine: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FFD859",
          400: "#FFCA3A",
          500: "#F59E0B",
          600: "#D97706",
        },
        cobalt: {
          50: "#EEF1FF",
          100: "#DFE4FF",
          200: "#C5CDFF",
          400: "#6B83F8",
          500: "#4361EE",
          600: "#3451D1",
          700: "#273EB0",
        },
        lavender: {
          50: "#F5F3FF",
          100: "#EAE6FF",
          200: "#D8D0FF",
          300: "#C4B5FD",
          500: "#8B7CF6",
        },
        coral: {
          50: "#FFF0EE",
          100: "#FFE0DB",
          200: "#FFC1B8",
          400: "#FF8573",
          500: "#FF6B57",
          600: "#E8503C",
        },
        blush: {
          50: "#FDF4F6",
          100: "#FCE7EC",
          200: "#FAD0DA",
          400: "#F472B6",
        },
        tealbrand: {
          50: "#ECFEFF",
          100: "#CFFAFE",
          200: "#A5F3FC",
          500: "#00A8B5",
          600: "#008E9B",
          700: "#0E7490",
        },
        primary: {
          50: "#EEF1FF",
          100: "#DFE4FF",
          200: "#C5CDFF",
          300: "#93C5FD",
          400: "#6B83F8",
          500: "#4361EE",
          600: "#3451D1",
          700: "#273EB0",
          800: "#1E40AF",
          900: "#1E3A8A",
          950: "#172554",
        },
        fintech: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
        },
        warning: {
          50: "#fffbeb",
          500: "#f59e0b",
          600: "#d97706",
          700: "#b45309",
        },
      },
      fontFamily: {
        sans: [
          "ui-rounded",
          "SF Pro Rounded",
          "Nunito",
          "Plus Jakarta Sans",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      fontSize: {
        "senior-base": "1.25rem",
        "senior-lg": "1.5rem",
        "senior-xl": "1.875rem",
        "senior-2xl": "2.25rem",
      },
      boxShadow: {
        tactile: "0 4px 0 0 rgba(35, 27, 21, 0.18)",
        "tactile-lg": "0 6px 0 0 rgba(35, 27, 21, 0.22)",
        "tactile-dark": "0 4px 0 0 #231B15",
        card: "0 10px 28px -8px rgba(35, 27, 21, 0.12)",
        polaroid: "0 8px 20px -4px rgba(35, 27, 21, 0.25)",
      },
      minHeight: {
        touch: "48px",
      },
      minWidth: {
        touch: "48px",
      },
    },
  },
  plugins: [],
};

export default config;
