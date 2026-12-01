<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { findCaseStudy } from '@/data/caseStudies'
import { usePageMeta } from '@/composables/usePageMeta'
import CtaBand from '@/components/CtaBand.vue'
import NotFoundView from './NotFoundView.vue'

const route = useRoute()
const study = computed(() => findCaseStudy(String(route.params.slug)))

if (study.value) {
  usePageMeta({
    title: `${study.value.client} case study | Donati Designs`,
    description: study.value.teaser,
    path: `/case-studies/${study.value.slug}`,
    noindex: !study.value.published,
  })
}
</script>

<template>
  <NotFoundView v-if="!study" />
  <template v-else>
    <section class="hero">
      <div class="wrap">
        <p class="crumb"><RouterLink to="/work">← All work</RouterLink></p>
        <span v-if="!study.published" class="tag tag-draft">Draft, only visible in dev</span>
        <span class="kicker">case study</span>
        <h1>{{ study.client }}</h1>
        <p class="lede">{{ study.summary }}</p>

        <dl class="facts">
          <div>
            <dt>Location</dt>
            <dd>{{ study.location }}</dd>
          </div>
          <div v-if="study.established">
            <dt>Since</dt>
            <dd>{{ study.established }}</dd>
          </div>
          <div>
            <dt>Platform</dt>
            <dd>{{ study.platform }}</dd>
          </div>
          <div>
            <dt>What I did</dt>
            <dd>{{ study.services.join(', ') }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section
      v-if="study.results.length"
      class="section results-band"
      aria-labelledby="results-heading"
    >
      <div class="wrap">
        <h2 id="results-heading" class="visually-hidden">Results</h2>
        <dl class="results">
          <div v-for="r in study.results" :key="r.label">
            <dt>{{ r.label }}</dt>
            <dd>{{ r.value }}</dd>
          </div>
        </dl>
        <p v-if="study.resultsNote" class="note">{{ study.resultsNote }}</p>
      </div>
    </section>

    <section class="section">
      <div class="wrap body">
        <div>
          <span class="kicker">the problem</span>
          <p class="lede">{{ study.challenge }}</p>
        </div>
        <div>
          <span class="kicker">what I did</span>
          <ul class="tick-list">
            <li v-for="w in study.work" :key="w">{{ w }}</li>
          </ul>
        </div>
      </div>

      <div v-if="study.gallery?.length" class="wrap gallery">
        <figure v-for="g in study.gallery" :key="g.src" :class="['shot', g.device]">
          <img
            :src="g.src"
            :alt="g.alt"
            :width="g.device === 'desktop' ? 1280 : 390"
            :height="g.device === 'desktop' ? 801 : 844"
            loading="lazy"
          />
          <figcaption>{{ g.caption }}</figcaption>
        </figure>
      </div>

      <div v-if="study.quote" class="wrap">
        <blockquote class="quote">
          <p>“{{ study.quote.text }}”</p>
          <footer>{{ study.quote.author }}</footer>
        </blockquote>
      </div>

      <div v-if="study.liveUrl" class="wrap live">
        <a :href="study.liveUrl" class="btn btn-outline" target="_blank" rel="noopener">
          Visit {{ study.client }} <span aria-hidden="true">↗</span>
          <span class="visually-hidden">(opens in a new tab)</span>
        </a>
      </div>
    </section>

    <CtaBand heading="Want results like these?" />
  </template>
</template>

<style scoped>
.hero {
  padding: clamp(2.5rem, 6vw, 4.5rem) 0 2.5rem;
  border-bottom: 1px solid var(--line);
}

.crumb {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  margin-bottom: 1.5rem;
}

.crumb a {
  text-decoration: none;
  color: var(--primary);
}

.tag-draft {
  margin-bottom: 1rem;
}

.hero h1 {
  margin-bottom: 0.75rem;
}

.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 1.25rem;
  margin-top: 2.25rem;
}

.facts dt {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--ink-soft);
}

.facts dd {
  font-weight: 600;
}

.results-band {
  background: var(--primary-deep);
  color: var(--paper);
  padding: 3rem 0;
}

.results {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 2rem;
}

.results div {
  display: flex;
  flex-direction: column-reverse;
}

.results dd {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2.5rem, 6vw, 3.6rem);
  line-height: 1;
  color: var(--highlight);
}

.results dt {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  margin-top: 0.5rem;
  color: rgba(251, 250, 246, 0.82);
}

.note {
  margin-top: 2rem;
  font-size: 0.95rem;
  color: rgba(251, 250, 246, 0.78);
}

.body {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: clamp(2rem, 5vw, 4rem);
}

.gallery {
  margin-top: 3.5rem;
  display: grid;
  grid-template-columns: 2fr 2fr 1fr;
  gap: 1.25rem;
  align-items: start;
}

.shot img {
  width: 100%;
  border-radius: var(--radius);
  border: 1px solid var(--line);
  box-shadow: 0 12px 30px -20px rgba(var(--primary-deep-rgb), 0.5);
}

.shot figcaption {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--ink-soft);
  margin-top: 0.6rem;
}

.quote {
  margin-top: 3rem;
  border-left: 4px solid var(--accent);
  padding-left: 1.5rem;
  font-family: var(--font-display);
  font-size: 1.4rem;
}

.quote footer {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  margin-top: 0.75rem;
  color: var(--ink-soft);
}

.live {
  margin-top: 3rem;
}

@media (max-width: 820px) {
  .body,
  .gallery {
    grid-template-columns: 1fr;
  }

  .shot.mobile {
    max-width: 260px;
  }
}
</style>
