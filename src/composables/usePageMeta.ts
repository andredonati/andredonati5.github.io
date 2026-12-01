import { useHead } from '@unhead/vue'
import { site } from '@/data/site'

interface PageMeta {
  title: string
  description: string
  path: string
  noindex?: boolean
}

/** Per-page title, description, canonical and social preview tags (prerendered into each page's HTML). */
export function usePageMeta({ title, description, path, noindex }: PageMeta) {
  const url = `${site.url}${path}`
  const image = `${site.url}/og-image.jpg`
  useHead({
    title,
    link: [{ rel: 'canonical', href: url }],
    meta: [
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.name },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: image },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
      ...(noindex ? [{ name: 'robots', content: 'noindex' }] : []),
    ],
  })
}
