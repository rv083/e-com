/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f7f6f2",
          100: "#ece8db",
          500: "#6f5d48",
          600: "#5b4b39",
          700: "#47392c"
        }
      },
      boxShadow: {
        soft: "0 12px 30px rgba(15, 23, 42, 0.08)"
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(circle at top, rgba(255,255,255,0.6), transparent 45%), linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0))"
      }
    }
  },
  plugins: []
};
