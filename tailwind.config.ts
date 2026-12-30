import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#0a0604',
          900: '#120b06',
          800: '#1c120a',
          700: '#291b10',
          600: '#3d2818',
        },
        ivory: {
          50: '#fffdf8',
          100: '#faf4e8',
          200: '#f2e7d3',
          300: '#e7d5b5',
        },
        gold: {
          200: '#f5df9c',
          300: '#e9c461',
          400: '#d8a632',
          500: '#c38c1c',
          600: '#9c6c10',
        },
        crimson: {
          500: '#a82026',
          600: '#8b1015',
          700: '#6e0c10',
          800: '#4e080b',
        },
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        sans: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        telugu: ['var(--font-telugu)', 'var(--font-dm-sans)', 'sans-serif'],
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #f5df9c 0%, #d8a632 45%, #a87614 100%)',
        'obsidian-radial': 'radial-gradient(circle at 65% 35%, rgba(216,166,50,0.16), transparent 55%)',
      },
      boxShadow: {
        gold: '0 16px 48px -12px rgba(216, 166, 50, 0.32)',
        'luxury-dark': '0 30px 80px -20px rgba(0, 0, 0, 0.65)',
        'luxury-light': '0 24px 60px -18px rgba(38, 22, 12, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
