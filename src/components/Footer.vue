<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { site } from '@/data/site'

defineOptions({ name: 'SiteFooter' })

const year = new Date().getFullYear()
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="top">
        <div class="brand">
          <p class="name">Donati Designs<span class="dot">.</span></p>
          <p class="sub">{{ site.descriptor }}</p>
          <p class="where">{{ site.location }} · {{ site.serves }}</p>
        </div>

        <nav class="links" aria-label="Footer">
          <RouterLink to="/work">Work</RouterLink>
          <RouterLink to="/services">Services</RouterLink>
          <RouterLink to="/prototypes">Custom apps &amp; prototypes</RouterLink>
          <RouterLink to="/about">About</RouterLink>
          <RouterLink to="/dallas-fort-worth">Dallas–Fort Worth</RouterLink>
          <RouterLink to="/book">Book a call</RouterLink>
          <RouterLink to="/privacy">Privacy</RouterLink>
        </nav>
      </div>

      <div class="bottom">
        <p>© {{ year }} Andrea Donati, trading as Donati Designs</p>
        <a :href="`mailto:${site.email}`">{{ site.email }}</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background: var(--ink);
  color: var(--paper);
  padding: 3.5rem 0 2rem;
}

.top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--line-on-dark);
}

.name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.3rem;
}

.dot {
  color: var(--accent);
}

.sub,
.where {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: rgba(251, 250, 246, 0.72);
  margin-top: 0.3rem;
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.6rem;
  align-items: flex-start;
}

.links a,
.bottom a {
  font-family: var(--font-mono);
  font-size: 0.88rem;
  text-decoration: none;
  padding: 0.3rem 0;
  border-bottom: 1px solid transparent;
}

.links a:hover,
.bottom a:hover {
  color: var(--accent);
  border-color: var(--accent);
}

.bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
  padding-top: 1.5rem;
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: rgba(251, 250, 246, 0.72);
}
</style>
