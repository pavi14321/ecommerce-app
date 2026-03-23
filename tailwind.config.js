/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#fef3e7',
          100: '#fce3c3',
          200: '#fad09b',
          300: '#f8bd73',
          400: '#f6ae55',
          500: '#f49f37',
          600: '#f29731',
          700: '#ef8c2a',
          800: '#ed8223',
          900: '#e97016',
        },
        dark: {
          50: '#f5f5f5',
          100: '#e8e8e8',
          200: '#c5c5c5',
          300: '#a2a2a2',
          400: '#5c5c5c',
          500: '#161616',
          600: '#141414',
          700: '#111111',
          800: '#0d0d0d',
          900: '#0a0a0a',
        }
      },
      animation: {
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.3s ease-in',
        'scale-in': 'scaleIn 0.3s ease-out',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
