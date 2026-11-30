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
        background: "#0c0b0b",
        "background-subtle": "#121111",
        surface: "#171616",
        card: "#1d1c1c",
        "card-elevated": "#242323",
        line: "rgba(255, 255, 255, 0.08)",
        "line-bright": "rgba(255, 255, 255, 0.16)",
        accent: "#f3a35c",
        emerald: "#4ade80",
        muted: "#9b9895",
        "muted-dark": "#6f6c69",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
      },
      animation: {
        "float-bob": "floatBob 6s ease-in-out infinite",
        "border-shimmer": "shimmer 4s linear infinite",
        marquee: "marquee 32s linear infinite",
      },
      keyframes: {
        floatBob: {
          "0%, 100%": { transform: "translateY(0) rotate(var(--rot, 0deg))" },
          "50%": { transform: "translateY(-10px) rotate(calc(var(--rot, 0deg) + 1.2deg))" },
        },
        shimmer: {
          to: { backgroundPosition: "-200% 0" },
        },
        marquee: {
          to: { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
