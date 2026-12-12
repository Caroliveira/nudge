import path from 'path';
import { defineConfig, type Plugin } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { HOME, replaceHead } from './src/seo';

/** Writes the home page's <head> into index.html; scripts/prerender.mjs swaps it for the other pages. */
const pageHead = (): Plugin => ({
  name: 'nudge-page-head',
  transformIndexHtml: (html) => replaceHead(html, HOME),
});

export default defineConfig(() => {
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
      },
      plugins: [
        tailwindcss(),
        react(),
        pageHead(),
      ],
      resolve: {
        alias: {
          '@': path.resolve(__dirname, 'src'),
        }
      }
    };
});
