<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useHead } from '@unhead/vue'
import { site } from '@/data/site'
import { publishedCaseStudies } from '@/data/caseStudies'
import { usePageMeta } from '@/composables/usePageMeta'
import CaseStudyCard from '@/components/CaseStudyCard.vue'
import CtaBand from '@/components/CtaBand.vue'

const path = '/dallas-fort-worth'
const title = 'Website redesign & tech help for Dallas–Fort Worth small businesses | Donati Designs'
const description =
  'Website redesigns, admin automation and ongoing tech support for established small businesses in Dallas, Fort Worth and across the Metroplex. Book a free 20-minute call.'

usePageMeta({ title, description, path })

const cities = [
  'Dallas',
  'Fort Worth',
  'Arlington',
  'Plano',
  'Irving',
  'Frisco',
  'McKinney',
  'Denton',
  'Grapevine',
  'Richardson',
]

const helps = [
  {
    title: 'A website that matches your reputation',
    body: 'Your customers recommend you. When they look you up, they should find a fast, modern site that works on their phone and makes it easy to call, visit, book or buy.',
  },
  {
    title: 'Less admin every week',
    body: 'Quote requests, booking reminders, follow-ups and stock updates that run on their own, so you are not catching up on emails every night.',
  },
  {
    title: 'Your tools working together',
    body: 'Booking, point of sale, email and accounting connected, so nobody retypes the same customer details three times.',
  },
  {
    title: 'Someone to call when tech breaks',
    body: 'Ongoing support from one person who already knows your setup, without hiring an in-house IT person.',
  },
]

const faqs = [
  {
    q: 'Do I need to be near you to work together?',
    a: 'No. Everything happens over video calls, email and shared links, and the booking calendar shows times in your own time zone, including Texas mornings and afternoons. Most owners never need to meet in person to get a new website or fix their systems.',
  },
  {
    q: 'Where are you based?',
    a: 'I’m based in Sydney, Australia, and work with small businesses in Dallas–Fort Worth, Tampa Bay and Sydney. Sydney is about 17 hours ahead of Texas, so work can often move forward while your business is closed.',
  },
  {
    q: 'What kinds of businesses do you help?',
    a: 'Established, independent businesses with loyal customers and a website that hasn’t kept up: family-owned shops, makers, specialist retailers and service businesses that grow by word of mouth.',
  },
  {
    q: 'What platforms do you build on?',
    a: 'Shopify for online stores, HubSpot CMS, or a fast custom-built site. I’ll recommend whatever is easiest for you to keep up to date yourself.',
  },
  {
    q: 'How much does a website cost?',
    a: 'It depends on what your business needs. After a free 20-minute call, you get a written plan and quote, with no obligation.',
  },
  {
    q: 'Can you help with more than the website?',
    a: 'Yes. Once the website is sorted, I help with admin automation, connecting your systems and ongoing tech support, explained in plain English.',
  },
]

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            name: 'Website redesign and technology help for small businesses in Dallas–Fort Worth',
            serviceType: [
              'Website redesign',
              'Admin automation',
              'Systems integration',
              'Ongoing technology support',
            ],
            url: `${site.url}${path}`,
            provider: { '@id': `${site.url}/#business` },
            areaServed: [
              {
                '@type': 'AdministrativeArea',
                name: 'Dallas–Fort Worth metropolitan area, Texas',
              },
              ...cities.map((c) => ({ '@type': 'City', name: `${c}, Texas` })),
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        ],
      }),
    },
  ],
})
</script>

<template>
  <section class="hero" aria-labelledby="dfw-heading">
    <div class="wrap">
      <span class="kicker">Dallas–Fort Worth</span>
      <h1 id="dfw-heading">
        Website redesign and tech help for <span class="mark">Dallas–Fort Worth</span> small
        businesses.
      </h1>
      <p class="lede">
        I help established DFW businesses get a website that matches their reputation, then take the
        busywork off their plate: enquiries, bookings, invoices and the tools in between. You deal
        with me directly, and everything is explained in plain English (or Spanish).
      </p>
      <div class="btn-row">
        <RouterLink to="/book" class="btn btn-primary">{{ site.ctaLabel }}</RouterLink>
        <RouterLink to="/work" class="btn btn-outline">See my work</RouterLink>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="help-heading">
    <div class="wrap">
      <div class="section-head">
        <span class="kicker">how I help</span>
        <h2 id="help-heading">For owners who are great at what they do, not at tech.</h2>
      </div>
      <div class="help-grid">
        <div v-for="h in helps" :key="h.title" class="help">
          <h3>{{ h.title }}</h3>
          <p>{{ h.body }}</p>
        </div>
      </div>
      <p class="after">
        <RouterLink to="/services" class="text-link">See all services →</RouterLink>
      </p>
    </div>
  </section>

  <section class="section section-tint" aria-labelledby="area-heading">
    <div class="wrap area">
      <div>
        <span class="kicker">service area</span>
        <h2 id="area-heading">Across the Metroplex, by video call.</h2>
        <p class="lede">
          Wherever your business is in Dallas–Fort Worth, we can work together remotely. Pick a time
          that suits you, and the calendar shows it in Central Time.
        </p>
      </div>
      <ul class="cities" aria-label="Cities served">
        <li v-for="c in cities" :key="c">{{ c }}</li>
        <li class="more">and the rest of DFW</li>
      </ul>
    </div>
  </section>

  <section class="section" aria-labelledby="proof-heading">
    <div class="wrap">
      <div class="section-head">
        <span class="kicker">recent work</span>
        <h2 id="proof-heading">Established local businesses, real results.</h2>
      </div>
      <div class="cards">
        <CaseStudyCard
          v-for="s in publishedCaseStudies"
          :key="s.slug"
          :study="s"
          heading-level="h3"
        />
      </div>
    </div>
  </section>

  <section class="section section-warm" aria-labelledby="faq-heading">
    <div class="wrap narrow">
      <div class="section-head">
        <span class="kicker">questions</span>
        <h2 id="faq-heading">Common questions from DFW owners</h2>
      </div>
      <div class="faqs">
        <details v-for="f in faqs" :key="f.q" class="faq">
          <summary>{{ f.q }}</summary>
          <p>{{ f.a }}</p>
        </details>
      </div>
    </div>
  </section>

  <CtaBand heading="Let’s talk about your DFW business." />
</template>

<style scoped>
.hero {
  background: var(--primary-deep);
  color: var(--paper);
  padding: clamp(3.5rem, 8vw, 6rem) 0;
}

.hero .kicker {
  color: rgba(251, 250, 246, 0.8);
}

.hero .kicker::before {
  color: var(--accent);
}

.hero h1 {
  max-width: 20ch;
  margin-bottom: 1.5rem;
}

.hero .lede {
  color: rgba(251, 250, 246, 0.85);
  margin-bottom: 2rem;
}

.help-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.help {
  background: var(--white);
  border: 1px solid var(--line);
  border-left: 4px solid var(--highlight);
  border-radius: var(--radius);
  padding: 1.75rem;
}

.help h3 {
  margin-bottom: 0.5rem;
}

.help p {
  color: var(--ink-soft);
}

.after {
  margin-top: 1.75rem;
}

.area {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 3rem;
  align-items: center;
}

.area h2 {
  margin-bottom: 1rem;
}

.cities {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.cities li {
  font-family: var(--font-mono);
  font-size: 0.88rem;
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 0.4rem 0.9rem;
}

.cities .more {
  background: transparent;
  border-style: dashed;
  color: var(--ink-soft);
}

.cards {
  display: grid;
  gap: 1.5rem;
}

.faqs {
  display: grid;
  gap: 0.75rem;
}

.faq {
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: 1.1rem 1.4rem;
}

.faq summary {
  font-weight: 600;
  cursor: pointer;
  list-style-position: outside;
}

.faq[open] summary {
  margin-bottom: 0.6rem;
}

.faq p {
  color: var(--ink-soft);
}

@media (max-width: 820px) {
  .help-grid,
  .area {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 520px) {
  .hero .btn {
    width: 100%;
  }
}
</style>
