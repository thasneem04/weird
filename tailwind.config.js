/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      animation: {
        float: 'float 16s ease-in-out infinite',
        drift: 'drift 18s linear infinite',
        pulseGlow: 'pulseGlow 2.8s ease-in-out infinite',
        glitch: 'glitch 500ms steps(2) 4',
        wiggle: 'wiggle 180ms ease-in-out 4',
      },
      boxShadow: {
        neon: '0 0 0 1px rgba(255,255,255,0.06), 0 12px 40px rgba(8, 145, 178, 0.25)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-18px) rotate(8deg)' },
        },
        drift: {
          '0%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(30px, -20px, 0)' },
          '100%': { transform: 'translate3d(0, 0, 0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(103, 232, 249, 0.08)' },
          '50%': { boxShadow: '0 0 40px 10px rgba(103, 232, 249, 0.18)' },
        },
        glitch: {
          '0%': { transform: 'translate(0)' },
          '25%': { transform: 'translate(-6px, 2px)' },
          '50%': { transform: 'translate(5px, -3px)' },
          '75%': { transform: 'translate(-2px, 4px)' },
          '100%': { transform: 'translate(0)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-10px)' },
          '75%': { transform: 'translateX(10px)' },
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
