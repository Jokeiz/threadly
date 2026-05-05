/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: { 950: '#06070b', 900: '#0a0c12', 800: '#11141c', 700: '#1a1e29', 600: '#252b3b' },
        slate: { 150: '#e6ebf2', 250: '#cdd5e1', 350: '#a3adbf', 450: '#7d889c' },
        accent: { DEFAULT: '#7df9d4', glow: '#5af0c6' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};
