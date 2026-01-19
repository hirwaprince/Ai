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
        // Primary palette
        primary: {
          50: '#e6faf8',
          100: '#ccf5f1',
          200: '#99ebe3',
          300: '#79dad3',
          400: '#5fcfc6',
          500: '#45c4b9',
          600: '#37a099',
          700: '#2a7c77',
          800: '#1c5855',
          900: '#0f3433',
        },
        // Dark theme colors
        dark: {
          950: '#030404',
          900: '#060707',
          850: '#0a0b0b',
          800: '#0c1110',
          750: '#101514',
          700: '#141918',
          650: '#181d1c',
          600: '#1c2120',
          550: '#202524',
          500: '#2a2f2e',
          400: '#3d4342',
          300: '#515756',
          200: '#6b7170',
          100: '#a8b9b8',
        },
        // Accent colors
        accent: {
          teal: '#79dad3',
          cyan: '#5fcfc6',
          mint: '#a8e6cf',
        },
        // Text colors
        text: {
          primary: '#dfeceb',
          secondary: '#cfe2e0',
          muted: '#a8b9b8',
          dark: '#6b7170',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
        display: ['Poppins', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 12vmin, 8rem)', { lineHeight: '0.86', letterSpacing: '-0.02em' }],
        'display-lg': ['clamp(2.5rem, 10vmin, 6rem)', { lineHeight: '0.88', letterSpacing: '-0.015em' }],
        'display-md': ['clamp(2rem, 8vmin, 4rem)', { lineHeight: '0.9', letterSpacing: '-0.01em' }],
        'display-sm': ['clamp(1.5rem, 6vmin, 3rem)', { lineHeight: '0.92', letterSpacing: '-0.005em' }],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'fade-in-down': 'fadeInDown 0.6s ease-out',
        'slide-in-left': 'slideInLeft 0.6s ease-out',
        'slide-in-right': 'slideInRight 0.6s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeInDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(121, 218, 211, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(121, 218, 211, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'glow-teal': '0 0 30px rgba(121, 218, 211, 0.25)',
        'glow-teal-lg': '0 0 60px rgba(121, 218, 211, 0.35)',
        'inner-glow': 'inset 0 0 30px rgba(121, 218, 211, 0.1)',
      },
      backdropBlur: {
        xs: '2px',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-glow': 'radial-gradient(ellipse at center, rgba(121, 218, 211, 0.15) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
}