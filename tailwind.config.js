/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#071321',
        muted: '#a9bacb',
        ember: '#f47721',
        cream: '#0d2033',
        brand: {
          blue: '#249bd1',
        },
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        card: '0 16px 48px rgba(0, 0, 0, .35)',
      },
    },
  },
  plugins: [],
}
