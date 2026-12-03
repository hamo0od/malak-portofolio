import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#171513",
        paper: "#f6f1ea",
        clay: "#88442c",
        rose: "#d47b91",
        moss: "#63715c",
        graphite: "#34383c",
        pearl: "#fffaf3"
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "Arial", "sans-serif"],
        display: ["Playfair Display", "Georgia", "Times New Roman", "serif"]
      },
      boxShadow: {
        soft: "0 24px 80px rgba(23, 21, 19, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
