# adonati.com: Donati Designs

Vue 3 + Vite, prerendered to static HTML with [vite-ssg](https://github.com/antfu-collective/vite-ssg) and deployed to GitHub Pages on every push to `master`.

Each page is real HTML with its own title, description and link preview, so search engines and social and email previews see the content.

## Run it

```sh
npm install
npm run dev      # local dev server (shows draft case studies)
npm run build    # type-check + prerender to dist/
npm run preview  # serve dist/ locally
```

## Where things live

| What | File |
| --- | --- |
| Email, booking link, location, button text | `src/data/site.ts` |
| Case studies | `src/data/caseStudies.ts` |
| Services | `src/data/services.ts` |
| Colours, type, buttons | `src/assets/base.css` |
| Page title + description | `usePageMeta(...)` at the top of each file in `src/views/` |
| Link preview image | `public/og-image.jpg` (1200×630) |

## Adding a case study (about 15 minutes)

1. Open `src/data/caseStudies.ts` and copy an existing entry.
2. Fill in the fields. Use only real facts: no invented numbers, quotes or logos.
3. Leave `published: false` until the client agrees to be named. Drafts show in `npm run dev` with a "Draft" badge but are left out of the live site and the sitemap.
4. Optional screenshots: save them in `public/case-studies/<slug>/` and list them in `gallery` (see the St. Pete entry). Files in `public/` go live even while the case study is a draft.
5. Set `published: true`, then commit and push. The page appears at `/case-studies/<slug>`, is listed on `/work` and is added to `sitemap.xml` automatically.

## URLs

`/`, `/work`, `/case-studies/<slug>`, `/services`, `/about`, `/book`, `/privacy`.
The old `/contact` and `/experience` URLs redirect to `/book` and `/about`.
