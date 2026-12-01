<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useHead } from '@unhead/vue'
import HeaderNav from './components/HeaderNav.vue'
import SiteFooter from './components/Footer.vue'
import displayFont from './assets/fonts/space-grotesk-latin-wght-normal.woff2?url'
import bodyFont from './assets/fonts/inter-latin-wght-normal.woff2?url'

useHead({
  htmlAttrs: { lang: 'en' },
  titleTemplate: (t?: string) => t || 'Donati Designs',
  link: [displayFont, bodyFont].map((href) => ({
    rel: 'preload',
    as: 'font',
    type: 'font/woff2',
    href,
    crossorigin: 'anonymous' as const,
  })),
})
</script>

<template>
  <a href="#main" class="skip-link">Skip to content</a>
  <HeaderNav />
  <main id="main">
    <RouterView />
  </main>
  <SiteFooter />
</template>
