<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { CaseStudy } from '@/data/caseStudies'

withDefaults(defineProps<{ study: CaseStudy; featured?: boolean; headingLevel?: 'h2' | 'h3' }>(), {
  headingLevel: 'h3',
})
</script>

<template>
  <article class="card" :class="{ featured }">
    <div class="body">
      <div class="meta">
        <span v-if="!study.published" class="tag tag-draft">Draft, not live</span>
        <span v-for="s in study.services" :key="s" class="tag">{{ s }}</span>
      </div>
      <component :is="headingLevel" class="card-title">
        <RouterLink :to="`/case-studies/${study.slug}`" class="title-link">{{
          study.client
        }}</RouterLink>
      </component>
      <p class="summary">{{ study.summary }}</p>
      <p class="teaser">{{ study.teaser }}</p>
      <span class="more" aria-hidden="true">Read the case study →</span>
    </div>

    <dl v-if="study.results.length" class="results">
      <div v-for="r in study.results" :key="r.label" class="result">
        <dt>{{ r.label }}</dt>
        <dd>{{ r.value }}</dd>
      </div>
    </dl>
    <div v-else class="results results-empty">
      <p>{{ study.platform }}</p>
      <p v-if="study.established">Est. {{ study.established }}</p>
      <p>{{ study.location }}</p>
    </div>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  transition:
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}

.card:hover {
  border-color: var(--primary);
  box-shadow: 0 10px 30px -18px rgba(var(--primary-deep-rgb), 0.45);
}

.body {
  padding: clamp(1.5rem, 3vw, 2.25rem);
}

.meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1rem;
}

.card-title {
  font-size: clamp(1.5rem, 2.6vw, 1.9rem);
}

/* whole card is clickable via the title link */
.title-link {
  text-decoration: none;
}

.title-link::after {
  content: '';
  position: absolute;
  inset: 0;
}

.summary {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--ink-soft);
  margin-top: 0.4rem;
}

.teaser {
  margin-top: 1rem;
}

.more {
  display: inline-block;
  margin-top: 1.25rem;
  font-weight: 600;
  color: var(--primary);
}

.card:hover .more {
  text-decoration: underline;
  text-decoration-color: var(--accent);
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}

.results {
  background: var(--primary-deep);
  color: var(--paper);
  padding: clamp(1.5rem, 3vw, 2.25rem);
  display: grid;
  align-content: center;
  gap: 1.25rem;
}

.result {
  display: flex;
  flex-direction: column-reverse;
}

.result dd {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2rem, 4vw, 2.6rem);
  line-height: 1;
  color: var(--highlight);
}

.result dt {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: rgba(251, 250, 246, 0.8);
  margin-top: 0.35rem;
}

.results-empty {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  gap: 0.4rem;
}

@media (max-width: 760px) {
  .card {
    grid-template-columns: 1fr;
  }

  .results:not(.results-empty) {
    grid-template-columns: repeat(3, 1fr);
    gap: 0.75rem;
  }

  .result dd {
    font-size: 1.6rem;
  }
}
</style>
