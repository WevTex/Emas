import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const criticalCssPlugin = (isSsrBuild) => ({
  name: 'emas-critical-css-and-defer-styles',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html) {
      if (isSsrBuild) return html
      const rawCss = readFileSync(resolve(__dirname, 'src/critical.css'), 'utf8')
      const minifiedCss = rawCss
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\s+/g, ' ')
        .replace(/\s*([{}:;,])\s*/g, '$1')
        .trim()

      let styleTagInjected = false
      let nextHtml = html.replace(
        /<link rel="stylesheet"([^>]*href="([^"]+\.css)"[^>]*)>/g,
        (_match, attrs, href) => {
          const criticalPrefix = styleTagInjected
            ? ''
            : ((styleTagInjected = true), `<style data-critical="">${minifiedCss}</style>\n    `)
          return (
            criticalPrefix +
            `<link rel="preload" as="style"${attrs} onload="this.onload=null;this.rel='stylesheet'">` +
            `<noscript><link rel="stylesheet" href="${href}"></noscript>`
          )
        }
      )
      if (!styleTagInjected) {
        nextHtml = nextHtml.replace(
          '</head>',
          `    <style data-critical="">${minifiedCss}</style>\n  </head>`
        )
      }
      return nextHtml
    }
  }
})

// Use relative assets so the app works on GitHub Pages project URLs.
export default defineConfig(({ isSsrBuild }) => ({
  base: process.env.GITHUB_ACTIONS && !process.env.VERCEL ? './' : '/',
  server: {
    proxy: {
      '/api': 'http://localhost:5000',
      '/uploads': 'http://localhost:5000',
      '/sitemap.xml': 'http://localhost:5000'
    }
  },
  plugins: [react(), criticalCssPlugin(isSsrBuild)],
  build: {
    copyPublicDir: !isSsrBuild,
    manifest: !isSsrBuild,
    rollupOptions: isSsrBuild
      ? { output: { inlineDynamicImports: true } }
      : {
          output: {
            manualChunks: {
              'vendor-react': ['react', 'react-dom', 'react-router-dom'],
              'vendor-http': ['axios']
            }
          }
        }
  },
}))
