import type { Config } from "tailwindcss";

/**
 * One warm neutral ramp (paper and ink) and one accent (specimen-label teal).
 * Color carries meaning only: the accent marks the primary action, the selected tab
 * and the series that matters in a chart. Everything else stays neutral.
 */
const config: Config = {
  content: [
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "420px",
      },
      colors: {
        canvas: "#F7F4EE",
        paper: "#FDFBF7",
        raised: "#EFE9DF",
        ink: {
          DEFAULT: "#1F1B16",
          body: "#5E554A",
          muted: "#736A5F",
        },
        line: {
          DEFAULT: "rgb(31 27 22 / 0.10)",
          strong: "rgb(31 27 22 / 0.20)",
        },
        accent: {
          DEFAULT: "#0E6B5C",
          deep: "#0A4F44",
          soft: "#E2EDE9",
        },
        pos: "#2F7D4F",
        neg: "#B4443A",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        sm: "0 1px 2px rgb(0 0 0 / 0.05)",
        float: "0 8px 24px rgb(0 0 0 / 0.06)",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
