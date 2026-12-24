import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./app/**/*.{ts,tsx,mdx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        alt: ["var(--font-alt)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        ink: { DEFAULT: "#12110e", 2: "#181713", 3: "#211f1b" },
        rule: { DEFAULT: "#2b2924", strong: "#3d3a33" },
        paper: { DEFAULT: "#ece6da", dim: "#a9a294", faint: "#7d776b" },
        ember: { DEFAULT: "#e0703c", soft: "#e0703c26" },
        tide: "#4f9fd0",
      },
      maxWidth: { page: "72rem", prose: "40rem" },
      letterSpacing: { label: "0.08em" },
    },
  },
  plugins: [],
}

export default config
