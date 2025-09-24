import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        carthage: {
          gold: '#D4AF37',
          'deep-blue': '#0F172A',
          'mediterranean-blue': '#1E3A8A',
          'sandy-gold': '#F59E0B',
          'crimson': '#DC2626',
          'sand': '#FEF3C7',
          'dark-sand': '#D97706',
        }
      },
      fontFamily: {
        serif: ['Georgia', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config