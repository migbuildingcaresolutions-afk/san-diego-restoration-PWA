// vite.config.js (REPLACE ALL CONTENT)

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa'; // 1. Import the PWA plugin

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // 2. Add the PWA plugin configuration
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      workbox: {
        // Cache external assets like fonts and third-party scripts
        globPatterns: ['**/*.{js,css,html,ico,png,svg,wasm,jpg,jpeg,webp}'],
      },
      devOptions: {
        enabled: true // Set to true to test PWA features during development
      },
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
      manifest: {
        name: 'San Diego Restoration PWA',
        short_name: 'SDR PWA',
        description: 'Water Damage and Restoration Management PWA',
        theme_color: '#1e3a8a', // Dark Blue
        background_color: '#ffffff',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ],
});
