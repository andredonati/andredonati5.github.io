<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { site } from '@/data/site'
import { usePageMeta } from '@/composables/usePageMeta'
import CtaBand from '@/components/CtaBand.vue'

usePageMeta({
  title: 'About Andrea Donati | Donati Designs',
  description:
    'Andrea Donati is a Sydney-based software engineer and former Credera technology consultant who helps small businesses with websites, automation and tech.',
  path: '/about',
})

const background = [
  {
    title: 'Enterprise consulting',
    body: 'Senior technology consultant at Credera. I led a team of four developers on work for Fortune 500 clients, including Android apps for Mercedes-Benz and analytics across five apps for NRG Energy.',
  },
  {
    title: 'Engineering',
    body: 'Computer science degree with a minor in mathematics. I build in React, TypeScript, Vue, Kotlin and Java, and set up the pipelines that keep releases smooth.',
  },
  {
    title: 'Websites & marketing tech',
    body: 'HubSpot CMS and custom modules, Shopify, SEO, Google Analytics 4 and Adobe Analytics. The tools small businesses already use, set up properly.',
  },
  {
    title: 'Two languages',
    body: 'Native English and Spanish speaker, so I can work with you in whichever you prefer.',
  },
]

const principles = [
  {
    title: 'You deal with me',
    body: 'No account managers or hand-offs. The person you talk to is the person doing the work.',
  },
  {
    title: 'Plain English',
    body: 'I explain what I’m doing and why, without jargon. You should never feel lost in your own business.',
  },
  {
    title: 'Honest advice',
    body: 'If you don’t need something, I’ll tell you, even if it means less work for me.',
  },
]
</script>

<template>
  <section class="section intro">
    <div class="wrap intro-grid">
      <div>
        <span class="kicker">about</span>
        <h1>Hi, I’m Andrea.</h1>
        <p class="lede">
          I’m a software engineer and technology consultant based in Sydney, working with small
          businesses in Australia and the US.
        </p>
        <p>
          I’ve spent my career on big, complicated projects for large companies. Along the way I
          noticed that the businesses I care most about, the family shops, makers and local
          institutions people love, rarely get that level of help. Their websites lag behind their
          reputation, and their owners lose evenings to admin a computer could do.
        </p>
        <p>
          Donati Designs is how I fix that:
          <strong>enterprise-grade thinking, at small-business pace</strong>. I start with your
          website, because it’s usually what’s costing you customers, and stick around to make the
          rest of your tech work for you.
        </p>
        <div class="btn-row">
          <RouterLink to="/book" class="btn btn-primary">{{ site.ctaLabel }}</RouterLink>
        </div>
      </div>
      <picture class="photo">
        <source
          srcset="/images/andrea-480.webp 480w, /images/andrea-800.webp 800w"
          sizes="(max-width: 820px) 80vw, 400px"
          type="image/webp"
        />
        <img
          src="/images/andrea-800.webp"
          alt="Andrea Donati, smiling"
          width="800"
          height="1000"
          fetchpriority="high"
        />
      </picture>
    </div>
  </section>

  <section class="section section-tint" aria-labelledby="bg-heading">
    <div class="wrap">
      <div class="section-head">
        <span class="kicker">background</span>
        <h2 id="bg-heading">What I bring to your business</h2>
      </div>
      <div class="bg-grid">
        <div v-for="b in background" :key="b.title" class="bg-item">
          <h3>{{ b.title }}</h3>
          <p>{{ b.body }}</p>
        </div>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="how-heading">
    <div class="wrap">
      <div class="section-head">
        <span class="kicker">how I work</span>
        <h2 id="how-heading">What working with me is like</h2>
      </div>
      <div class="principles">
        <div v-for="p in principles" :key="p.title">
          <h3>{{ p.title }}</h3>
          <p>{{ p.body }}</p>
        </div>
      </div>
    </div>
  </section>

  <CtaBand />
</template>

<style scoped>
.intro-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: clamp(2rem, 6vw, 5rem);
  align-items: center;
}

h1 {
  margin-bottom: 1rem;
}

.intro p + p,
.intro .lede + p {
  margin-top: 1.1rem;
}

.intro .btn-row {
  margin-top: 2rem;
}

.photo img {
  border-radius: var(--radius);
  box-shadow: -14px 14px 0 var(--primary);
  width: 100%;
}

.bg-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.bg-item {
  background: var(--white);
  border-radius: var(--radius);
  padding: 1.75rem;
  border-left: 4px solid var(--accent);
}

.bg-item h3 {
  margin-bottom: 0.5rem;
}

.bg-item p,
.principles p {
  color: var(--ink-soft);
}

.principles {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

.principles h3 {
  margin-bottom: 0.5rem;
  padding-top: 1rem;
  border-top: 3px solid var(--primary);
}

@media (max-width: 820px) {
  .intro-grid,
  .bg-grid,
  .principles {
    grid-template-columns: 1fr;
  }

  .photo {
    max-width: 320px;
    order: -1;
  }
}
</style>
