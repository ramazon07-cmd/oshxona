/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#D4A843',        // saffron gold
        'primary-dark': '#B8922E', // deeper gold
        'primary-light': '#FFF6E8', // warm cream
        accent: '#1A6B8A',         // cobalt blue (Rishtan ceramics)
        'accent-dark': '#0E5570',  // deeper blue
        background: '#FDF8F2',     // warm off-white
        surface: '#FFFFFF',
        ink: '#1A1A1A',
        muted: '#6A6A6A',
        divider: '#E8DDD0',        // warm divider
        deep: '#0F1419',           // dark navy
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        '2.5xl': '1.25rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
        '7xl': '4rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite',
        'float': 'float 6s ease-in-out infinite',
        'steam': 'steam 3s ease-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        steam: {
          '0%': { opacity: '0', transform: 'translateY(0) scaleX(1)' },
          '50%': { opacity: '0.6', transform: 'translateY(-20px) scaleX(1.5)' },
          '100%': { opacity: '0', transform: 'translateY(-40px) scaleX(2)' },
        },
      },
    },
  },
  plugins: [],
}
