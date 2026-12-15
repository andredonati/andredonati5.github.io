<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { site } from '@/data/site'
import { demos, prototypeOffer } from '@/data/prototypes'
import { usePageMeta } from '@/composables/usePageMeta'
import CtaBand from '@/components/CtaBand.vue'

usePageMeta({
  title: 'Custom Apps & Prototypes | Donati Designs',
  description:
    'Custom booking systems, client portals and internal tools for small businesses. Try live demos, then start with a fixed-price clickable prototype before committing to a full build.',
  path: '/prototypes',
})

const faqs = [
  {
    q: 'Why start with a prototype?',
    a: 'It’s the cheapest way to find out whether an app is worth building. You and your team click through it with realistic data, and we fix the workflow before any real code is written.',
  },
  {
    q: 'Is the prototype a working app?',
    a: 'It looks and clicks like one, but it isn’t connected to your real data or systems yet. That comes in the full build, which gets its own fixed quote.',
  },
  {
    q: 'Are these demos real client systems?',
    a: 'They’re based on the kinds of apps I build, but every name, booking and number in them is made up.',
  },
]
</script>

<template>
  <section class="section page-head">
    <div class="wrap">
      <span class="kicker">custom apps &amp; prototypes</span>
      <h1>When off-the-shelf software doesn’t fit the way you work.</h1>
      <p class="lede">
        I build simple custom tools for small businesses: booking systems, client portals and the
        dashboards behind them. Try the demos below. Then, if you have an idea of your own, we can
        start with a fixed-price prototype you can click through before you commit to anything
        bigger.
      </p>
      <div class="btn-row">
        <a href="#offer" class="btn btn-primary">See the prototype offer</a>
        <RouterLink to="/book" class="btn btn-outline">{{ site.ctaLabel }}</RouterLink>
      </div>
    </div>
  </section>

  <section class="section section-warm" aria-labelledby="demos-heading">
    <div class="wrap">
      <div class="section-head">
        <span class="kicker">live demos</span>
        <h2 id="demos-heading">Click around. Nothing here is real data.</h2>
      </div>
      <div class="demos">
        <article v-for="d in demos" :id="d.id" :key="d.id" class="demo">
          <div class="demo-text">
            <p class="demo-kind">{{ d.kind }}</p>
            <h3>{{ d.title }}</h3>
            <p>{{ d.summary }}</p>
            <ul class="tick-list">
              <li v-for="f in d.features" :key="f">{{ f }}</li>
            </ul>
            <a :href="d.src" class="btn btn-outline" target="_blank" rel="noopener"
              >Open the full demo<span class="visually-hidden"> (opens in a new tab)</span></a
            >
          </div>
          <div class="frame">
            <iframe
              :src="d.src"
              :title="`${d.title} demo`"
              loading="lazy"
              referrerpolicy="no-referrer"
            ></iframe>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section id="offer" class="section" aria-labelledby="offer-heading">
    <div class="wrap offer">
      <div>
        <span class="kicker">start small</span>
        <h2 id="offer-heading">{{ prototypeOffer.name }}</h2>
        <p class="price">{{ prototypeOffer.price }}</p>
        <p class="turnaround">Fixed price · {{ prototypeOffer.turnaround }}</p>
        <p class="credit">{{ prototypeOffer.credit }}</p>
        <div class="btn-row">
          <RouterLink to="/book" class="btn btn-primary">{{ site.ctaLabel }}</RouterLink>
        </div>
      </div>
      <div class="offer-card">
        <p class="includes-label">What you get</p>
        <ul class="tick-list">
          <li v-for="item in prototypeOffer.includes" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="section section-warm" aria-labelledby="faq-heading">
    <div class="wrap">
      <div class="section-head">
        <span class="kicker">questions</span>
        <h2 id="faq-heading">Good to know</h2>
      </div>
      <dl class="faqs">
        <div v-for="f in faqs" :key="f.q" class="faq">
          <dt>{{ f.q }}</dt>
          <dd>{{ f.a }}</dd>
        </div>
      </dl>
    </div>
  </section>

  <CtaBand
    heading="Got an app idea, or a spreadsheet that’s outgrown itself?"
    text="Tell me how the work runs today on a free 20-minute call, and I’ll tell you honestly whether a prototype makes sense."
  />
</template>

<style scoped>
.page-head h1 {
  margin-bottom: 1rem;
  max-width: 22ch;
}

.page-head .btn-row {
  margin-top: 1.75rem;
}

.demos {
  display: grid;
  gap: 1.5rem;
}

.demo {
  display: grid;
  grid-template-columns: 1fr 1.4fr;
  gap: 2rem;
  align-items: start;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: clamp(1.25rem, 3vw, 2rem);
  scroll-margin-top: 90px;
}

.demo-kind {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--primary);
}

.demo h3 {
  font-size: clamp(1.3rem, 2.2vw, 1.6rem);
  margin: 0.4rem 0 0.75rem;
}

.demo-text > p {
  color: var(--ink-soft);
  margin-bottom: 1rem;
}

.demo-text .tick-list {
  margin-bottom: 1.5rem;
}

.frame {
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  background: var(--paper);
  height: 560px;
}

.frame iframe {
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
}

.offer {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2.5rem;
  align-items: start;
}

.price {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2rem, 4vw, 2.6rem);
  color: var(--primary-deep);
  margin-top: 0.75rem;
}

.turnaround {
  font-family: var(--font-mono);
  font-size: 0.9rem;
  color: var(--ink-soft);
  margin-top: 0.25rem;
}

.credit {
  margin-top: 1rem;
}

.offer .btn-row {
  margin-top: 1.5rem;
}

.offer-card {
  background: var(--white);
  border: 2px solid var(--primary);
  box-shadow: 8px 8px 0 var(--accent);
  border-radius: var(--radius);
  padding: clamp(1.25rem, 3vw, 2rem);
}

.includes-label {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--ink-soft);
  margin-bottom: 1rem;
}

.faqs {
  display: grid;
  gap: 1rem;
  margin: 0;
}

.faq {
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 1.25rem 1.5rem;
}

.faq dt {
  font-weight: 600;
  margin-bottom: 0.4rem;
}

.faq dd {
  margin: 0;
  color: var(--ink-soft);
}

@media (max-width: 900px) {
  .demo,
  .offer {
    grid-template-columns: 1fr;
  }

  .frame {
    height: 480px;
  }
}
</style>
