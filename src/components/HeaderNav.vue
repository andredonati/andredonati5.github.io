<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { site } from '@/data/site'

const open = ref(false)
const route = useRoute()

watch(
  () => route.fullPath,
  () => (open.value = false)
)

const links = [
  { to: '/work', label: 'Work' },
  { to: '/services', label: 'Services' },
  { to: '/prototypes', label: 'Prototypes' },
  { to: '/about', label: 'About' },
]
</script>

<template>
  <header class="site-header">
    <div class="wrap bar">
      <RouterLink to="/" class="wordmark">
        <span class="wordmark-name">Donati Designs<span class="dot">.</span></span>
        <span class="wordmark-sub">{{ site.descriptor }}</span>
      </RouterLink>

      <nav class="nav" aria-label="Main">
        <RouterLink v-for="l in links" :key="l.to" :to="l.to" class="nav-link">{{
          l.label
        }}</RouterLink>
        <RouterLink to="/book" class="btn btn-primary nav-cta">Book a call</RouterLink>
      </nav>

      <button
        type="button"
        class="menu-toggle"
        :aria-expanded="open"
        aria-controls="mobile-nav"
        @click="open = !open"
      >
        <span class="visually-hidden">Menu</span>
        <span class="burger" :class="{ open }" aria-hidden="true"><span></span></span>
      </button>
    </div>

    <nav id="mobile-nav" class="mobile-nav" :class="{ open }" aria-label="Mobile">
      <div class="wrap">
        <RouterLink v-for="l in links" :key="l.to" :to="l.to" class="mobile-link">{{
          l.label
        }}</RouterLink>
        <RouterLink to="/book" class="btn btn-primary mobile-cta">{{ site.ctaLabel }}</RouterLink>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 900;
  background: rgba(251, 250, 246, 0.94);
  backdrop-filter: saturate(160%) blur(8px);
  border-bottom: 1px solid var(--line);
}

.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 72px;
}

.wordmark {
  display: flex;
  flex-direction: column;
  text-decoration: none;
  line-height: 1.15;
}

.wordmark-name {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 1.3rem;
  letter-spacing: -0.02em;
  color: var(--primary-deep);
}

.dot {
  color: var(--accent);
}

.wordmark-sub {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--ink-soft);
}

.nav {
  display: flex;
  align-items: center;
  gap: 1.9rem;
}

.nav-link {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  text-decoration: none;
  padding: 0.35rem 0;
  border-bottom: 2px solid transparent;
  transition: border-color 0.15s ease;
}

.nav-link:hover,
.nav-link.router-link-active {
  border-color: var(--accent);
}

.nav-cta {
  min-height: 42px;
  padding: 0.6rem 1.1rem;
  font-size: 0.95rem;
}

.menu-toggle {
  display: none;
  width: 48px;
  height: 48px;
  background: none;
  border: none;
  cursor: pointer;
  border-radius: var(--radius-sm);
}

.burger,
.burger span,
.burger::before,
.burger::after {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--ink);
  margin: 0 auto;
  transition:
    transform 0.2s ease,
    opacity 0.2s ease;
}

.burger {
  position: relative;
  background: transparent;
}

.burger span {
  position: absolute;
}

.burger::before,
.burger::after {
  content: '';
  position: absolute;
}

.burger::before {
  top: -7px;
}

.burger::after {
  top: 7px;
}

.burger.open span {
  opacity: 0;
}

.burger.open::before {
  transform: translateY(7px) rotate(45deg);
}

.burger.open::after {
  transform: translateY(-7px) rotate(-45deg);
}

.mobile-nav {
  display: none;
}

@media (max-width: 820px) {
  .nav {
    display: none;
  }

  .menu-toggle {
    display: block;
  }

  .mobile-nav.open {
    display: block;
    border-top: 1px solid var(--line);
    padding: 0.5rem 0 1.5rem;
  }

  .mobile-link {
    display: block;
    font-family: var(--font-display);
    font-weight: 700;
    font-size: 1.5rem;
    text-decoration: none;
    padding: 0.7rem 0;
    border-bottom: 1px solid var(--line);
  }

  .mobile-link.router-link-active {
    color: var(--primary);
  }

  .mobile-cta {
    margin-top: 1.25rem;
    width: 100%;
  }
}
</style>
