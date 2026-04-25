/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./content/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Cormorant Garamond", "serif"],
        body: ["DM Sans", "sans-serif"],
      },
      colors: {
        brand: {
          DEFAULT: "#8B6914",
          light: "#C9A84C",
          dark: "#5A420A",
        },
        neutral: {
          50: "#FDFAF5",
          100: "#F5EFE0",
          200: "#E8D9BB",
          800: "#3A3026",
          900: "#1C160E",
        },
      },
      keyframes: {
        shimmer: {
          to: { backgroundPosition: "200% center" },
        },
        fadeIn: {
          from: { opacity: 0, transform: "translateY(16px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        shimmer: "shimmer 3s linear infinite",
        fadeIn: "fadeIn 0.5s ease forwards",
      },
    },
  },
  plugins: [],
};
