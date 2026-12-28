/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
  ],
  corePlugins: {
    // Preflight resets base element styles globally - disabled so it doesn't
    // fight the existing hand-built CSS in globals.css / *.module.css
    preflight: false,
  },
  theme: {
    extend: {
      maxWidth: {
        content: "var(--content-max)", // full-width desktop measure, matches globals.css
      },
      colors: {
        // All of these resolve to CSS custom properties defined in globals.css,
        // which flip between the dark/light value sets on [data-theme]. Using
        // rgb(var(--x) / <alpha-value>) (rather than a plain var()) keeps
        // Tailwind's opacity modifiers (e.g. bg-brand/60) working correctly.
        brand: {
          DEFAULT: "rgb(var(--accent-rgb) / <alpha-value>)",
          dark: "rgb(var(--accent-dark-rgb) / <alpha-value>)",
        },
        violet: {
          DEFAULT: "rgb(var(--violet-rgb) / <alpha-value>)",
        },
        ink: "rgb(var(--bg-rgb) / <alpha-value>)",
        paper: "rgb(var(--text-rgb) / <alpha-value>)",
        muted: "rgb(var(--muted-rgb) / <alpha-value>)",
        neutral: {
          50:  "rgb(var(--text-rgb) / <alpha-value>)",
          100: "rgb(var(--text-rgb) / <alpha-value>)",
          200: "rgb(var(--text-rgb) / <alpha-value>)",
          300: "rgb(var(--text2-rgb) / <alpha-value>)",
          400: "rgb(var(--text2-rgb) / <alpha-value>)",
          500: "rgb(var(--muted-rgb) / <alpha-value>)",
          600: "rgb(var(--muted-rgb) / <alpha-value>)",
          700: "rgb(var(--line-rgb) / <alpha-value>)",
          800: "rgb(var(--border2-rgb) / <alpha-value>)",
          900: "rgb(var(--bg-rgb) / <alpha-value>)",
          950: "rgb(var(--bg-rgb) / <alpha-value>)",
        },
      },
    },
  },
  plugins: [],
};
