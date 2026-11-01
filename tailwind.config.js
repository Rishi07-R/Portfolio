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
        dark: {
          950: '#040407',
          900: '#08080d',
          850: '#0c0d16',
          800: '#11121e',
          750: '#161829',
          700: '#1c1f33',
          600: '#252942',
        },
        violet: {
          glow: 'rgba(139, 92, 246, 0.5)',
          deep: '#4c1d95',
          neon: '#a855f7',
          electric: '#8b5cf6',
          subtle: '#c084fc',
        },
        cyan: {
          glow: 'rgba(6, 182, 212, 0.45)',
          neon: '#22d3ee',
          electric: '#06b6d4',
          subtle: '#67e8f9',
        }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'glow-pulse': 'glow 4s ease-in-out infinite alternate',
        'spin-very-slow': 'spin 25s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        glow: {
          '0%': { opacity: '0.4', filter: 'blur(30px)' },
          '100%': { opacity: '0.85', filter: 'blur(45px)' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'noise-pattern': "radial-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px)",
      }
    },
  },
  plugins: [],
}
