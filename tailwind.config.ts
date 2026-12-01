import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        // Deal-grid theme: emerald + deep pine green, orange buy accent.
        ink: '#ffffff',
        card: '#ffffff',
        card2: '#ecfdf5',
        brand: { DEFAULT: '#059669', light: '#34d399', dark: '#047857' },
        pine: { DEFAULT: '#064e3b', light: '#065f46', deep: '#022c22', darkest: '#011f18' },
        navy: { DEFAULT: '#064e3b', light: '#065f46', deep: '#022c22' },
        electric: { DEFAULT: '#059669', light: '#6ee7b7', dark: '#047857' },
        accent: { DEFAULT: '#ffa51f', dark: '#e8890c' },
        deal: { DEFAULT: '#059669', soft: '#d1fae5', pale: '#ecfdf5' },
      },
      fontFamily: {
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
        body: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
