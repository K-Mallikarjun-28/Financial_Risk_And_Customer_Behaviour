/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          surface: '#031427',
          surfaceDim: '#031427',
          surfaceBright: '#2a3a4f',
          surfaceContainerLowest: '#000f21',
          surfaceContainerLow: '#0b1c30',
          surfaceContainer: '#102034',
          surfaceContainerHigh: '#1b2b3f',
          surfaceContainerHighest: '#26364a',
          onSurface: '#d3e4fe',
          onSurfaceVariant: '#c6c6cd',
          outline: '#909097',
          primary: '#bec6e0',
          onPrimary: '#283044',
          primaryContainer: '#0f172a',
          onPrimaryContainer: '#798098',
          secondary: '#4edea3',
          onSecondary: '#003824',
          secondaryContainer: '#00a572',
          onSecondaryContainer: '#00311f',
          error: '#ffb4ab',
          onError: '#690005',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        tabular: ['Work Sans', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
