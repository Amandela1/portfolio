import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "var(--color-bg-primary)",
          secondary: "var(--color-bg-secondary)",
        },
        foreground: {
          DEFAULT: "var(--color-text-primary)",
          muted: "var(--color-text-secondary)",
        },
        card: {
          DEFAULT: "var(--color-bg-card)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          hover: "var(--color-accent-hover)",
        },
        border: {
          DEFAULT: "var(--color-border)",
        },
        success: "var(--color-success)",
        error: "var(--color-error)",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: [
          "clamp(2.25rem, 4vw + 1rem, 4.5rem)",
          { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        "section-title": [
          "clamp(2rem, 2.5vw + 1rem, 2.5rem)",
          { lineHeight: "1.2", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
        body: [
          "clamp(1rem, 0.5vw + 0.875rem, 1.125rem)",
          { lineHeight: "1.7" },
        ],
      },
      spacing: {
        section: "clamp(5rem, 8vw, 7.5rem)",
      },
      maxWidth: {
        content: "1280px",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
