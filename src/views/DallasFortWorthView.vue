<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { site } from '@/data/site'
import { usePageMeta } from '@/composables/usePageMeta'
import CtaBand from '@/components/CtaBand.vue'

usePageMeta({
  title: 'Websites for Dallas–Fort Worth Small Businesses | Donati Designs',
  description:
    'Website redesigns and admin automation for established family businesses across Dallas–Fort Worth. Fixed quotes, plain English, and a free 20-minute call to start.',
  path: '/dallas-fort-worth',
})

const fixes = [
  {
    title: 'A site that works on a phone',
    body: 'Plenty of long-running DFW businesses still have a site built before smartphones. On a phone it shows up tiny, and the phone number can’t be tapped. I rebuild it so customers can read it, call you and find you in a couple of taps.',
  },
  {
    title: 'Contact details that actually reach you',
    body: 'Template leftovers are more common than you’d think, like an email link that goes to a placeholder address or a contact form nobody checks. I make sure every enquiry lands in the right inbox.',
  },
  {
    title: 'Your history, told properly',
    body: 'If you’ve been serving the Metroplex for forty or sixty years, that should be the first thing people see. Not an out-of-date “over 50 years” line or a copyright from 2015.',
  },
  {
    title: 'Quotes and orders without the phone tag',
    body: 'Quote requests with drawings or photos, catering and pickup orders, appointment requests. I set up simple forms and tools that send each one to the right person and follow up for you.',
  },
]

const fits = [
  'Family-owned trades, builders and contractors',
  'Machine shops, fabricators and manufacturers',
  'Showrooms, garden centers and specialty retailers',
  'Restaurants, bakeries and caterers',
  'Service businesses that book by phone',
]

const faqs = [
  {
    q: 'You’re based in Sydney. How does that work for a Texas business?',
    a: 'All of my work happens online, so where I sit doesn’t change the result. We talk by video call or phone, I share progress as I go, and you sign off before anything goes live. I already build for US clients, including St. Pete Bagel Co. in Florida.',
  },
  {
    q: 'Do you work with businesses outside Dallas and Fort Worth?',
    a: 'Yes. Arlington, Irving, Plano, Frisco, McKinney, Denton, Grand Prairie, Mesquite, Carrollton and the rest of North Texas are all fine.',
  },
  {
    q: 'What does a project cost?',
    a: 'It depends on what your business needs, so every project starts with a free call and a written, fixed quote. No surprises and no obligation.',
  },
]
</script>

<template>
  <section class="section page-head">
    <div class="wrap">
      <span class="kicker">serving dallas–fort worth</span>
      <h1>Websites and tech help for established DFW businesses.</h1>
      <p class="lede">
        You’ve built a business that people across the Metroplex trust. I help make sure your
        website and the admin behind it keep up, so you can spend less time on the computer and more
        time doing what you do best.
      </p>
      <div class="btn-row">
        <RouterLink to="/book" class="btn btn-primary">{{ site.ctaLabel }}</RouterLink>
        <RouterLink to="/work" class="btn btn-outline">See my work</RouterLink>
      </div>
    </div>
  </section>

  <section class="section section-warm" aria-labelledby="fixes-heading">
    <div class="wrap">
      <div class="section-head">
        <span class="kicker">what i fix</span>
        <h2 id="fixes-heading">The problems I see most on North Texas business websites.</h2>
      </div>
      <div class="cards">
        <article v-for="f in fixes" :key="f.title" class="card">
          <h3>{{ f.title }}</h3>
          <p>{{ f.body }}</p>
        </article>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="fit-heading">
    <div class="wrap fit">
      <div>
        <span class="kicker">who i work with</span>
        <h2 id="fit-heading">A good fit if you’re busy, established and not a “tech person”.</h2>
        <p>
          Most of my clients have been around for decades and get much of their work from referrals.
          They don’t want a big agency. They want one person who replies quickly, explains things
          plainly and gets it done.
        </p>
      </div>
      <ul class="tick-list">
        <li v-for="item in fits" :key="item">{{ item }}</li>
      </ul>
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
      <p class="more">
        See the
        <RouterLink to="/case-studies/st-pete-bagel-co" class="text-link"
          >St. Pete Bagel Co. case study</RouterLink
        >
        or the full list of <RouterLink to="/services" class="text-link">services</RouterLink>.
      </p>
    </div>
  </section>

  <CtaBand
    heading="Let’s talk about your business."
    text="A free, no-pressure 20-minute call. Tell me what’s not working online or what’s eating your time, and I’ll tell you honestly whether I can help."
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

.cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.card {
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius);
  padding: clamp(1.25rem, 3vw, 1.75rem);
}

.card h3 {
  font-size: 1.15rem;
  margin-bottom: 0.6rem;
}

.card p {
  color: var(--ink-soft);
}

.fit {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: 2.5rem;
  align-items: start;
}

.fit h2 {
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

.more {
  margin-top: 1.5rem;
}

@media (max-width: 820px) {
  .cards,
  .fit {
    grid-template-columns: 1fr;
  }
}
</style>
