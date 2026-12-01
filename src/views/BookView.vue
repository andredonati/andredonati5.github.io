<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { site } from '@/data/site'
import { usePageMeta } from '@/composables/usePageMeta'

usePageMeta({
  title: 'Book a free 20-minute call | Donati Designs',
  description:
    'Pick a time that suits you for a free, informal 20-minute call with Andrea Donati about your website, admin or technology. Times show in your own time zone.',
  path: '/book',
})

const route = useRoute()
const sent = ref(false)
onMounted(() => {
  sent.value = route.query.sent === 'true'
})

const expect = [
  'We talk about your business, how things run today and what’s frustrating',
  'I share honest first thoughts, including if you don’t need me',
  'If it’s a fit, I follow up with a written plan and quote',
]
</script>

<template>
  <section class="section head">
    <div class="wrap head-grid">
      <div>
        <span class="kicker">book a call</span>
        <h1>Book a free <span class="nowrap">20-minute</span> call</h1>
        <p class="lede">
          Informal, no obligation and no sales pitch. Pick a time below. It shows in your own time
          zone, whether you’re in Australia or the US.
        </p>
      </div>
      <div class="expect">
        <p class="expect-title">what to expect</p>
        <ul class="tick-list">
          <li v-for="e in expect" :key="e">{{ e }}</li>
        </ul>
      </div>
    </div>
  </section>

  <section class="scheduler-section" aria-label="Choose a time">
    <div class="wrap">
      <div class="scheduler">
        <iframe
          :src="site.bookingEmbed"
          title="Choose a time for your free 20-minute call"
          loading="lazy"
        ></iframe>
      </div>
      <p class="fallback">
        Calendar not loading?
        <a :href="site.bookingLink" target="_blank" rel="noopener" class="text-link"
          >Open the booking page in a new tab<span class="visually-hidden">
            (opens in a new tab)</span
          ></a
        >.
      </p>
    </div>
  </section>

  <section class="section section-warm" aria-labelledby="msg-heading">
    <div class="wrap contact-grid">
      <div>
        <span class="kicker">prefer to write?</span>
        <h2 id="msg-heading">Send a message instead</h2>
        <p class="lede">Tell me a little about your business and I’ll reply by email.</p>
        <dl class="details">
          <div>
            <dt>Email</dt>
            <dd>
              <a :href="`mailto:${site.email}`" class="text-link">{{ site.email }}</a>
            </dd>
          </div>
          <div>
            <dt>Based in</dt>
            <dd>{{ site.location }}</dd>
          </div>
          <div>
            <dt>Clients in</dt>
            <dd>Australia and the United States</dd>
          </div>
        </dl>
      </div>

      <div v-if="sent" class="sent" role="status">
        <h3>Thanks, your message is on its way.</h3>
        <p>I’ll be in touch soon.</p>
      </div>
      <form v-else class="form" :action="site.formAction" method="POST">
        <input type="hidden" name="_next" :value="`${site.url}/book?sent=true`" />
        <input type="hidden" name="_subject" value="New enquiry from adonati.com" />
        <div class="row">
          <div class="field">
            <label for="name">Your name</label>
            <input id="name" name="name" type="text" autocomplete="name" required />
          </div>
          <div class="field">
            <label for="business">Business name</label>
            <input id="business" name="business" type="text" autocomplete="organization" />
          </div>
        </div>
        <div class="field">
          <label for="email">Email</label>
          <input id="email" name="email" type="email" autocomplete="email" required />
        </div>
        <div class="field">
          <label for="message">What can I help with?</label>
          <textarea id="message" name="message" rows="5" required></textarea>
        </div>
        <button type="submit" class="btn btn-primary">Send message</button>
        <p class="privacy-note">
          I’ll only use your details to reply to you. See the
          <RouterLink to="/privacy" class="text-link">privacy policy</RouterLink>.
        </p>
      </form>
    </div>
  </section>
</template>

<style scoped>
.head {
  padding-bottom: 2rem;
}

.head-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 3rem;
  align-items: end;
}

h1 {
  margin-bottom: 1rem;
}

.nowrap {
  white-space: nowrap;
}

.expect {
  background: var(--primary-tint);
  border-radius: var(--radius);
  padding: 1.5rem;
}

.expect-title {
  font-family: var(--font-mono);
  font-size: 0.8rem;
  color: var(--primary);
  margin-bottom: 0.9rem;
}

.expect-title::before {
  content: '// ';
  color: var(--accent-text);
}

.scheduler-section {
  padding-bottom: clamp(3rem, 7vw, 5rem);
}

.scheduler {
  background: var(--white);
  border: 2px solid var(--primary);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: 10px 10px 0 var(--accent);
}

.scheduler iframe {
  display: block;
  width: 100%;
  height: 720px;
  border: 0;
}

.fallback {
  margin-top: 1.75rem;
  font-size: 0.95rem;
  color: var(--ink-soft);
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: clamp(2rem, 5vw, 4rem);
}

.contact-grid h2 {
  margin-bottom: 1rem;
}

.details {
  margin-top: 2rem;
  display: grid;
  gap: 1rem;
}

.details dt {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  color: var(--ink-soft);
}

.details dd {
  font-weight: 600;
}

.form {
  background: var(--white);
  border-radius: var(--radius);
  padding: clamp(1.5rem, 3vw, 2rem);
  border: 1px solid var(--line);
  display: grid;
  gap: 1.1rem;
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.field {
  display: grid;
  gap: 0.35rem;
}

label {
  font-weight: 600;
  font-size: 0.95rem;
}

input,
textarea {
  font: inherit;
  font-size: 1rem;
  padding: 0.75rem 0.9rem;
  border: 1.5px solid var(--line-strong);
  border-radius: var(--radius-sm);
  background: var(--paper);
  color: var(--ink);
  width: 100%;
}

input:focus,
textarea:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(var(--primary-rgb), 0.18);
}

.form .btn {
  justify-self: start;
}

.privacy-note {
  font-size: 0.85rem;
  color: var(--ink-soft);
}

.sent {
  background: var(--white);
  border-radius: var(--radius);
  padding: 2rem;
  border-left: 4px solid var(--accent);
}

@media (max-width: 820px) {
  .head-grid,
  .contact-grid,
  .row {
    grid-template-columns: 1fr;
  }

  .scheduler iframe {
    height: 900px;
  }
}
</style>
