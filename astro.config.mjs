// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://yonocompany.com',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  prefetch: false,
  devToolbar: { enabled: false },
  // assetsInlineLimit 0 keeps Astro's processed <script>s as external files so the CSP needs no 'unsafe-inline'.
  vite: { plugins: [tailwindcss()], build: { assetsInlineLimit: 0 } },
});
