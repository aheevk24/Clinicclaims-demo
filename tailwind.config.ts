import type { Config } from 'tailwindcss'
const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy:     '#1a2744',
        'navy-mid': '#1e3a6e',
        'navy-lt':  '#243358',
        gold:     '#c9a84c',
        'gold-lt':  '#dfc06a',
        cream:    '#f5f2ec',
        matte:    '#f7f7f6',
      },
      fontFamily: {
        fraunces: ['Fraunces', 'serif'],
        mono: ['Courier Prime', 'monospace'],
        sans: ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
