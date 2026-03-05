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
        "neon-violet": "#9B6CFF",
        "soft-lavender": "#DCCBFF",
        "electric-blue": "#5FD4FF",
        "holo-pink": "#FF9BFF",
        "space-dark": "#0B0B14",
      },
      fontFamily: {
        orbitron: ["var(--font-orbitron)", "sans-serif"],
        "space-grotesk": ["var(--font-space-grotesk)", "sans-serif"],
        sora: ["var(--font-sora)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      animation: {
        "pulse-slow": "pulse 3s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 3s linear infinite",
        "scan": "scan 3s linear infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-16px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        scan: {
          "0%": { top: "-5%" },
          "100%": { top: "105%" },
        },
        glowPulse: {
          "0%, 100%": { boxShadow: "0 0 10px #9B6CFF40, 0 0 20px #9B6CFF20" },
          "50%": { boxShadow: "0 0 20px #9B6CFF80, 0 0 40px #9B6CFF40" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
