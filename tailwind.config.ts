import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        mist: "#f7f5ef",
        coral: "#ff6b5f",
        teal: "#12b3a8",
        gold: "#f4b740",
        plum: "#7c3aed"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(17, 24, 39, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
