<script setup lang="ts">
import { visibleCaseStudies } from '@/data/caseStudies'
import { usePageMeta } from '@/composables/usePageMeta'
import CaseStudyCard from '@/components/CaseStudyCard.vue'
import CtaBand from '@/components/CtaBand.vue'

usePageMeta({
  title: 'Work | Donati Designs',
  description:
    'Case studies from Donati Designs: website redesigns, SEO and technology projects for small businesses, with what was built and the results.',
  path: '/work',
})
</script>

<template>
  <section class="section page-head">
    <div class="wrap">
      <span class="kicker">work</span>
      <h1>Recent projects</h1>
      <p class="lede">
        Small businesses with good products and loyal customers, and websites that weren’t keeping
        up. Here’s what I built and what changed.
      </p>
    </div>
  </section>

  <section class="section list-section">
    <div class="wrap list">
      <CaseStudyCard v-for="s in visibleCaseStudies" :key="s.slug" :study="s" heading-level="h2" />
      <p v-if="visibleCaseStudies.length < 2" class="more-soon">
        More case studies are on the way as current projects wrap up.
      </p>
    </div>
  </section>

  <CtaBand heading="Could your business be next?" />
</template>

<style scoped>
.page-head {
  padding-bottom: 1rem;
}

.page-head h1 {
  margin-bottom: 1rem;
}

.list-section {
  padding-top: 2rem;
}

.list {
  display: grid;
  gap: 1.5rem;
}

.more-soon {
  font-family: var(--font-mono);
  font-size: 0.88rem;
  color: var(--ink-soft);
}
</style>
