/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Cairo', 'Tahoma', 'sans-serif'] },
      colors: { teal2: '#14b8c4', deep: '#0b3b5c', mist: '#e9f8fb' },
    },
  },
  plugins: [],
}
