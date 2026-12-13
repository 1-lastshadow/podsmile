import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#10241F",
          soft: "#1E3A33",
          mute: "#5B736C",
        },
        pearl: {
          DEFAULT: "#F7F4EF",
          deep: "#EDE7DE",
        },
        aqua: {
          DEFAULT: "#0D8F7F",
          bright: "#2DD4BF",
          deep: "#0A6B5E",
        },
        sand: "#C9B498",
        gold: "#D4A84B",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["DM Sans", "system-ui", "sans-serif"],
      },
      boxShadow: {
        lift: "0 22px 60px rgba(16, 36, 31, 0.14)",
        soft: "0 10px 30px rgba(16, 36, 31, 0.08)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        rise: "rise 0.75s ease-out both",
        drift: "drift 6s ease-in-out infinite",
        shimmer: "shimmer 8s ease infinite",
        "fade-in": "fade-in 0.25s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
