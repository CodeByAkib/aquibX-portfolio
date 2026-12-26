/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#05050a",
          900: "#0a0a14",
          850: "#0d0d1a",
          800: "#12121f",
          700: "#1a1a2e",
        },
        accent: {
          blue: "#38bdf8",
          indigo: "#0ea5e9",
          purple: "#06b6d4",
          violet: "#22d3ee",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      backgroundImage: {
        "gradient-main":
          "linear-gradient(135deg, #22d3ee 0%, #06b6d4 50%, #0284c7 100%)",
        "gradient-radial-glow":
          "radial-gradient(circle at 50% 0%, rgba(34,211,238,0.2), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 36px rgba(34, 211, 238, 0.28)",
        "glow-lg": "0 0 70px rgba(6, 182, 212, 0.32)",
        premium: "0 8px 32px rgba(0, 0, 0, 0.35)",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        blob: "blob 12s infinite",
        gradient: "gradient 8s ease infinite",
        "spin-slow": "spin 12s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0px, 0px) scale(1)" },
          "33%": { transform: "translate(30px, -40px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.9)" },
        },
        gradient: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};
