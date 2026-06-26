import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0F172A",
        navy: "#0F172A",
        skyline: "#EFF6FF",
        trust: "#2563EB",
        mint: "#16A34A",
        sun: "#F59E0B",
        coral: "#DC2626",
      },
      boxShadow: {
        soft: "0 20px 55px rgba(15, 23, 42, 0.10)",
        lift: "0 22px 60px rgba(37, 99, 235, 0.16)",
        line: "0 1px 0 rgba(15, 23, 42, 0.08)",
        glow: "0 0 0 1px rgba(37, 99, 235, 0.12), 0 18px 45px rgba(37, 99, 235, 0.16)",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(37, 99, 235, 0.22)" },
          "50%": { boxShadow: "0 0 0 8px rgba(37, 99, 235, 0)" },
        },
        "soft-shimmer": {
          "0%": { backgroundPosition: "-480px 0" },
          "100%": { backgroundPosition: "480px 0" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 2.8s ease-in-out infinite",
        shimmer: "soft-shimmer 1.45s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
