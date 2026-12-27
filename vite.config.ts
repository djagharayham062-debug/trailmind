import basicSsl from '@vitejs/plugin-basic-ssl';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => ({
  // Relative paths let the build run from any folder or static host.
  base: './',
  plugins: [
    react(),
    // Android browsers only share GPS with HTTPS pages, so `npm run dev:phone`
    // serves the app over a self-signed certificate.
    mode === 'phone' && basicSsl(),
    // Caches the app itself (not map tiles) so it opens without a connection.
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon.svg'],
      workbox: { globPatterns: ['**/*.{js,css,html,svg,png,woff2}'] },
      manifest: {
        name: 'TrailMind',
        short_name: 'TrailMind',
        description: 'Plan hikes, follow the route and keep safety information close.',
        theme_color: '#0f3326',
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
        ],
      },
    }),
  ],
}));
