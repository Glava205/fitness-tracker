// tailwind.config.js
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { 500: '#FF6B35' },
        secondary: { 500: '#2EC4B6' },
        accent: { 500: '#1A535C' },
        background: '#F7FFF7', // ← должен быть здесь
      },
    },
  },
  plugins: [],
}