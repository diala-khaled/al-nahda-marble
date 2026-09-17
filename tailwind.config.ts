import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        charcoal: "#171717",
        ivory: "#F7F5F0",
        stone: "#8A8A86",
        gold: "#C6A15B",
        beige: "#D8CDBB",
      },
      fontFamily: {
        arabic: ["var(--font-ibm-plex-arabic)"],
        latin: ["var(--font-manrope)"],
      },
      backgroundImage: {
        "marble-veins":
          "radial-gradient(circle at 20% 20%, rgba(198,161,91,0.08), transparent 40%), radial-gradient(circle at 80% 60%, rgba(216,205,187,0.10), transparent 45%)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
