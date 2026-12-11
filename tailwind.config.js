module.exports = {
  content: ["./**/*.html"],
  theme: {
    extend: {},
  },
}
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {}
  }
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      animation: {
        typewriter: 'typewriter 4s steps(40) forwards',
        caret: 'blink 0.7s step-end infinite',
      },
      keyframes: {
        typewriter: {
          from: { width: '0' },
          to: { width: '100%' },
        },
        blink: {
          '0%, 50%, 100%': { borderColor: 'black' },
          '25%, 75%': { borderColor: 'transparent' },
        },
      },
    },
  },
  plugins: [],
}
