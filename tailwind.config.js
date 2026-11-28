/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        blush: { 50: "#fdf6f4", 100: "#fbe9e4", 200: "#f5cfc5", 400: "#e59a88", 600: "#c4664f", 800: "#7a3a2b" },
        sage: { 50: "#f3f7f4", 100: "#e2ece5", 400: "#86ab92", 600: "#4f7a5e", 800: "#2d4a37" },
      },
      fontFamily: { sans: ["Nunito", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
