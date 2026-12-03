/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Semantic colours; the values and their contrast rules live in src/index.css.
        warm: 'var(--nudge-warm)',
        surface: 'var(--nudge-surface)',
        soft: 'var(--nudge-soft)',
        subtle: 'var(--nudge-subtle)',
        muted: 'var(--nudge-muted)',
        text: 'var(--nudge-text)',
        ink: 'var(--nudge-ink)',
        accent: 'var(--nudge-accent)',
        success: 'var(--nudge-success)',
        'success-dark': 'var(--nudge-success-dark)',
        info: 'var(--nudge-info)',
      },
      fontFamily: {
        sans: ['Figtree', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          'from': { opacity: '0', transform: 'translateY(10px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
