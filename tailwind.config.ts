import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: {
          50: "#FAFAF7",
          100: "#F5F3EE",
          200: "#EDE9E0",
          300: "#E2DDD3",
          400: "#D3CCC0",
          500: "#C4BBAC",
        },
        stone: {
          50: "#FAFAF9",
          100: "#F5F5F0",
          200: "#E7E5E0",
          300: "#D6D3CC",
          400: "#B5B0A8",
          500: "#9E9890",
          600: "#79746C",
          700: "#57534E",
          800: "#3C3936",
          900: "#292524",
          950: "#1C1917",
        },
        charcoal: {
          DEFAULT: "#1C1917",
          light: "#292524",
          muted: "#57534E",
        },
        warm: {
          accent: "#8B6F47",
          "accent-light": "#A68657",
          "accent-dark": "#705839",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-playfair)", "Georgia", "serif"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1rem" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "88": "22rem",
        "128": "32rem",
      },
      maxWidth: {
        "8xl": "88rem",
        "9xl": "96rem",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        warm: "0 4px 24px rgba(28, 25, 23, 0.08)",
        "warm-lg": "0 8px 40px rgba(28, 25, 23, 0.12)",
        "warm-xl": "0 20px 60px rgba(28, 25, 23, 0.15)",
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      typography: {
        DEFAULT: {
          css: {
            color: "#292524",
            maxWidth: "none",
          },
        },
      },
    },
  },
  plugins: [typography],
};

export default config;
