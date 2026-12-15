// Live demos and the fixed-price prototype offer shown on /prototypes.
// Every demo uses made-up sample data. The demo files live in /public/demos.

export interface Demo {
  id: string
  title: string
  kind: string
  summary: string
  features: string[]
  src: string
}

export const demos: Demo[] = [
  {
    id: 'dog-boarding-crm',
    title: 'Dog boarding CRM',
    kind: 'Bookings & client management',
    summary:
      'Based on the booking and client system I built for M&D Resort, a dog boarding business in Plano, Texas. Staff see today’s arrivals and departures, which kennels are free this week, each dog’s vaccinations and notes, and which invoices are unpaid.',
    features: [
      'Check dogs in and out, with an invoice created on check-out',
      'A week view of every kennel, with double bookings caught',
      'Owner and dog profiles with vaccination reminders',
    ],
    src: '/demos/dog-boarding-crm.html',
  },
  {
    id: 'inspection-portal',
    title: 'Inspection portal',
    kind: 'Customer booking, operations & reports',
    summary:
      'A portal for a vehicle pre-purchase inspection business. Customers book and pay online, the team assigns inspectors from one dashboard, and buyers get a clear report with a condition score.',
    features: [
      'A step-by-step booking flow for customers',
      'An operations dashboard for assigning inspectors',
      'A finished inspection report a buyer can read on a phone',
    ],
    src: '/demos/inspection-portal.html',
  },
  {
    id: 'financials-app',
    title: 'Two-currency finance app',
    kind: 'Personal finance & reporting',
    summary:
      'A personal finance app I designed and built for someone who earns in Australian dollars and spends in US dollars. It pulls every account into one view and shows exactly what each currency conversion really costs.',
    features: [
      'Spending, savings and investing totals across every account',
      'The real cost of each conversion compared with the mid-market rate',
      'Statement uploads with a quick review step before anything is counted',
    ],
    src: '/demos/financials-app.html',
  },
]

export const prototypeOffer = {
  name: 'Clickable prototype',
  price: 'US$1,000',
  turnaround: 'About 1 to 2 weeks',
  includes: [
    'A short call to map how the work runs today',
    'A clickable prototype of the 2 or 3 screens that matter most, filled with realistic sample data',
    'One round of changes after you’ve tried it',
    'A written plan and fixed quote for building the real thing',
  ],
  credit: 'If you go ahead with the full build, the prototype fee comes off the price.',
}
