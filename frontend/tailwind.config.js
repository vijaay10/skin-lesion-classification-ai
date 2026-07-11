/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eff9ff', 100: '#daf1ff', 200: '#bce7ff', 300: '#8ed9ff',
          400: '#59c1ff', 500: '#33a4ff', 600: '#1b84f5', 700: '#146ce1',
          800: '#1758b6', 900: '#194c8f', 950: '#142f57',
        },
        teal: {
          400: '#2dd4bf', 500: '#14b8a6', 600: '#0d9488',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(51,164,255,0.45)',
        card: '0 10px 40px -15px rgba(0,0,0,0.15)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-12px)' } },
        shimmer: { '100%': { transform: 'translateX(100%)' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
