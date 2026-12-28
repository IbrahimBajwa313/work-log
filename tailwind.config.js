/** Colors come from CSS variables in globals.css, so light mode can swap them. */
const cssColor = (name) => `rgb(var(--${name}) / <alpha-value>)`;
const scale = (name, shades) =>
  Object.fromEntries(shades.map((shade) => [shade, cssColor(`${name}-${shade}`)]));

const neutral = scale("n", [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950]);

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "accent-cyan": cssColor("fg"),
        "card-bg": "var(--card-bg)",
        "card-border": "var(--card-border)",
        white: cssColor("fg"),
        black: cssColor("bg"),
        neutral,
        gray: neutral,
        red: scale("red", [200, 300, 400, 500, 600, 700, 800]),
        // Black-and-white theme: every accent hue renders gray. Red stays for errors.
        amber: neutral,
        cyan: neutral,
        emerald: neutral,
        indigo: neutral,
        orange: neutral,
        sky: neutral,
        teal: neutral,
        violet: neutral,
      },
      ringColor: { DEFAULT: "rgb(var(--n-400))" },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
