/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        heading: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        accent: ['"Cinzel"', 'serif'],
      },
      colors: {
        gold: {
          50: '#fdfbf3',
          100: '#faf5e0',
          200: '#f4e9b8',
          300: '#edd88a',
          400: '#e5c55a',
          500: '#d4a843',
          600: '#b8882e',
          700: '#8f6520',
          800: '#6b4a18',
          900: '#4a3210',
        },
        obsidian: {
          50: '#f5f5f5',
          100: '#e8e8e8',
          200: '#c8c8c8',
          300: '#a0a0a0',
          400: '#707070',
          500: '#505050',
          600: '#383838',
          700: '#282828',
          800: '#181818',
          900: '#0d0d0d',
          950: '#080808',
        },
        cream: {
          50: '#fefdf9',
          100: '#fdf9f0',
          200: '#faf2dc',
          300: '#f5e8c0',
          400: '#edd99a',
        },
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #d4a843 0%, #f4e9b8 50%, #b8882e 100%)',
        'dark-gradient': 'linear-gradient(180deg, #0d0d0d 0%, #181818 100%)',
        'hero-gradient': 'linear-gradient(135deg, #080808 0%, #181818 60%, #1a1408 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(212, 168, 67, 0.4)' },
          '50%': { boxShadow: '0 0 0 20px rgba(212, 168, 67, 0)' },
        },
      },
      boxShadow: {
        'gold': '0 4px 30px rgba(212, 168, 67, 0.3)',
        'gold-lg': '0 8px 60px rgba(212, 168, 67, 0.4)',
        'dark': '0 25px 80px rgba(0, 0, 0, 0.8)',
        'card': '0 20px 60px rgba(0, 0, 0, 0.5)',
      },
      letterSpacing: {
        'ultra': '0.25em',
        'mega': '0.35em',
      },
    },
  },
  plugins: [],
}