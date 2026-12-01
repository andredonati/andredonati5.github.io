export interface Service {
  id: string
  title: string
  outcome: string
  body: string
  includes: string[]
  soundsLike: string
}

export const services: Service[] = [
  {
    id: 'website',
    title: 'Website redesign',
    outcome: 'A website that backs up your reputation',
    body: 'A modern, fast site that works properly on a phone, shows off your work and makes it easy for people to enquire, book or buy. This is where most clients start.',
    includes: [
      'Copy and structure written around what your customers need to know',
      'Mobile-first, quick to load and accessible',
      'Set up so Google can find you, with each page described properly',
      'Built on a platform you can update yourself (Shopify, HubSpot or custom)',
    ],
    soundsLike: '“I’m a bit embarrassed to send people to our website.”',
  },
  {
    id: 'audit',
    title: 'Technology & process review',
    outcome: 'A clear plan for the tech you already pay for',
    body: 'We walk through how enquiries, bookings, invoices and admin actually run day to day. You get a short, prioritised plan in plain English: what to fix, what to automate and what to leave alone.',
    includes: [
      'A look at your current tools, subscriptions and manual steps',
      'Quick wins you can do straight away',
      'A prioritised list, so you know what’s worth paying for',
    ],
    soundsLike: '“We have five different systems and none of them talk to each other.”',
  },
  {
    id: 'automation',
    title: 'Admin automation',
    outcome: 'Less time on admin, more time on the work',
    body: 'Repeat jobs like answering quote requests, sending booking reminders, following up after a sale or updating stock can run on their own. You get your evenings back.',
    includes: [
      'Automatic replies and follow-ups for enquiries',
      'Booking confirmations and reminders',
      'Stock, order and invoice updates that don’t need retyping',
    ],
    soundsLike: '“I spend Sunday nights catching up on emails and invoices.”',
  },
  {
    id: 'integration',
    title: 'Connecting your systems',
    outcome: 'Your tools, finally talking to each other',
    body: 'Stop typing the same customer details into three places. I connect the tools you already use, like booking, CRM, point of sale, email and accounting, so information flows between them.',
    includes: [
      'Booking, POS, CRM, email and accounting integrations',
      'One place to see customers and orders',
      'Fewer double-entry mistakes',
    ],
    soundsLike: '“Every booking gets copied into the calendar, the spreadsheet and Xero.”',
  },
  {
    id: 'support',
    title: 'Ongoing tech support',
    outcome: 'A tech person on call, without hiring one',
    body: 'A monthly arrangement for updates, fixes and small improvements. I already know your setup, so things get sorted quickly and you’re not starting from scratch every time.',
    includes: [
      'Website updates and fixes',
      'Small improvements each month',
      'Someone to ask before you buy new software',
    ],
    soundsLike: '“I never know who to call when something breaks.”',
  },
]
