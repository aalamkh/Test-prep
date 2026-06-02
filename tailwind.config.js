/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Deep navy / slate exam-serious palette
        navy: {
          50: '#f0f4f9',
          100: '#dbe4f0',
          200: '#bccde3',
          300: '#90accf',
          400: '#5d83b6',
          500: '#3c629d',
          600: '#2e4d82',
          700: '#273f6a',
          800: '#1d2d4d', // primary surface
          900: '#141f38', // sidebar / deepest
          950: '#0c1424',
        },
        accent: {
          DEFAULT: '#d4af37', // muted gold for an official, exam-serious feel
          soft: '#e6c869',
        },
      },
      boxShadow: {
        card: '0 1px 3px rgba(15, 23, 42, 0.08), 0 1px 2px rgba(15, 23, 42, 0.04)',
        'card-lg': '0 4px 16px rgba(15, 23, 42, 0.10)',
      },
    },
  },
  plugins: [],
}
