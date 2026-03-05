/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Airbnb's brand colors
        airbnb: {
          red: '#FF385C',
          'red-hover': '#E31C5F',
          'red-light': '#FFF0F2',
          dark: '#222222',
          gray: '#717171',
          'light-gray': '#DDDDDD',
          'bg-gray': '#F7F7F7',
        },
      },
      fontFamily: {
        // Airbnb uses Cedarville Cursive for logo and a clean sans for body
        sans: ['Circular', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'nav': '0 1px 2px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05)',
        'card': '0 6px 16px rgba(0,0,0,0.12)',
        'card-hover': '0 6px 20px rgba(0,0,0,0.2)',
        'search': '0 16px 32px rgba(0,0,0,0.15), 0 3px 8px rgba(0,0,0,0.1)',
        'pill': '0 1px 2px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05)',
      },
      borderRadius: {
        'pill': '9999px',
        'xl2': '16px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'heart-pop': 'heartPop 0.2s ease-out',
      },
      keyframes: {
        fadeIn: { from: { opacity: 0 }, to: { opacity: 1 } },
        slideUp: { from: { opacity: 0, transform: 'translateY(10px)' }, to: { opacity: 1, transform: 'translateY(0)' } },
        heartPop: { '0%': { transform: 'scale(1)' }, '50%': { transform: 'scale(1.3)' }, '100%': { transform: 'scale(1)' } },
      },
    },
  },
  plugins: [],
}