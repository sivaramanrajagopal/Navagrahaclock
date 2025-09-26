/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'vedic-gold': '#D4AF37',
        'vedic-red': '#DC2626',
        'vedic-green': '#059669',
        'vedic-blue': '#2563EB',
        'vedic-purple': '#7C3AED',
        'vedic-orange': '#EA580C',
        'vedic-silver': '#6B7280',
        'vedic-copper': '#B45309',
        'vedic-dark': '#1F2937',
      },
      fontFamily: {
        'tamil': ['Noto Sans Tamil', 'sans-serif'],
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'planet-move': 'planetMove 2s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        planetMove: {
          '0%, 100%': { transform: 'translateX(0px)' },
          '50%': { transform: 'translateX(2px)' },
        }
      }
    },
  },
  plugins: [],
}
