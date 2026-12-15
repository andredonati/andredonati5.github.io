import { fileURLToPath, URL } from 'node:url'
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import { publishedCaseStudies } from './src/data/caseStudies'

const SITE_URL = 'https://adonati.com'

// Every page that gets prerendered to static HTML. Drafts are never included.
function pagePaths() {
  return [
    '/',
    '/work',
    ...publishedCaseStudies.map((c) => `/case-studies/${c.slug}`),
    '/services',
    '/prototypes',
    '/about',
    '/dallas-fort-worth',
    '/book',
    '/privacy',
  ]
}

export default defineConfig({
  base: '/',
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    // flat: /about -> about.html, which GitHub Pages serves at /about with no redirect
    dirStyle: 'flat',
    beastiesOptions: { preloadFonts: false },
    includedRoutes: () => [...pagePaths(), '/404'],
    onFinished() {
      const outDir = fileURLToPath(new URL('./dist', import.meta.url))
      const urls = pagePaths()
        .map((p) => `  <url><loc>${SITE_URL}${p === '/' ? '/' : p}</loc></url>`)
        .join('\n')
      writeFileSync(
        join(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
    },
  },
})
