/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#05070f',
        panel: '#0b0f1a',
        card: '#141924',
        cardhi: '#1a2030',
      },
      boxShadow: {
        glow: '0 0 40px -6px rgba(139, 92, 246, 0.55), 0 0 90px -20px rgba(59, 130, 246, 0.45)',
        'glow-sm': '0 0 18px -4px rgba(168, 85, 247, 0.7)',
        panel: '0 0 120px -30px rgba(79, 70, 229, 0.55)',
      },
    },
  },
  plugins: [],
}
