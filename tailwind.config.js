/** @type {import('tailwindcss').Config} */
// All colours and fonts are defined ONCE here and reused everywhere.
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      // Every colour reads a CSS variable (see src/index.css), so the whole site
      // switches between the light and the dark theme without changing any component.
      colors: {
        deep: "rgb(var(--c-deep) / <alpha-value>)", // main text colour (dark navy in light, soft white in dark)
        sea: "rgb(var(--c-sea) / <alpha-value>)", // primary accent, buttons
        seaDark: "rgb(var(--c-sea-dark) / <alpha-value>)", // accent used for small text
        seaHover: "rgb(var(--c-sea-hover) / <alpha-value>)", // button hover
        seafoam: "rgb(var(--c-seafoam) / <alpha-value>)", // soft fills
        aqua: "rgb(var(--c-aqua) / <alpha-value>)", // secondary accent
        aquaDark: "rgb(var(--c-aqua-dark) / <alpha-value>)", // secondary accent for small text
        foam: "rgb(var(--c-foam) / <alpha-value>)", // page background
        surface: "rgb(var(--c-surface) / <alpha-value>)", // cards
        shade: "rgb(var(--c-shade) / <alpha-value>)", // shadows
        coral: "rgb(var(--c-coral) / <alpha-value>)", // ONLY for the active letter highlight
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
