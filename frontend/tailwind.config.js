/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Arial", "sans-serif"],
      },
      colors: {
        ink: "#17212b",
        muted: "#667085",
        panel: "#ffffff",
        line: "#d9e2ec",
        ocean: "#2563eb",
        teal: "#0f766e",
        leaf: "#16a34a",
        amber: "#d97706",
        rose: "#e11d48",
      },
      boxShadow: {
        soft: "0 14px 36px rgba(23, 33, 43, 0.08)",
      },
    },
  },
  plugins: [],
};
