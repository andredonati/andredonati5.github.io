<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { site } from '@/data/site'

withDefaults(defineProps<{ heading?: string; text?: string }>(), {
  heading: 'Let’s talk about your business.',
  text: 'A free, no-pressure 20-minute call. Tell me what’s eating your time or what’s not working online, and I’ll tell you honestly whether I can help.',
})
</script>

<template>
  <section class="section section-dark cta-band" aria-labelledby="cta-heading">
    <div class="wrap inner">
      <div>
        <span class="kicker">next step</span>
        <h2 id="cta-heading">{{ heading }}</h2>
        <p class="lede">{{ text }}</p>
      </div>
      <div class="actions">
        <RouterLink to="/book" class="btn btn-primary">{{ site.ctaLabel }}</RouterLink>
        <p class="small">
          Or email <a :href="`mailto:${site.email}`" class="text-link">{{ site.email }}</a>
        </p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cta-band {
  position: relative;
  overflow: hidden;
}

.cta-band::after {
  content: '';
  position: absolute;
  right: -120px;
  top: -120px;
  width: 340px;
  height: 340px;
  border-radius: 50%;
  border: 48px solid rgba(var(--highlight-rgb), 0.16);
  pointer-events: none;
}

.inner {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 2.5rem;
  align-items: center;
  position: relative;
  z-index: 1;
}

h2 {
  margin-bottom: 1rem;
}

.actions {
  display: grid;
  gap: 1rem;
  justify-items: start;
}

.small {
  font-size: 0.92rem;
  color: rgba(251, 250, 246, 0.8);
}

@media (max-width: 820px) {
  .inner {
    grid-template-columns: 1fr;
  }
}
</style>
