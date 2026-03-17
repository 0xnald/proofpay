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
        bg: {
          primary: "#0A0A0F",
          secondary: "#111118",
          tertiary: "#1A1A24",
          elevated: "#22222E",
        },
        accent: {
          lime: "#C8FF00",
          "lime-dim": "#9DBF20",
          cyan: "#00E5FF",
          orange: "#FF6B35",
        },
        text: {
          primary: "#F0F0F5",
          secondary: "#8888A0",
          tertiary: "#55556A",
        },
        border: {
          DEFAULT: "#2A2A38",
          focus: "#C8FF00",
        },
        status: {
          success: "#34D399",
          warning: "#FBBF24",
          error: "#F87171",
          pending: "#818CF8",
        },
      },
      fontFamily: {
        display: ['"DM Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
        body: ['"DM Sans"', "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.4s ease-out",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          "0%": { boxShadow: "0 0 5px rgba(200, 255, 0, 0.1)" },
          "100%": { boxShadow: "0 0 20px rgba(200, 255, 0, 0.15)" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
