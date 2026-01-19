/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  // Enable class based dark mode so toggling the "dark" class on <html> works
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
}