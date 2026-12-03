/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Solarized Light scheme
        base3: '#FDF6E3',
        base2: '#eee8d5',
        base1: '#93a1a1',
        base0: '#839496',
        base00: '#657b83',
        base01: '#586e75',
        yellow: '#b58900',
        orange: '#cb4b16',
        red: '#dc322f',
        magenta: '#d33682',
        violet: '#6c71c4',
        blue: '#268bd2',
        cyan: '#2aa198',
        green: '#859900',
        
        // Semantic aliases. The values live in src/index.css as CSS variables, so the
        // Appearance setting can swap the whole palette (`:root` = classic, `[data-ui="deck"]` = deck).
        // Text colours must meet WCAG AA 4.5:1 on both `warm` and `surface`, and `warm` text on
        // `accent`/`success` buttons must too, in both palettes. Keep it that way when tweaking.
        warm: 'var(--nudge-warm)',
        surface: 'var(--nudge-surface)',
        soft: 'var(--nudge-soft)',
        subtle: 'var(--nudge-subtle)',
        muted: 'var(--nudge-muted)',
        text: 'var(--nudge-text)',
        accent: 'var(--nudge-accent)',
        success: 'var(--nudge-success)',
        'success-dark': 'var(--nudge-success-dark)',
        info: 'var(--nudge-info)',

        // Effort levels: tag text, tag background and bar fill.
        'effort-low': 'var(--nudge-effort-low)',
        'effort-low-soft': 'var(--nudge-effort-low-soft)',
        'effort-low-bar': 'var(--nudge-effort-low-bar)',
        'effort-medium': 'var(--nudge-effort-medium)',
        'effort-medium-soft': 'var(--nudge-effort-medium-soft)',
        'effort-medium-bar': 'var(--nudge-effort-medium-bar)',
        'effort-high': 'var(--nudge-effort-high)',
        'effort-high-soft': 'var(--nudge-effort-high-soft)',
        'effort-high-bar': 'var(--nudge-effort-high-bar)',
      },
      fontFamily: {
        sans: ['var(--nudge-font-sans)'],
        serif: ['var(--nudge-font-serif)'],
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
