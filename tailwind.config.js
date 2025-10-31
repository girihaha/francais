/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        beige: '#f5f1e8',
        'deep-brown': '#3d2817',
        'warm-brown': '#5c4033',
        ivory: '#fffff0',
        gold: '#d4af37',
      },
    },
  },
  plugins: [],
};
