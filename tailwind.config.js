/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        royal: '#0B3C9B',
        gold: '#FFD700',
        flame: '#E01A22',
        night: '#071E4A',
        pure: '#FFFFFF',
        mist: '#F8FAFC',
      },
      fontFamily: {
        display: ['Anton', 'Montserrat', 'sans-serif'],
        sans: ['Inter', 'Montserrat', 'sans-serif'],
      },
      boxShadow: { card: '0 10px 30px rgba(7,30,74,.08)' },
    },
  },
  plugins: [],
}
