/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      // Same values as the :root palette in Games/*.html
      colors: {
        navy: '#0A1830',
        panel: '#102847',
        ink: '#060E1C',
        amber: '#FFB627',
        paper: '#F2EFE6',
        haze: '#A9B5C9',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}

