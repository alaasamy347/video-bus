import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "./views/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "1rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        poppins_regular: ["var(--font-regular)", "Arial", "sans-serif"],
        poppins_medium: ["var(--font-medium)", "Arial", "sans-serif"],
        poppins_semibold: ["var(--font-semibold)", "Arial", "sans-serif"],
        poppins_bold: ["var(--font-bold)", "Arial", "sans-serif"],
        poppins_extrabold: ["var(--font-extrabold)", "Arial", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#324C9F",
          300: "#afb8af",
          500: "#8f9f94",
          700: "#6f8477",
          800: "#111c21",
        },
        secondary: {
          DEFAULT: "#C0C0C0",
          300: "#e1d3ab",
          500: "#d7c389",
          700: "#d1b76c",
        },
        third: {
          DEFAULT: "#3F3F3F",
          300: "#cdcbc9",
          500: "#bbbab9",
          700: "#a8a7a8",
        },
        body: {
          DEFAULT: "#0C0C0C",
          300: "#cdcbc9",
          500: "#bbbab9",
          700: "#a8a7a8",
        },
      },
      borderRadius: {
        lg: "30%",
        md: "20%",
        sm: "10%",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(calc(-100% - var(--gap)))" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        marquee: "marquee var(--duration) linear infinite",
        // dash: "dash 5s linear",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;
