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
        accent: {
          cyan: "#06b6d4",
          violet: "#8b5cf6",
          sun: "#ffc21a",
          flame: "#ea580c",
        },
        surface: {
          white: "#ffffff",
          light: "#f8fafc",
          muted: "#f1f5f9",
          border: "#e2e8f0",
        },
        ink: {
          dark: "#0f172a",
          base: "#334155",
          muted: "#64748b",
          light: "#94a3b8",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Polices nettement plus grandes
        "xs": ["1rem", { lineHeight: "1.5" }],
        "sm": ["1.125rem", { lineHeight: "1.5" }],
        "base": ["1.25rem", { lineHeight: "1.6" }],
        "lg": ["1.5rem", { lineHeight: "1.6" }],
        "xl": ["1.75rem", { lineHeight: "1.4" }],
        "2xl": ["2.25rem", { lineHeight: "1.3" }],
        "3xl": ["2.75rem", { lineHeight: "1.2" }],
        "4xl": ["3.5rem", { lineHeight: "1.1" }],
        "5xl": ["4.5rem", { lineHeight: "1.05" }],
        "6xl": ["5.5rem", { lineHeight: "1" }],
        "7xl": ["7rem", { lineHeight: "1" }],
      },
      borderRadius: {
        xl: "0.375rem",
        "2xl": "0.5rem",
        "3xl": "0.625rem",
      },
      boxShadow: {
        "soft": "0 4px 20px rgba(0, 0, 0, 0.08)",
        "card": "0 2px 12px rgba(0, 0, 0, 0.06)",
        "accent": "0 4px 20px rgba(6, 182, 212, 0.25)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "progress": "progress 1.5s ease-out forwards",
      },
      keyframes: {
        progress: {
          "0%": { width: "0%" },
          "100%": { width: "var(--progress)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
