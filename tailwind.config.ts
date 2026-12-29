import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          50:  '#eef2f7',
          100: '#d5e0ec',
          200: '#aac1d9',
          300: '#7fa2c6',
          400: '#5483b3',
          500: '#2964a0',
          600: '#1f4e80',
          700: '#183c61',
          800: '#122d49',
          900: '#1B2E4B',
          950: '#0d1d2e',
        },
        gold: {
          300: '#e8c97a',
          400: '#ddb85c',
          500: '#C9A047',
          600: '#a8843a',
          700: '#87692e',
        },
        sage: {
          400: '#6fa882',
          500: '#4D7C5F',
          600: '#3d634c',
          700: '#2d4a38',
        },
        cream: {
          DEFAULT: '#F8F5F0',
          dark: '#EDE9E2',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans:  ['var(--font-jakarta)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up':    'fadeUp 0.7s ease-out forwards',
        'fade-in':    'fadeIn 0.5s ease-out forwards',
        'slide-left': 'slideLeft 0.6s ease-out forwards',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideLeft: {
          '0%':   { opacity: '0', transform: 'translateX(24px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      backgroundImage: {
        'hero-gradient':    'linear-gradient(135deg, #1B2E4B 0%, #0d1d2e 60%, #122d49 100%)',
        'gold-gradient':    'linear-gradient(135deg, #C9A047 0%, #ddb85c 100%)',
        'section-gradient': 'linear-gradient(180deg, #F8F5F0 0%, #ffffff 100%)',
      },
    },
  },
  plugins: [],
}

export default config
