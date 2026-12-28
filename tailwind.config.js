/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        bakery: {
          50: '#FDFBF7',
          100: '#F7F2EC',
          200: '#EFE4D8',
          300: '#DECCB8',
          400: '#C4A482',
          500: '#A37A51',
          600: '#86613C',
          700: '#694A2D',
          800: '#543B25',
          900: '#402D1D',
          dark: '#1C1510',
        },
        cream: '#FBF9F5',
        gold: '#D4AF37',
        terracotta: '#C86D51'
      }
    },
  },
  plugins: [],
}
