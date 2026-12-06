// tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./src/app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1A2B3C',
          dark: '#0F1A26',
        },
        green: {
          DEFAULT: '#2E8B57',
          light: '#4CAF50',
        },
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'], // or Inter, etc.
      },
    },
  },
  plugins: [],
};
