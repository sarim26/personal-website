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
        'tall': { 'raw': '(min-height: 800px)' },
      },
      colors: {
        'tech-dark': '#0A192F',
        'tech-blue': '#64FFDA',
        'tech-gray': {
          light: '#8892B0',
          dark: '#495670',
        },
        'neon': {
          blue: '#00F0FF',
          purple: '#FF00F0',
          green: '#00FF9D',
        },
        'gradient': {
          start: '#1a1a3d',
          mid: '#4a2b67',
          end: '#2b4a67',
        }
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        space: ['Space Grotesk', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
        'float': 'float 6s ease-in-out infinite',
        'text-shimmer': 'text-shimmer 2.5s ease-in-out infinite alternate',
        'gradient': 'gradient 15s ease infinite',
        'gradient-slow': 'gradient 25s ease infinite',
        'line-flow': 'line-flow 10s linear infinite',
        'slide-up': 'slide-up 0.5s ease-out',
        'slide-down': 'slide-down 0.5s ease-out',
        'slide-left': 'slide-left 0.5s ease-out',
        'slide-right': 'slide-right 0.5s ease-out',
        'scale-up': 'scale-up 0.5s ease-out',
        'rotate-slow': 'rotate 15s linear infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'wave': 'wave 8s linear infinite',
      },
      keyframes: {
        glow: {
          '0%': { 'box-shadow': '0 0 10px #64FFDA40, 0 0 20px #64FFDA30, 0 0 30px #64FFDA20' },
          '100%': { 'box-shadow': '0 0 20px #64FFDA50, 0 0 30px #64FFDA40, 0 0 40px #64FFDA30' },
        },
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
        'line-flow': {
          '0%': { transform: 'translateX(0) translateY(0)' },
          '100%': { transform: 'translateX(100%) translateY(100%)' },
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
      },
      backgroundImage: {
        'tech-gradient': 'linear-gradient(45deg, var(--tw-gradient-from) 0%, var(--tw-gradient-to) 100%)',
        'glow-gradient': 'linear-gradient(45deg, #64FFDA 0%, #00F0FF 100%)',
        'hero-gradient': 'radial-gradient(circle at 50% 50%, #4a2b67 0%, #1a1a3d 50%, #0A192F 100%)',
        'section-gradient': 'linear-gradient(180deg, rgba(10,25,47,0) 0%, rgba(74,43,103,0.1) 100%)',
        'about-pattern': 'radial-gradient(circle at 50% 50%, #4a2b67 0%, transparent 50%)',
        'projects-pattern': 'linear-gradient(60deg, rgba(74,43,103,0.1) 25%, transparent 25.5%, transparent 75%, rgba(74,43,103,0.1) 75.5%, rgba(74,43,103,0.1)), linear-gradient(120deg, rgba(74,43,103,0.1) 25%, transparent 25.5%, transparent 75%, rgba(74,43,103,0.1) 75.5%, rgba(74,43,103,0.1))',
        'services-pattern': 'linear-gradient(0deg, rgba(10,25,47,0) 0%, rgba(100,255,218,0.05) 100%)',
        'contact-pattern': 'radial-gradient(circle at 25% 25%, rgba(74,43,103,0.1) 0%, transparent 50%), radial-gradient(circle at 75% 75%, rgba(100,255,218,0.05) 0%, transparent 50%)',
      },
    },
  },
  plugins: [],
} 