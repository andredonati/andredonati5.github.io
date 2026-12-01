<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { services } from '@/data/services'
import { site } from '@/data/site'
import { usePageMeta } from '@/composables/usePageMeta'
import CtaBand from '@/components/CtaBand.vue'

usePageMeta({
  title: 'Services | Donati Designs',
  description:
    'Website redesigns, technology reviews, admin automation, system integrations and ongoing tech support for small businesses. Start with a free 20-minute call.',
  path: '/services',
})

const steps = [
  {
    title: 'A free 20-minute call',
    body: 'You tell me how things run today and what’s frustrating. I ask a lot of questions.',
  },
  {
    title: 'A plan and quote in writing',
    body: 'What I’d do, in what order, and what it costs. No jargon and no obligation.',
  },
  {
    title: 'The work, with you in the loop',
    body: 'You see progress as it happens and sign off before anything goes live.',
  },
  {
    title: 'Support if you want it',
    body: 'Stick around for updates and improvements, or take it from there yourself.',
  },
]
</script>

<template>
  <section class="section page-head">
    <div class="wrap">
      <span class="kicker">services</span>
      <h1>Start with the website. Then let’s fix the busywork.</h1>
      <p class="lede">
        Most owners come to me because their website needs work. Once it’s sorted, we often find
        hours a week hiding in the admin around it. Every project starts with a conversation, and
        pricing depends on what your business actually needs.
      </p>
    </div>
  </section>

  <section class="section list-section">
    <div class="wrap services">
      <article
        v-for="(s, i) in services"
        :id="s.id"
        :key="s.id"
        class="service"
        :class="{ entry: i === 0 }"
      >
        <div class="head">
          <span class="num">0{{ i + 1 }}</span>
          <p class="service-name">
            {{ s.title }}<span v-if="i === 0" class="tag start">where most clients start</span>
          </p>
          <h2>{{ s.outcome }}</h2>
          <p class="sounds">Sounds like you? {{ s.soundsLike }}</p>
        </div>
        <div class="detail">
          <p>{{ s.body }}</p>
          <ul class="tick-list">
            <li v-for="item in s.includes" :key="item">{{ item }}</li>
          </ul>
        </div>
      </article>
    </div>
  </section>

  <section class="section section-warm" aria-labelledby="how-heading">
    <div class="wrap">
      <div class="section-head">
        <span class="kicker">how it works</span>
        <h2 id="how-heading">Simple, and you’re never left guessing.</h2>
      </div>
      <ol class="steps">
        <li v-for="(st, i) in steps" :key="st.title">
          <span class="step-num">{{ i + 1 }}</span>
          <h3>{{ st.title }}</h3>
          <p>{{ st.body }}</p>
        </li>
      </ol>
      <div class="btn-row after">
        <RouterLink to="/book" class="btn btn-primary">{{ site.ctaLabel }}</RouterLink>
      </div>
    </div>
  </section>

  <CtaBand />
</template>

<style scoped>
.page-head {
  padding-bottom: 1rem;
}

.page-head h1 {
  margin-bottom: 1rem;
  max-width: 20ch;
}

.list-section {
  padding-top: 2rem;
}

.services {
  display: grid;
  gap: 1.25rem;
}

.service {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 2rem;
  padding: clamp(1.5rem, 3vw, 2.25rem);
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  scroll-margin-top: 90px;
}

.service.entry {
  border: 2px solid var(--primary);
  box-shadow: 8px 8px 0 var(--accent);
}

.num {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--primary);
}

.service-name {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--ink-soft);
  margin-top: 0.25rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}

.start {
  background: var(--accent);
  color: var(--on-accent);
}

.service h2 {
  font-size: clamp(1.4rem, 2.4vw, 1.8rem);
  margin-top: 0.75rem;
}

.sounds {
  margin-top: 1rem;
  font-style: italic;
  color: var(--ink-soft);
}

.detail p {
  margin-bottom: 1.25rem;
}

.steps {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.25rem;
}

.steps li {
  background: var(--white);
  border-radius: var(--radius);
  padding: 1.5rem;
  border: 1px solid var(--line);
}

.step-num {
  display: inline-grid;
  place-items: center;
  width: 2.2rem;
  height: 2.2rem;
  border-radius: 50%;
  background: var(--primary);
  color: var(--paper);
  font-family: var(--font-mono);
  margin-bottom: 0.9rem;
}

.steps h3 {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.steps p {
  color: var(--ink-soft);
  font-size: 0.95rem;
}

.after {
  margin-top: 2rem;
}

@media (max-width: 900px) {
  .service {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .steps {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 560px) {
  .steps {
    grid-template-columns: 1fr;
  }
}
</style>
