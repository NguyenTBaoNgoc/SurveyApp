/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        'brand-green': '#1B4D24', // Thêm màu xanh dự án của bạn
        'brand-border': '#5A8D64',
      },
    },
  },
  plugins: [],
}