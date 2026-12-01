<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { site } from '@/data/site'
import { services } from '@/data/services'
import { publishedCaseStudies } from '@/data/caseStudies'
import { usePageMeta } from '@/composables/usePageMeta'
import CaseStudyCard from '@/components/CaseStudyCard.vue'
import CtaBand from '@/components/CtaBand.vue'

usePageMeta({
  title: 'Donati Designs | Websites & technology for small business',
  description:
    'Website redesigns, admin automation and tech support for established small businesses, from Sydney-based engineer Andrea Donati. Book a free 20-minute call.',
  path: '/',
})

const featuredServices = services.filter((s) =>
  ['website', 'automation', 'integration'].includes(s.id)
)
const featured = publishedCaseStudies[0]

const offPlate = [
  'A website that works on every phone',
  'Enquiries answered while you’re busy',
  'Bookings that land in your calendar',
  'No more typing the same thing twice',
  'One person to call when tech breaks',
]
</script>

<template>
  <section class="hero" aria-labelledby="hero-heading">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <span class="kicker">Donati Designs · Serving Dallas–Fort Worth, Tampa Bay & Sydney</span>
        <h1 id="hero-heading">
          You focus on running your business.
          <span class="mark">I’ll take care of the technology.</span>
        </h1>
        <p class="lede">
          I’m Andrea Donati, a software engineer who redesigns websites for established small
          businesses, then helps owners get hours back from the admin around them: enquiries,
          bookings, invoices and the tools in between.
        </p>
        <div class="btn-row">
          <RouterLink to="/book" class="btn btn-primary">{{ site.ctaLabel }}</RouterLink>
          <RouterLink to="/work" class="btn btn-outline">See my work</RouterLink>
        </div>
        <p class="reassure">
          No sales pitch. Just a chat about your business and whether I can help.
        </p>
      </div>

      <aside class="plate" aria-label="What I can take off your plate">
        <p class="plate-title">what I take off your plate</p>
        <ul>
          <li v-for="item in offPlate" :key="item">
            <span class="check" aria-hidden="true">✓</span>{{ item }}
          </li>
        </ul>
      </aside>
    </div>
  </section>

  <section class="section section-warm" aria-labelledby="referral-heading">
    <div class="wrap referral">
      <h2 id="referral-heading">
        Your customers recommend you.
        <span class="mark-under">Make sure what they find online does too.</span>
      </h2>
      <p class="lede">
        Most businesses I work with have been around for years and grow by word of mouth. But a
        referred customer still looks you up before they visit, call or spend. If your site is
        dated, slow or hard to use on a phone, that warm lead goes cold. I fix that first, then help
        with the busywork behind it.
      </p>
    </div>
  </section>

  <section class="section" aria-labelledby="services-heading">
    <div class="wrap">
      <div class="section-head">
        <span class="kicker">what I do</span>
        <h2 id="services-heading">Practical technology, explained in plain English.</h2>
      </div>
      <ol class="service-grid">
        <li v-for="(s, i) in featuredServices" :key="s.id" class="service">
          <span class="num">0{{ i + 1 }}</span>
          <h3>{{ s.outcome }}</h3>
          <p>{{ s.body }}</p>
        </li>
      </ol>
      <p class="after-grid">
        <RouterLink to="/services" class="text-link"
          >All services, including tech reviews and ongoing support →</RouterLink
        >
      </p>
    </div>
  </section>

  <section v-if="featured" class="section section-tint" aria-labelledby="work-heading">
    <div class="wrap">
      <div class="section-head">
        <span class="kicker">recent work</span>
        <h2 id="work-heading">Real businesses, real results.</h2>
      </div>
      <CaseStudyCard :study="featured" featured />
      <p class="after-grid">
        <RouterLink to="/work" class="text-link">See all work →</RouterLink>
      </p>
    </div>
  </section>

  <section class="section" aria-labelledby="about-heading">
    <div class="wrap about">
      <picture class="photo">
        <source
          srcset="/images/andrea-480.webp 480w, /images/andrea-800.webp 800w"
          sizes="(max-width: 760px) 70vw, 360px"
          type="image/webp"
        />
        <img
          src="/images/andrea-480.webp"
          alt="Andrea Donati, smiling"
          width="480"
          height="600"
          loading="lazy"
        />
      </picture>
      <div>
        <span class="kicker">who you’ll work with</span>
        <h2 id="about-heading">Enterprise-grade thinking, at small-business pace.</h2>
        <p class="lede">
          I’ve spent years as a consultant and software engineer on large projects, including
          leading a team of four developers at Credera on work for Fortune 500 companies. Now I
          bring that same care to independent businesses. You deal with me directly, and I explain
          everything in plain English (or Spanish).
        </p>
        <p class="after-grid">
          <RouterLink to="/about" class="text-link">More about me →</RouterLink>
        </p>
      </div>
    </div>
  </section>

  <CtaBand />
</template>

<style scoped>
.hero {
  background: var(--primary-deep);
  color: var(--paper);
  padding: clamp(3.5rem, 9vw, 7rem) 0 clamp(3.5rem, 8vw, 6rem);
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(251, 250, 246, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(251, 250, 246, 0.05) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse at 80% 20%, #000 0%, transparent 70%);
  pointer-events: none;
}

.hero-grid {
  position: relative;
  display: grid;
  grid-template-columns: 1.55fr 1fr;
  gap: 3rem;
  align-items: center;
}

.hero .kicker {
  color: rgba(251, 250, 246, 0.8);
}

.hero .kicker::before {
  color: var(--accent);
}

.hero h1 {
  margin-bottom: 1.5rem;
}

.hero .lede {
  color: rgba(251, 250, 246, 0.85);
  margin-bottom: 2rem;
}

.reassure {
  margin-top: 1rem;
  font-size: 0.92rem;
  color: rgba(251, 250, 246, 0.72);
}

.plate {
  background: rgba(251, 250, 246, 0.06);
  border: 1px solid var(--line-on-dark);
  border-radius: var(--radius);
  padding: 1.75rem;
  font-family: var(--font-mono);
}

.plate-title {
  font-size: 0.8rem;
  color: var(--accent);
  margin-bottom: 1rem;
}

.plate-title::before {
  content: '// ';
}

.plate ul {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 0.85rem;
  font-size: 0.92rem;
}

.plate li {
  display: flex;
  gap: 0.7rem;
  align-items: baseline;
}

.check {
  color: var(--ink);
  background: var(--highlight);
  border-radius: 4px;
  width: 1.3rem;
  height: 1.3rem;
  display: inline-grid;
  place-items: center;
  font-size: 0.75rem;
  flex-shrink: 0;
  transform: translateY(0.15rem);
}

.referral {
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  gap: 3rem;
  align-items: start;
}

.service-grid {
  list-style: none;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
}

.service {
  background: var(--white);
  border: 1px solid var(--line);
  border-top: 4px solid var(--primary);
  border-radius: var(--radius);
  padding: 1.75rem;
}

.service:nth-child(2) {
  border-top-color: var(--highlight);
}

.num {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--primary);
}

.service h3 {
  margin: 0.6rem 0 0.75rem;
}

.service p {
  color: var(--ink-soft);
}

.after-grid {
  margin-top: 1.75rem;
}

.about {
  display: grid;
  grid-template-columns: 360px 1fr;
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
}

.photo img {
  border-radius: var(--radius);
  box-shadow: 14px 14px 0 var(--highlight);
  width: 100%;
}

.about h2 {
  margin-bottom: 1rem;
}

@media (max-width: 900px) {
  .hero-grid,
  .referral {
    grid-template-columns: 1fr;
  }

  .service-grid {
    grid-template-columns: 1fr;
  }

  .about {
    grid-template-columns: 1fr;
  }

  .photo {
    max-width: 300px;
  }
}

@media (max-width: 520px) {
  .hero .btn {
    width: 100%;
  }
}
</style>
