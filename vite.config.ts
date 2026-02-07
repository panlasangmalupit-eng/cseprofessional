import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3002,
        host: '0.0.0.0',
        proxy: {
            '/api/paymongo': {
                target: 'https://api.paymongo.com',
                changeOrigin: true,
                rewrite: (path) => path.replace(/^\/api\/paymongo/, '/v1'),
                secure: false,
            }
        }
      },
      plugins: [
        react(),
        VitePWA({
          registerType: 'autoUpdate',
          devOptions: {
            enabled: false,
            suppressWarnings: true,
            type: 'module',
          },
          workbox: {
            cleanupOutdatedCaches: true,
            sourcemap: false
          },
          includeAssets: ['pwa-icon.svg'],
          manifest: {
            name: 'CSE PROFESSIONAL Reviewer',
            short_name: 'CSE PROFESSIONAL',
            description: 'Civil Service Exam Reviewer for Professional and Sub-Professional Levels',
            theme_color: '#2563eb',
            background_color: '#ffffff',
            display: 'standalone',
            orientation: 'portrait',
            icons: [
              {
                src: 'pwa-icon.svg',
                sizes: '192x192',
                type: 'image/svg+xml',
                purpose: 'any maskable'
              },
              {
                src: 'pwa-icon.svg',
                sizes: '512x512',
                type: 'image/svg+xml',
                purpose: 'any maskable'
              }
            ]
          }
        })
      ],
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      build: {
        chunkSizeWarningLimit: 1000,
        rollupOptions: {
            output: {
                manualChunks: (id) => {
                    if (id.includes('node_modules')) {
                        if (id.includes('firebase')) {
                            return 'firebase';
                        }
                        if (id.includes('react') || id.includes('react-dom')) {
                            return 'vendor';
                        }
                        if (id.includes('@google/genai')) {
                            return 'genai';
                        }
                    }
                }
            }
        }
      },
      test: {
        globals: true,
        environment: 'jsdom',
        setupFiles: './setupTests.ts',
      }
    };
});
