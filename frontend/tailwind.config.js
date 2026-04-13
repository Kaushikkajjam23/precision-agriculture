/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-green': '#16a34a',
        'light-green': '#4ade80',
        'dark-green': '#15803d',
      }
    },
  },
  plugins: [],
}
