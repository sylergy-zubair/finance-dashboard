// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://sylergy-zubair.github.io',
  base: '/finance-dashboard',
  vite: {
    plugins: [tailwindcss()],
  },
});
