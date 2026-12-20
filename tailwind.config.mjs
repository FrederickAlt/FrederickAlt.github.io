import { siteConfig } from './site.config.ts';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: siteConfig.theme.colors,
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'soft-lg': '0 4px 12px rgba(32, 36, 42, 0.10)',
      },
    },
  },
  plugins: [],
};
