// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

import mdx from '@astrojs/mdx';

import { syntaxTheme } from './src/lib/syntax-theme';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  },

  markdown: {
    shikiConfig: {
      // Colours come from the --color-code-* tokens in src/styles/theme.css.
      theme: syntaxTheme
    }
  },

  integrations: [react(), mdx()]
});
