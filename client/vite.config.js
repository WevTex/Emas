import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use relative assets so the app works on GitHub Pages project URLs.
export default defineConfig(({ isSsrBuild }) => ({
  base: process.env.GITHUB_ACTIONS && !process.env.VERCEL ? './' : '/',
  plugins: [react()],
  build: {
    copyPublicDir: !isSsrBuild,
    rollupOptions: isSsrBuild
      ? undefined
      : {
          output: {
            manualChunks: {
              'vendor-react': ['react', 'react-dom', 'react-router-dom'],
              'vendor-motion': ['framer-motion'],
              'vendor-http': ['axios']
            }
          }
        }
  },
}))
