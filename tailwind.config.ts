import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: "#061018",
          900: "#0a1a28",
          800: "#102536",
          700: "#18344a",
          600: "#214560",
        },
        brass: {
          DEFAULT: "#c4a35a",
          dim: "#9a7d3d",
          bright: "#e2c57a",
        },
        foam: "#e8eef4",
        mist: "#b7c5d3",
        sea: "#2a9d8f",
        alert: "#d97757",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "0 18px 50px -24px rgba(0, 0, 0, 0.65)",
      },
    },
  },
  plugins: [],
} satisfies Config;
