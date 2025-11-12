/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#1A2E40",
        "secondary": "#00BFFF",
        "background-light": "#F5F5F7",
        "background-dark": "#101922",
        "text-light": "#333333",
        "text-dark": "#E0E0E0",
        "text-placeholder-light": "#888888",
        "text-placeholder-dark": "#A0A0A0",
        "border-light": "#D1D5DB",
        "border-dark": "#4B5563"
      },
      fontFamily: {
        "display": ["Montserrat", "sans-serif"],
        "body": ["Inter", "sans-serif"],
      },
      borderRadius: {
        "DEFAULT": "0.5rem",
        "lg": "0.75rem",
        "xl": "1rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
