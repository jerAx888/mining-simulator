/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        game: ['"Press Start 2P"', 'monospace'],
        ui: ['"Rajdhani"', 'sans-serif'],
      },
      colors: {
        stone: '#8B8B8B',
        copper: '#B87333',
        iron: '#C0C0C0',
        gold: '#FFD700',
        diamond: '#00FFFF',
      }
    }
  },
  plugins: []
}
