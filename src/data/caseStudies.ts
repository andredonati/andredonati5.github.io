// ─────────────────────────────────────────────────────────────────────────────
// Case studies
//
// To add a client: copy one entry, change the fields, and set `published: true`
// when the client has said yes to being named. Drafts (`published: false`) are
// left out of the live site, the sitemap and the Work page, but show up with a
// "Draft" badge when you run `npm run dev`, so you can preview them.
//
// Each published entry becomes a page at /case-studies/<slug>.
//
// Screenshots are optional. Put them in /public/case-studies/<slug>/ and list
// them in `gallery` ('desktop' shots are 1280×800, 'mobile' shots 390×844).
// Anything in /public goes live even while a case study is a draft.
//
// Rule: only real facts. No invented numbers, quotes or logos.
// ─────────────────────────────────────────────────────────────────────────────

export interface CaseStudyResult {
  value: string
  label: string
}

export interface GalleryImage {
  src: string
  alt: string
  caption: string
  device: 'desktop' | 'mobile'
}

export interface CaseStudy {
  slug: string
  published: boolean
  client: string
  /** One line: what the business is and where. */
  summary: string
  location: string
  established?: string
  platform: string
  services: string[]
  /** Card + meta description (aim for under 155 characters). */
  teaser: string
  /** What wasn't working, in the owner's terms. */
  challenge: string
  /** What was done, as short bullet points. */
  work: string[]
  /** Only real, client-approved numbers. Leave empty if there are none. */
  results: CaseStudyResult[]
  resultsNote?: string
  quote?: { text: string; author: string }
  liveUrl?: string
  gallery?: GalleryImage[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'mali-and-co',
    published: true,
    client: 'Mali&Co',
    summary: 'Handmade leather bags, sold online and at Sydney markets',
    location: 'Sydney, Australia',
    platform: 'Shopify',
    services: ['Shopify redesign', 'SEO', 'Content strategy'],
    teaser:
      'A Shopify store and product overhaul for a handmade leather bag maker. Site traffic doubled and sales grew 12x.',
    challenge:
      'Mali&Co sells handmade leather bags at Sydney markets and online. The bags were good, but Google was sending the store almost no visitors, and the product listings weren’t written the way customers actually search.',
    work: [
      'Redesigned the Shopify store and overhauled the product catalogue so every bag is presented clearly',
      'Researched the keywords real customers use and rewrote product titles, descriptions and meta descriptions around them',
      'Cleaned up the product data behind the store so search engines could understand it',
      'Wrote a social content plan the owner could run herself: reel and carousel ideas, market-day stories and a weekly posting schedule',
    ],
    results: [
      { value: '2×', label: 'total site traffic' },
      { value: '12×', label: 'increase in sales' },
      { value: '1 → 59', label: 'clicks from Google in 3 months' },
    ],
    resultsNote:
      'These results came from the website and SEO changes alone, without paid social media management.',
    liveUrl: 'https://maliandco.com.au/',
  },
  {
    slug: 'st-pete-bagel-co',
    published: true,
    client: 'St. Pete Bagel Co.',
    summary: 'A family bagel business with several locations around Tampa Bay',
    location: 'Tampa Bay, Florida',
    established: '1987',
    platform: 'HubSpot CMS',
    services: ['Website redesign', 'Custom HubSpot modules'],
    teaser:
      'A HubSpot website redesign for a Tampa Bay bagel shop that’s been open since 1987, with custom location and hours pages and online ordering links.',
    challenge:
      'With several locations, customers needed to find their nearest shop, check its hours and order quickly, especially on a phone.',
    work: [
      'Redesigned the website on HubSpot CMS',
      'Built custom location and opening-hours functionality, so each shop’s details are easy to keep up to date',
      'Added clear ordering links for each location',
      'Responsive layouts that work properly on phones',
    ],
    // Public data from Google PageSpeed Insights, checked 1 Dec 2026. Field data is the
    // Chrome UX Report (real visitors, 28 days). Andrea's redesign was built in Nov 2025;
    // the "before" screenshot is the Wayback Machine capture from Aug 2025.
    results: [
      { value: 'Passed', label: 'Google Core Web Vitals on mobile, real visitors' },
      { value: '1.1s', label: 'main content loads on phones (LCP)' },
      { value: '100', label: 'Google Lighthouse SEO score' },
    ],
    resultsNote:
      'Speed figures are Google’s own measurements from real visitors on phones (Chrome UX Report, 28 days to 1 Dec 2026).',
    liveUrl: 'https://www.stpetebagelco.com/',
    gallery: [
      {
        src: '/case-studies/st-pete-bagel-co/before-desktop-aug2025.webp',
        alt: 'The previous St. Pete Bagel Co. homepage: a washed-out bagel photo behind the title, a long row of menu links and an orange Order Online button',
        caption: 'Before: the homepage in August 2025 (Wayback Machine)',
        device: 'desktop',
      },
      {
        src: '/case-studies/st-pete-bagel-co/after-desktop-dec2026.webp',
        alt: 'The redesigned St. Pete Bagel Co. homepage: a full-screen sesame bagel photo with the bagel mascot, menu and an Order Now button',
        caption: 'After: the redesigned homepage',
        device: 'desktop',
      },
      {
        src: '/case-studies/st-pete-bagel-co/after-mobile-dec2026.webp',
        alt: 'The redesigned homepage on a phone, with a compact menu button',
        caption: 'After, on a phone',
        device: 'mobile',
      },
    ],
  },
]

const showDrafts = Boolean(import.meta.env?.DEV)

export const visibleCaseStudies = caseStudies.filter((c) => c.published || showDrafts)
export const publishedCaseStudies = caseStudies.filter((c) => c.published)

export function findCaseStudy(slug: string) {
  return visibleCaseStudies.find((c) => c.slug === slug)
}
