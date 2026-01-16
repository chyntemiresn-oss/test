import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5f6ff',
          500: '#5b5bd6',
          600: '#4c4cc1',
          700: '#3e3ea8',
        },
      },
    },
  },
  plugins: [],
};

export default config;
