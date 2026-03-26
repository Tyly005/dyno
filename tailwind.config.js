/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['"DM Sans"', 'sans-serif'],
      },
      colors: {
        gold: {
          DEFAULT: '#b8935a',
          light: '#d4a96a',
          muted: 'rgba(184,147,90,0.25)',
        },
        cream: '#f5f1eb',
        'warm-white': '#faf8f4',
        charcoal: '#1a1a18',
        mid: '#3d3d38',
        stone: '#8c8476',
        'light-stone': '#c8c0b4',
      },
      letterSpacing: {
        widest2: '0.22em',
      },
    },
  },
  plugins: [],
}
