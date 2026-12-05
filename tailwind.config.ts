import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#0e0d0c",
        "canvas-subtle": "#151311",
        surface: "#1a1816",
        "surface-raised": "#23201d",
        paper: "#f4f1ea",
        ink: "#f4f1ea",
        "ink-secondary": "#d2ccc2",
        "ink-muted": "#b8b1a6",
        "paper-ink": "#141210",
        "paper-muted": "#3d3833",
        copper: "#d97736",
        "copper-soft": "#eb9e68",
        "copper-light": "#eb9e68",
        "copper-deep": "#8f4414",
        moss: "#7fd196",
        pine: "#7fd196",
        rust: "#ea8a78",
        line: "#2b2724",
        "line-bright": "#443e38",
      },
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        serif: ["var(--font-display)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
