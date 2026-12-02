import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL || 'https://globe-hotel.alexharris0079.workers.dev',
  output: 'static',
  adapter: cloudflare({ imageService: 'compile' }),
  integrations: [sitemap(), react()],
  vite: { plugins: [tailwindcss()] },
});
