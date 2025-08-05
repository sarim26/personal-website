/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        '3xl': '1920px',
        'tall': { 'raw': '(min-height: 800px)' },
        'mobile': { 'raw': '(max-width: 767px)' },
        'tablet': { 'raw': '(min-width: 768px) and (max-width: 1023px)' },
      },
      colors: {
        'bg': '#FAFAFA',
        'bg-secondary': '#F8F9FA',
        'bg-tertiary': '#FFFFFF',
        'text': '#111111',
        'text-secondary': '#6B7280',
        'text-muted': '#9CA3AF',
        'primary': {
          DEFAULT: '#2D3436',
          light: '#636E72'
        },
        'secondary': {
          DEFAULT: '#00B894',
          light: '#00CEC9'
        },
        'accent': {
          'primary': '#6C5CE7',
          'secondary': '#A29BFE',
          'hover': '#81ECEC',
          'orange': '#F59E42',
          'red': '#EF4444',
          'orange-dark': '#FF7A1A',
          'orange-light': '#FFB347',
        },
        'divider': '#E5E5E5',
        'border': '#E5E7EB',
        'border-light': '#F3F4F6',
        'shadow': 'rgba(0, 0, 0, 0.1)',
        'shadow-light': 'rgba(0, 0, 0, 0.05)',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        space: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'text-shimmer': 'text-shimmer 2.5s ease-in-out infinite alternate',
        'gradient': 'gradient 15s ease infinite',
        'gradient-slow': 'gradient 25s ease infinite',
        'slide-up': 'slide-up 0.5s ease-out',
        'slide-down': 'slide-down 0.5s ease-out',
        'slide-left': 'slide-left 0.5s ease-out',
        'slide-right': 'slide-right 0.5s ease-out',
        'scale-up': 'scale-up 0.5s ease-out',
        'rotate-slow': 'rotate 15s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave': 'wave 8s linear infinite',
        'gradient-x': 'gradient-x 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'text-shimmer': {
          '0%': { 'background-position': '0% 50%' },
          '100%': { 'background-position': '100% 50%' },
        },
        gradient: {
          '0%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
          '100%': { 'background-position': '0% 50%' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-100px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-left': {
          '0%': { transform: 'translateX(100px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'slide-right': {
          '0%': { transform: 'translateX(-100px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        'scale-up': {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        'wave': {
          '0%': { transform: 'translateX(0) translateY(0)' },
          '50%': { transform: 'translateX(-25%) translateY(2%)' },
          '100%': { transform: 'translateX(0) translateY(0)' },
        },
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
      },
      fontFamily: {
        'orbitron': ['Orbitron', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'space': ['Space Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'mono': ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
        '8xl': ['6rem', { lineHeight: '1' }],
        '9xl': ['8rem', { lineHeight: '1' }],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #FAFAFA, #AEE6E6)',
        'section-gradient': 'linear-gradient(180deg, #FAFAFA, #FDDCDC)',
        'card-gradient': 'linear-gradient(145deg, #FFFFFF, #F8F9FA)',
        'orange-gradient': 'linear-gradient(135deg, #FF7A1A, #FFB347)',
        'orange-gradient-soft': 'linear-gradient(135deg, rgba(255, 122, 26, 0.1), rgba(255, 179, 71, 0.1))',
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 30px -5px rgba(0, 0, 0, 0.05)',
        'large': '0 10px 50px -12px rgba(0, 0, 0, 0.15)',
        'orange': '0 4px 25px -5px rgba(255, 122, 26, 0.3)',
        'orange-soft': '0 2px 15px -3px rgba(255, 122, 26, 0.1)',
      },
    },
  },
  plugins: [],
} 