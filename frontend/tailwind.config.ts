import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "hsl(210, 40%, 98%)",
        foreground: "hsl(210, 12%, 16%)",
        muted: {
          DEFAULT: "hsl(210, 16%, 90%)",
          foreground: "hsl(210, 9%, 45%)"
        },
        card: {
          DEFAULT: "rgba(255, 255, 255, 0.7)",
          foreground: "hsl(210, 16%, 16%)"
        },
        accent: {
          light: "#9BE7FF",
          DEFAULT: "#0EA5E9",
          bold: "#2563EB"
        }
      },
      boxShadow: {
        float: "0 20px 60px rgba(15, 23, 42, 0.15)"
      },
      backgroundImage: {
        "mesh-1":
          "radial-gradient(at 20% 20%, rgba(79, 70, 229, 0.15) 0, transparent 35%), radial-gradient(at 80% 0%, rgba(14, 165, 233, 0.2) 0, transparent 30%), radial-gradient(at 50% 80%, rgba(56, 189, 248, 0.2) 0, transparent 35%)"
      }
    }
  },
  plugins: []
};

export default config;
