/** @type {import('tailwindcss').Config} */
// All colours and fonts are defined ONCE here and reused everywhere.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        deep: "#0B2530", // hero background, main text
        sea: "#12A594", // primary accent
        seaDark: "#0A6E62", // darker sea green, for small text (better contrast)
        seafoam: "#BFEFE3", // soft fills, sticker labels
        aqua: "#3BA7E0", // secondary accent
        aquaDark: "#1F6FA3", // darker aqua, for small text
        foam: "#F2F8F8", // page background
        coral: "#FF6B57", // ONLY for the active letter highlight
      },
      fontFamily: {
        display: ['"Archivo Black"', "Inter", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) rotate(-1deg)" },
          "50%": { transform: "translateY(-8px) rotate(1deg)" },
        },
        popIn: {
          "0%": { opacity: "0", transform: "scale(0.8)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        spinSlow: {
          to: { transform: "rotate(360deg)" },
        },
        spinSlowReverse: {
          to: { transform: "rotate(-360deg)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pop-in": "popIn 400ms ease-out both",
        "spin-slow": "spinSlow 45s linear infinite",
        "spin-slow-reverse": "spinSlowReverse 60s linear infinite",
      },
    },
  },
  plugins: [],
};
