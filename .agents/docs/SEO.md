# SEO Maintenance

Keola Kumaneko uses server-rendered Nuxt pages, Nuxt I18n and the Nuxt SEO modules.
The site name is **Keola Kumaneko** in every locale. Page labels may still use Keola.
Use the [SEO skill](../skills/seo/SKILL.md) when adding or changing page metadata.
Shared `PageName` and `PageSeoDefinition` contracts live in [types/seo.ts](../../app/types/seo.ts).
The registry is explicitly typed as `Record<PageName, PageSeoDefinition>`; keep page identities aligned with `seo.*` messages.

## Ownership

| Concern                                                                            | Source                                                                          |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Site name, public identity and verified profiles                                   | [site.ts](../../app/data/site.ts)                                               |
| Page paths, schema types, topic keys, previews, sitemap images and robots policies | [seo.ts](../../app/data/seo.ts)                                                 |
| Measured social-image pixel dimensions                                             | [imageDimensions.ts](../../app/data/imageDimensions.ts)                         |
| Reactive titles, descriptions, Open Graph, Twitter card and page schema            | [usePageSeo.ts](../../app/composables/usePageSeo.ts)                            |
| Canonical links, hreflang, HTML language/direction and OG locales                  | [app.vue](../../app/app.vue), through `useLocaleHead({ seo: true })`            |
| Localized search titles and descriptions                                           | `seo.<page>.title` and `.description` in [locale messages](../../i18n/locales/) |
| Origins, indexability, app icons, sitemap and Person identity                      | [nuxt.config.ts](../../nuxt.config.ts)                                          |
| Localized robots and sitemap route rules                                           | [routeRules.ts](../../config/routeRules.ts)                                     |
| Standalone localized errors and recovery                                           | [error.vue](../../app/error.vue), `error.*` messages                            |
| Authored crawler policy                                                            | [public/_robots.txt](../../public/_robots.txt)                                  |

## Nuxt SEO v6 Configuration

`@nuxtjs/seo` v6 requires Nuxt 4.6.1 or later; the current Nuxt and I18n versions are in `package.json`, and CI uses Node 24.
The site uses Nuxt Robots, Sitemap, Schema.org, Site Config, SEO Utils and Link Checker through that bundle.
`ogImage.enabled: false` keeps the generated OG image service off; page previews use static WebP files.
The v7 generated-image signing-secret requirement therefore does not apply to the current previews.
SEO DevTools panels need the optional `nuxtseo-devtools-host` package, which is not installed; this does not affect rendered metadata.

Nuxt SEO v6 also bundles AI Ready and Skew Protection by default.
`nuxt.config.ts` sets `aiReady: false` because the site has no AI Markdown publishing workflow; `/llms.txt` and page `.md` endpoints should return 404.
It sets `skewProtection: false` because the current Vercel build setup does not persist the module's old-asset cache between deployments.
Before enabling either module, decide on the public AI content policy or configure shared asset storage, then verify the new endpoints and deployment behavior.

With AI Ready enabled, its default `Content-Signal: search=yes, ai-input=yes` allows search and AI retrieval but states no AI-training preference in that directive.
With AI Ready disabled, that line is absent; the existing `Content-Usage: train-ai=n` remains in production `robots.txt`.
These content-use directives express preferences for crawlers to honor; they are not access control.

## Page Metadata And Artwork

Every page calls `useHead(usePageSeo('pageName'))` once.
The helper supplies reactive localized metadata, Open Graph and the page's Schema.org data.
`twitter:card` is `summary_large_image`; X/Twitter uses the complete Open Graph title, description and image as fallbacks.
Keep the verified `twitter:site` handle `@KeolaKumaneko`; do not duplicate OG fields as legacy `twitter:title`, `twitter:description` or `twitter:image` metadata.
The installed Unhead validator deprecates `twitter:*` metadata in favor of Open Graph (except for twitter:card and twitter:site).
Keep OG titles, descriptions, images and locales complete.
Keep validation enabled, distinguish that tooling warning from missing or stale metadata and recheck upstream behavior during upgrades.
Titles already include the brand; keep `titleTemplate: '%s'` to avoid duplication.
Maintain `seo.<page>.title` and `.description` in all three locales, with French as the source.
Reuse an existing localized image description when possible.
Keep visible page/navigation labels separate from search copy.
The site-wide description reuses `seo.home.description` on WebSite; it does not add a second page description meta tag.

[app/data/seo.ts](../../app/data/seo.ts) is the page registry:
route, Schema.org page type, optional translated topic keys, social image, translated image-description key, sitemap artwork URLs and optional noindex flag.
Change `image` and `imageAlt` together to change a page's preview.
Actual image dimensions come from [imageDimensions.ts](../../app/data/imageDimensions.ts).
The SEO helper rejects a missing social-image dimension entry at runtime rather than publishing invented values.

| Page       | Social image                                 |
| ---------- | -------------------------------------------- |
| Home       | `/images/og-images/og-image.webp`            |
| Keola      | `/images/og-images/og-image-keola.webp`      |
| Gallery    | `/images/og-images/og-image-gallery.webp`    |
| Credits    | `/images/og-images/og-image-credits.webp`    |
| Archives   | `/images/og-images/og-image-archives.webp`   |
| Media kit  | `/images/og-images/og-image-mediakit.webp`   |
| VTAFR 2026 | `/images/og-images/og-image-vtafr-2026.webp` |
| Nyuh       | `/images/og-images/og-image-nyuh.webp`       |

These are existing WebP assets, served directly with their original proportions.
Social platforms can crop portrait artwork differently; check the rendered card on the target platform after deployment.
No generated image service is needed.
When replacing an asset, verify its MIME type, dimensions, file size and public URL.
Do not declare assumed 1200×630 dimensions for a differently sized image.

App icons are configured once in Nuxt; page artwork does not override the touch icon.
The PNG favicon is 64x64 and the Apple touch icon is 228x228, matching their actual files.
`application-name` and `apple-mobile-web-app-title` use the stable site name; mobile-capability/status-bar settings remain global.
A Safari pinned-tab mask needs a dedicated monochrome SVG asset; do not point it to the raster logo or invent an unavailable public path.

## Topics And Semantic Fields

Page subjects use existing translated labels referenced by optional `pageSeo.keywordKeys`.
The helper translates and deduplicates them reactively into Schema.org `WebPage.keywords`.
Keep live-stream, community, lore, model, artwork, credit and event terms relevant to the specific page.
The excluded playful page and error pages do not need topic lists.
These fields describe content; they are not a ranking or rich-result guarantee.

Do not introduce a `meta[name="keywords"]` list: Google does not use it for indexing or ranking.
Open Graph `article:*` and `profile:*` fields belong to actual article/profile objects, not generic collection or contact pages.
Page authorship instead references the public Person identity through `WebPage.author`.
This describes the site's first-person editorial content and curation, not authorship of the fanart or other credited artwork.
Keep individual artist credits and permissions separate and truthful.
`WebSite.publisher` is supplied by Nuxt Schema.org and references that same identity; do not duplicate it as a hardcoded publisher-URL meta tag.
The global author/creator meta tags name Keola Kumaneko.

Do not infer a public alternate name from a username, split the character name into legal given/family names or add demographic fields without a content requirement.
Keep generator URLs, obsolete Windows tile settings and arbitrary artwork startup/splash declarations out of the shared SEO helper.
They do not replace correct icons, an actual platform-specific splash setup or a web app manifest.
Preserve deliberate representative artwork choices when refactoring metadata; changing MIME/dimension declarations does not require changing the selected work.

## URLs And Indexing

`nuxt.config.ts` resolves one site URL for Site Config, I18n, social URLs and identity.
The live production origin is `https://keola.tv`.
Vercel's **Production only** `NUXT_SITE_URL` variable supplies it at build time.
The configured `https://keola.vercel.app` URL remains a fallback if that variable is absent.
Leave it unset in Preview, Development and local `.env` files: Nuxt Site Config also reads this variable directly with higher priority than `site.url`, which can otherwise disagree with I18n's environment-specific origin.
Do not override only I18n's base URL at runtime.

| Environment                                  | Metadata URL                   | Indexing |
| -------------------------------------------- | ------------------------------ | -------- |
| `yarn dev`                                   | `http://localhost:3000`        | Disabled |
| Vercel preview/development with `VERCEL_URL` | That deployment's HTTPS origin | Disabled |
| Vercel production                            | `https://keola.tv`             | Enabled  |
| Local production build without `VERCEL_ENV`  | Configured origin or fallback  | Enabled  |

Preview pages, images, canonical URLs and sitemaps use the preview deployment's own origin, so newly added artwork and routes can be tested before production.
They remain non-indexable. Production uses `NUXT_SITE_URL` (or its fallback), regardless of `VERCEL_URL`.
Local production builds without deployment variables use `https://keola.vercel.app`.
Keep Vercel's system environment variables enabled; Vercel supplies `VERCEL_ENV` and `VERCEL_URL` automatically.
A deployed non-production branch, including one named `dev`, normally uses the Preview environment; the branch name itself does not select `VERCEL_ENV`.
`VERCEL_URL` is a hostname without a protocol, so the configuration adds `https://`.
If it is missing, the URL falls back to the production origin rather than producing `https://undefined`; a known preview/development environment remains non-indexable.
If `VERCEL_ENV` is also missing from a production build, the configuration treats it as local production and allows indexing, so disabling system variables is not a supported preview setup.
Nuxt Robots supplies robots meta, `X-Robots-Tag` and `/robots.txt` from the indexability setting.
Preview protection on the hosting platform remains useful; robots directives are not access control.

`app/app.vue` owns canonical URLs, hreflang, HTML language/direction and OG locales through `useLocaleHead({ seo: true })`.
I18n generates both short-language and region-specific aliases by default; these are valid, not duplicate canonicals.
Rendered HTML currently has `fr`, `fr-FR`, `en`, `en-US`, `ja`, `ja-JP` and `x-default` hreflang links, plus one canonical.
The sitemap alternates use the three region-specific languages and `x-default`.
Keep `og:locale` and the two `og:locale:alternate` values; they are not replaced by hreflang links.
Do not add competing per-page canonicals.
Tracking queries, hashes and trailing slashes are absent from page identities.
`x-default` points to the equivalent French page. `/` remains a runtime language redirect based on the visitor's language/cookie; do not prerender that redirect.
Check language cookies and `Accept-Language` separately from the French `x-default` convention.
Explicit localized routes remain authoritative even when a different local language preference is stored.

## Sitemaps And Robots

The module generates `/sitemap_index.xml`, with `/sitemap.xml` redirecting to it,
and child sitemaps `/__sitemap__/fr-FR.xml`, `/__sitemap__/en-US.xml` and `/__sitemap__/ja-JP.xml`.
Each locale includes indexable canonical pages with reciprocal language alternates.
Follow the index rather than guessing child filenames.
Explicit URLs come only from indexable registry entries.
`excludeAppSources: ['nuxt:pages']` prevents automatic page records from overriding their explicit image lists.

Set `indexable: false` on a page's entry in [app/data/seo.ts](../../app/data/seo.ts) when it should remain accessible by URL but be excluded from search results.
This applies `noindex, nofollow` metadata and HTTP headers across all locales and removes the page from the sitemaps; localized route rules are generated automatically.
Keep the page's SEO helper active so the policy also applies during client navigation.
Comment out or remove the property to restore the environment's default indexing policy, then rebuild and deploy.
Keep excluded pages crawlable so search engines can read `noindex`; existing search results are removed after recrawling.

Sitemap images come explicitly from `pageSeo.images`, so development and runtime SSR do not depend on a prerender crawler.
`galleryFanartNumbers` supplies the curated gallery and its sitemap images; `homeGalleryFanartNumbers` supplies the home preview.
`fanartNumbers` is the separate full 1–124 catalogue.
Preserve the curated order and check assets when adding artwork.
List content accessible on the page or in its viewer, not every file in `public/`.
Shared decorative artwork need not appear under every page.

"0 images" means that an entry has no image extensions, not that Google cannot discover its HTML images.
Explicit entries help discovery, particularly for artwork exposed through interactions.
Use `image:loc`; Google no longer documents the old image caption/title/license sitemap tags.
Do not add arbitrary priority/change frequency or manufacture `lastmod` dates from build time.
Add dates only from a real content-change source.

`public/_robots.txt` is merged by Nuxt Robots and preserves the existing `Content-Usage: train-ai=n` policy.
The sitemap module supplies the sitemap URL; do not add a hardcoded domain or another public `robots.txt`.
One sitemap-index declaration is enough: `/sitemap.xml` redirects to `/sitemap_index.xml`, so listing both repeats the same index.
With the current `aiReady: false` setting, production `robots.txt` has no `Content-Signal` line.

Normal development and preview output deliberately contains `Disallow: /`.
Nuxt Robots replaces the entire group in non-indexable environments, so `Allow`, the sitemap and `Content-Usage` are not printed there.
They have not been removed from production.
To inspect the production-style rules locally, visit `http://localhost:3000/robots.txt?mockProductionEnv`; this development-only switch does not make the deployed preview indexable.
The installed Robots module appends imported groups during module setup. Repeated Nuxt config reloads can accumulate identical groups in development; restarting the dev server resets them.
This setup does not run for each production request: a fresh production build does not inherit the running dev server's accumulated groups.
Do not add duplicate-rule workarounds to the published policy for this development reload behavior; verify the deployed output after module upgrades.
Production includes `Allow: /`, the three locale allows, the existing content-use policy and one generated sitemap-index URL.
Indexable production pages also emit `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` as robots metadata and an HTTP header.
Development/preview pages, excluded pages and error pages use `noindex, nofollow` instead.
The directive strings are shared in `app/data/seo.ts` and passed to the root `robots` module options for HTTP/SSR behavior.
`usePageSeo` also emits the policy reactively so it is restored after client-side error recovery; head deduplication leaves one robots meta tag.

## Error Pages

[app/error.vue](../../app/error.vue) handles Nuxt errors with localized `error.*` messages.
HTTP 404 has dedicated missing-page copy; other statuses use a generic message without exposing internal error details.
The error retains its HTTP status, sends noindex metadata and `X-Robots-Tag`, and supplies a nonempty description and valid absolute OG URL.
The response header is set only under `import.meta.server` because browsers cannot write HTTP headers; client noindex is supplied separately by head metadata.
The image metadata and large-image Twitter card remain complete.
It has no canonical or language alternates because an invalid URL is not a translated content page.
Do not register errors in `pageSeo` or the sitemap.

The standalone error shell keeps recovery independent of normal navigation: its brand/home/gallery links call `clearError` and redirect to a valid localized route.
It includes a skip link, one main/H1 and the supplied magnifying-glass artwork with reserved dimensions.
Check keyboard and touch recovery, status preservation, localization, enlarged text and short viewports as well as metadata.

## Structured Data

Nuxt Schema.org owns the WebSite and Person graph; the helper enriches the existing WebSite with its localized description and homepage URL without adding a duplicate node.
The Person uses verified public profiles from `app/data/site.ts`; never add credits, affiliations or claims without evidence.
Its shared `personIdentity` fields feed both Nuxt configuration and the helper, which also restores that same node after client recovery from a directly loaded error page.
Keep one Person node and preserve author/publisher references; the module's defaults are not always initialized during error recovery.
Its name and URL remain present, and `jobTitle` is the verified role `VTuber`.
`worksFor` means an employer organization; leave it absent unless an actual employer is confirmed.
Twitch, sponsors and the Temple community are not evidence of employment.
The Person's `image` is its portrait; page-specific sharing artwork is a separate field.
`logo` is not a Person property.
The site's real logo remains in its UI and app icons.
The helper supplies WebPage/AboutPage/CollectionPage/ContactPage types with translated topic keywords, page authorship and a localized primary ImageObject.
The Keola AboutPage references the Person.
Keep the WebPage definition as a computed node and resolve its keyword array inside that getter; the installed schema types do not accept a computed array directly on `keywords`.
Unhead accepts refs, computed refs and getters directly: `description` and `ogTitle: title` remain reactive without `.value`.
Inside a computed node, `.value` reads are tracked, including `localeProperties.value.language`; no extra nested computed is required for `inLanguage`.
Do not take `.value` snapshots while constructing a static object outside a reactive getter.
Keep the graph reactive for navigation.
Do not invent articles, events, dates, reviews or FAQ content to obtain rich results.

Keep `schemaOrg.reactive: true` and the Unhead treeshake exclusion for `app/composables/usePageSeo.ts` together:
the installed transform otherwise removes this helper's `useSchemaOrg` call from the client.
The exclusion applies only to that file; other server-only composables retain their normal optimization.
The helper also updates schema URL/path template parameters so node IDs and actions follow navigation.
Its WebSite ID and WebPage `isPartOf` reference explicitly use the same localized homepage ID so language switching cannot retain the initial locale's reference.
Recheck production hydration and navigation before removing these compatibility settings during a dependency upgrade.

## Module And Delivery Decisions

Server builds use Nuxt's standard output without custom image-prerender routes or an image provider.
`yarn generate` can additionally crawl localized pages for static validation; it is not the Vercel SSR build target.
All native image consumers need original-file availability, including images revealed by the gallery or viewer.
Inspect generated localized HTML and actual original-image responses when using generation; static deployment of `/` requires a language-redirect strategy outside prerendered content.
Fonts are self-hosted through Fontsource with `font-display: swap`.
Do not add duplicate Google Fonts CSS, preconnects or external font requests.
Meta keywords, repeated app icons and blanket article tags add no useful setup here.
On a Windows network with an organizational certificate chain, Node 24's `--use-system-ca` can provide trusted system certificates; do not disable TLS verification to build.

## Configuration Decisions

| Setting                                    | Reason                                                                                                                                                                           |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `prodUrl` and `siteUrl`                    | Keep the configured production origin separate from the current environment's origin, then use the same resolved origin in I18n, Site Config, images and identity.               |
| `site.indexable` and root `robots` options | Control the environment's indexability and directive strings. `site.robots.index/follow` is not the Nuxt Robots configuration API.                                               |
| `aiReady: false`                           | Keep unplanned `llms.txt` and page Markdown endpoints disabled; preserve the existing content-use policy without a new Content-Signal line.                                      |
| `skewProtection: false`                    | Avoid a local old-asset cache that the current clean Vercel builds do not persist between deployments.                                                                           |
| No root `nitro.prerender` crawl            | `/` is a request-dependent language redirect. Pages remain SSR; explicit sitemap images do not require prerendering. Add targeted prerender routes only for a demonstrated need. |
| No explicit `autoLastmod`                  | The installed sitemap module already defaults to false. No build-time dates are fabricated.                                                                                      |
| No returned `meta` array in `usePageSeo`   | Its former `og:title` entry is now supplied once by `useSeoMeta({ ogTitle })`; no metadata was lost.                                                                             |
| No `ogLocale` in `usePageSeo`              | `useLocaleHead` owns it, including the alternate locales. The standalone error page supplies its own locale.                                                                     |
| Registry-based `ogUrl`                     | `localePath(pageData.path)` resolves the intended localized page and excludes query/hash/trailing-slash variants. Its origin follows the environment.                            |
| Reactive schema and template parameters    | Preserve the correct page type, URL, identity references and images after hydration and client navigation; verify them in a browser after dependency upgrades.                   |

## Production Verification

Run `yarn format:check`, `yarn typecheck`, `yarn lint` and `yarn build`.
Check changed root config and Markdown explicitly with Prettier as well.
For route or image-delivery changes, use `yarn generate` as an additional static-delivery check.
CI installs locked dependencies and runs lint; it does not replace production validation.
Inspect production SSR HTML on all localized public routes and test browser navigation:

- One title, description and canonical; correct localized content and full brand.
- Matching FR/EN/JA alternates, `x-default`, HTML language and OG locales.
- Query/hash-free canonical and OG URLs, distinct per-page social images, matching
  X/Twitter fields and localized JSON-LD without duplicate page entities.
- Localized WebSite description/home URL, deduplicated topic keywords and author/publisher references to the existing Person after hydration and client navigation.
- Images return HTTP 200 with image MIME types and matching declared dimensions.
- Localized child sitemaps include only indexable registry pages with populated images; excluded, redirect and error URLs remain absent.
- AI Ready endpoints remain absent and production robots retains `Content-Usage: train-ai=n` without `Content-Signal`.
- Production allows indexing; preview and development return noindex directives.
- Excluded routes retain HTTP/client noindex; returning to indexable pages or recovering from errors restores the correct robots policy.
- Root redirects respect language preferences; unknown URLs return HTTP 404.
- Error pages have noindex metadata/headers, no canonical/hreflang, valid OG metadata and working recovery links in all locales.
- Exercise error recovery at 320x568, desktop and short landscape widths, 200% text enlargement, keyboard/touch and reduced motion.
- Check console warnings and hydration, distinguishing intentional Twitter-card/account validation warnings from application defects.

After deployment, check public robots/sitemaps/assets, validate sample JSON-LD with Google's Rich Results Test and Schema.org Validator, and inspect social cards.
Valid Person/WebPage data does not itself guarantee a Google rich result.
Verify the production property in Google Search Console and Bing Webmaster Tools,
submit the sitemap index, inspect localized URLs and monitor indexing.
Verification tokens must come from those accounts, never placeholders.

For any remaining migration work, map old URLs to their closest localized equivalents and verify permanent redirects for old paths.
DNS, redirects and search-console access are managed outside this repository.
Report local coverage separately from unavailable deployment, crawler, account and real-device validation.

## References

- [Google: block indexing with noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- [Google: temporary removals](https://support.google.com/webmasters/answer/9689846)
- [Vercel: system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables)
- [Vercel: environment variable scopes](https://vercel.com/docs/environment-variables/manage-across-environments)
- [Google: image sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/image-sitemaps)
- [Google: localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)
- [Nuxt Sitemap: URL data and source merging](https://nuxtseo.com/docs/sitemap/advanced/loc-data)
- [Fontsource: font display](https://fontsource.org/docs/getting-started/display)
- [Nuxt I18n: SEO](https://i18n.nuxtjs.org/docs/guide/seo)
- [Unhead: titles and legacy Twitter metadata](https://unhead.unjs.io/docs/head/guides/core-concepts/titles)
- [Schema.org: worksFor](https://schema.org/worksFor)
- [Nuxt SEO: v5 to v6 migration](https://nuxtseo.com/docs/nuxt-seo/migration-guide/v5-to-v6)
- [Nuxt AI Ready: Content Signal configuration](https://nuxtseo.com/docs/ai-ready/api/config)
- [Nuxt Robots: indexing](https://nuxtseo.com/docs/robots/guides/disable-indexing)
- [Google and the keywords meta tag](https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag)
- [Open Graph object types](https://ogp.me/#types)
- [Schema.org keywords](https://schema.org/keywords)
- [Schema.org author](https://schema.org/author)
- [X/Twitter card fallback behavior](https://developer.x.com/en/docs/x-for-websites/cards/overview/markup)
