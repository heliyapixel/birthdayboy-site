/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#8B0000",   // قرمز تیره
        dark: "#0b0b0b",      // مشکی
        card: "#1a1a1a",      // خاکستری خیلی تیره برای کارت‌ها
        textMain: "#ffffff",  // سفید
      },
      screens: {
        xs: '380px',
        s: '410px',
      },
    },
  },
  plugins: [],
}