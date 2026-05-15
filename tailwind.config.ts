import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 18px 50px -30px rgb(15 23 42 / 0.45)',
      },
      colors: {
        ink: '#18212f',
        line: '#d9e2ec',
        mint: '#0f766e',
      },
    },
  },
  plugins: [],
} satisfies Config;
