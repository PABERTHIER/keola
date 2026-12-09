import type { NuxtConfig } from 'nuxt/schema'
import { pageSeo, robotsContent } from '../app/data/seo'

const excludedPagePaths = [
  ...Object.values(pageSeo)
    .filter(page => page.indexable === false)
    .map(page => page.path),
  // This page deliberately stays outside the public-page registry
  '/nyuh',
]

export const routeRules: NonNullable<NuxtConfig['routeRules']> = {}

for (const path of excludedPagePaths) {
  // Keep these prefixes aligned with the locales in nuxt.config.ts
  for (const locale of ['fr', 'en', 'ja']) {
    // Nuxt discovers page routes for sitemaps; these rules also set HTTP noindex
    routeRules[`/${locale}${path === '/' ? '' : path}`] = {
      robots: robotsContent.blocked,
      sitemap: false,
    }
  }
}
