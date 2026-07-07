import type { Config } from "tailwindcss";
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        jojo: ['"Black Ops One"', '"Bebas Neue"', 'system-ui'],
        ui: ['Orbitron', 'monospace'],
        bebas: ['"Bebas Neue"', 'sans-serif'],
      },
      colors: {
        jojo: {
          purple: '#7b2dff',
          gold: '#ffd700',
          pink: '#ff1a6d',
          cyan: '#00e5ff',
          morioh: '#0a0014',
          stand: '#b347ff',
        }
      },
      animation: {
        'menacing': 'menacing 8s linear infinite',
        'ora': 'ora 0.18s ease-out',
        'timestop': 'timestop 0.35s ease-in',
        'aura-pulse': 'aura 1.2s ease-in-out infinite',
      },
      keyframes: {
        menacing: {
          '0%': { transform: 'translateY(30px) rotate(-6deg)', opacity: '0' },
          '10%': { opacity: '0.55' },
          '90%': { opacity: '0.45' },
          '100%': { transform: 'translateY(-110vh) rotate(6deg)', opacity: '0' },
        },
        ora: {
          '0%': { transform: 'scale(0.4)', opacity: '0' },
          '30%': { transform: 'scale(1.4)', opacity: '1' },
          '100%': { transform: 'scale(1) translateY(-70px)', opacity: '0' },
        },
        timestop: { '0%': { filter: 'grayscale(0) brightness(1)' }, '100%': { filter: 'grayscale(1) brightness(0.72) contrast(1.25)' } },
        aura: { '0%,100%': { opacity: '0.38' }, '50%': { opacity: '0.82' } }
      },
      boxShadow: {
        'jojo': '0 0 24px rgba(255,0,170,0.45), 0 0 48px rgba(123,45,255,0.25)',
        'gold': '0 0 18px rgba(255,215,0,0.55)',
      }
    },
  },
  plugins: [],
};
export default config;
