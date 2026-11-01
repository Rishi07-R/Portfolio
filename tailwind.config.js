/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Midnight Luxury Theme Colors
        midnight: {
          950: '#070A14',
          900: '#0B1020', // Main background
          850: '#0E1426', // Section transition background
          800: '#151C2E', // Card background
          750: '#182033',
          700: '#1B2438', // Secondary surfaces
          600: '#232E47',
        },
        lavender: {
          DEFAULT: '#A78BFA', // Primary accent (muted lavender)
          light: '#C4B5FD',
          soft: '#DDD6FE',
          muted: '#8B5CF6',
          glow: 'rgba(167, 139, 250, 0.12)',
        },
        softblue: {
          DEFAULT: '#7DD3FC', // Secondary accent (soft blue)
          light: '#BAE6FD',
          soft: '#E0F2FE',
          muted: '#38BDF8',
          glow: 'rgba(125, 211, 252, 0.12)',
        },
        // Semantic aliases for consistency
        dark: {
          950: '#070A14',
          900: '#0B1020', // Main background
          850: '#0E1426',
          800: '#151C2E', // Card background
          750: '#182033',
          700: '#1B2438', // Secondary surfaces
          600: '#232E47',
        },
        violet: {
          DEFAULT: '#A78BFA',
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          glow: 'rgba(167, 139, 250, 0.15)',
        },
        cyan: {
          DEFAULT: '#7DD3FC',
          50: '#F0F9FF',
          100: '#E0F2FE',
          200: '#BAE6FD',
          300: '#7DD3FC',
          400: '#7DD3FC',
          500: '#38BDF8',
          600: '#0284C7',
          glow: 'rgba(125, 211, 252, 0.15)',
        }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 7s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'glow-pulse': 'glow 5s ease-in-out infinite alternate',
        'spin-very-slow': 'spin 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { opacity: '0.2', filter: 'blur(35px)' },
          '100%': { opacity: '0.45', filter: 'blur(55px)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'noise-pattern': "radial-gradient(rgba(255, 255, 255, 0.015) 1px, transparent 1px)",
      }
    },
  },
  plugins: [],
}
