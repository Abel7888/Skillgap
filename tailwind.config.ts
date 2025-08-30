import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2563eb',
          light: '#60a5fa',
          accent: '#22d3ee',
          pink: '#f472b6',
          amber: '#f59e0b',
          green: '#22c55e',
        },
      },
      gradientColorStops: {
        start: '#22d3ee',
        mid: '#60a5fa',
        end: '#f472b6'
      }
    },
  },
  plugins: [],
} satisfies Config
