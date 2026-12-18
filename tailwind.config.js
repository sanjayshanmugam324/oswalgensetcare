/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#111315',
        muted: '#a1a1aa',
        ember: '#e5b72f',
        cream: '#141618',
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
