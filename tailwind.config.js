/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': '#1E3E2F',
        'brand-sand': '#F4E9D6',
        'brand-brown': '#6B4226',
        'brand-gold': '#D4AF37',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Montserrat"', 'sans-serif'],
      },
      backgroundImage: {
        'pattern': "url('https://www.transparenttextures.com/patterns/cubes.png')", // Or similar subtle pattern
      }
    },
  },
  plugins: [],
}
