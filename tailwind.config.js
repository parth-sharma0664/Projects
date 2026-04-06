/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0A",
        card: "rgba(255, 255, 255, 0.05)",
        primary: "#6366F1",
        secondary: "#A855F7",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
}
