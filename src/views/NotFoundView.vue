<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useHead } from '@unhead/vue'

useHead({
  title: 'Page not found | Donati Designs',
  meta: [{ name: 'robots', content: 'noindex' }],
})
</script>

<template>
  <section class="section">
    <div class="wrap narrow">
      <span class="kicker">404</span>
      <h1>That page doesn’t exist.</h1>
      <p class="lede">It may have moved when the site was updated.</p>
      <div class="btn-row">
        <RouterLink to="/" class="btn btn-primary">Go to the home page</RouterLink>
        <RouterLink to="/book" class="btn btn-outline">Book a call</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
h1 {
  margin-bottom: 1rem;
}
.btn-row {
  margin-top: 2rem;
}
</style>
