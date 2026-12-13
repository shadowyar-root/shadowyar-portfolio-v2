/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#020509',
        panel: 'rgba(6,15,21,.78)',
        cyan: '#00eaff',
        neon: '#00ff9d',
        accent: '#8b5cf6',
        text: '#eaffff',
        muted: '#78969b',
        line: 'rgba(0,234,255,.16)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 30px rgba(0,234,255,.18)',
        'glow-cyan': '0 0 25px rgba(0,234,255,.35)',
      },
      transitionTimingFunction: {
        hud: 'cubic-bezier(.2,.8,.2,1)',
      },
    },
  },
  plugins: [],
};
