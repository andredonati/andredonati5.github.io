<script setup lang="ts">
import { site } from '@/data/site'
import { usePageMeta } from '@/composables/usePageMeta'

usePageMeta({
  title: 'Privacy policy | Donati Designs',
  description:
    'How Donati Designs collects, uses and protects the personal information you share through this website.',
  path: '/privacy',
})

const updated = '14 December 2026'
</script>

<template>
  <section class="section">
    <div class="wrap narrow prose">
      <span class="kicker">privacy</span>
      <h1>Privacy policy</h1>
      <p class="updated">Last updated {{ updated }}</p>

      <p>
        This website is run by Andrea Donati, trading as Donati Designs (“I”, “me”). I respect your
        privacy and only collect what I need to reply to you and run a call with you.
      </p>

      <h2>What I collect</h2>
      <ul>
        <li>
          <strong>Booking a call:</strong> your name, email address and anything you add to the
          booking, collected through Google Calendar’s appointment scheduling.
        </li>
        <li>
          <strong>Contact form:</strong> your name, business name, email address and message, sent
          to me through Formspree.
        </li>
        <li><strong>Email:</strong> whatever you choose to include when you email me directly.</li>
      </ul>
      <p>
        <strong>Website analytics:</strong> this site uses Google Tag Manager and Google Analytics
        to count visits and see which pages and links people use. They set cookies and collect
        information such as your approximate location, device, browser and the page that referred
        you. I use this only to improve the site. You can block these cookies in your browser
        settings.
      </p>
      <p>This site doesn’t use advertising trackers or sell any information.</p>

      <h2>How I use it</h2>
      <p>
        Only to respond to your enquiry, arrange and hold our call, and, if we work together, to
        deliver that work. I won’t add you to a mailing list without your permission.
      </p>

      <h2>Who else handles it</h2>
      <p>
        Your details are processed by the services above (Google and Formspree), which may store
        data outside Australia, including in the United States. I don’t share your information with
        anyone else unless the law requires it.
      </p>

      <h2>Keeping and deleting it</h2>
      <p>
        I keep your details only as long as I need them for the purposes above. You can ask to see,
        correct or delete the information I hold about you at any time.
      </p>

      <h2>Contact</h2>
      <p>
        For any privacy question or request, email
        <a :href="`mailto:${site.email}`" class="text-link">{{ site.email }}</a
        >.
      </p>
    </div>
  </section>
</template>

<style scoped>
.prose h1 {
  margin-bottom: 0.5rem;
}

.updated {
  font-family: var(--font-mono);
  font-size: 0.82rem;
  color: var(--ink-soft);
  margin-bottom: 2rem;
}

.prose h2 {
  font-size: 1.35rem;
  margin: 2.25rem 0 0.75rem;
}

.prose p + p {
  margin-top: 1rem;
}

.prose ul {
  padding-left: 1.2rem;
  display: grid;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
</style>
