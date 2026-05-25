/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        mint: '#a7f3d0',
        ink: '#0b0b0b',
        soft: '#f6fffb',
        mist: '#eefaf5',
      },
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 12px 40px rgba(0,0,0,0.08)',
        float: '0 20px 60px rgba(0,0,0,0.12)',
        card: '0 18px 50px rgba(11,11,11,0.10)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
    },
  },
  plugins: [],
};
