/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#111827",
        secondary: "#FFEDD5",
        tertiary: "#E0E7FF",
        neutral: "#FFFFFF",
        surface: "#E5E7EB",
        "text-primary": "#6B7280",
        "text-secondary": "#111827",
        accent: "#111827",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
      borderRadius: {
        card: "32px",
        button: "9999px",
        input: "4px",
      },
    },
  },
  plugins: [],
}

