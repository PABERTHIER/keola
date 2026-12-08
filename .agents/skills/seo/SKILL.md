---
name: seo
description: Implement or review Keola's localized page metadata, canonical and hreflang links, Open Graph images, structured identity and indexing configuration. Use when routes, metadata or deployment URLs change, or for an SEO audit.
---

# Keola SEO

Follow [AGENTS.md](../../../AGENTS.md) for verified content and required checks.
Read [SEO.md](../../docs/SEO.md) for maintenance, deployment behavior and launch checks.
Inspect source and rendered output before changing metadata.
Read the affected page, page registry, SEO composable, `app/app.vue` and `nuxt.config.ts`; check installed versions in `package.json`.

## Ownership

| Concern                                                                             | Owner                                             |
| ----------------------------------------------------------------------------------- | ------------------------------------------------- |
| Page paths, schema types, topic keys, previews, sitemap images and optional noindex | `app/data/seo.ts`                                 |
| Shared page identities and registry contract                                        | `app/types/seo.ts`                                |
| Translated titles and descriptions                                                  | `seo.<page>.*` in all three locales               |
| Reactive OG/X metadata and page JSON-LD                                             | `app/composables/usePageSeo.ts`                   |
| Canonical, hreflang, language/direction and OG locales                              | `app/app.vue` with `useLocaleHead({ seo: true })` |
| Full brand name and verified profile URLs                                           | `app/data/site.ts`                                |
| Image dimensions                                                                    | `app/data/imageDimensions.ts`                     |
| Site URL, indexability, sitemap and Person identity                                 | `nuxt.config.ts`                                  |
| Error metadata and recovery                                                         | Standalone `app/error.vue`                        |

## Add Or Update A Page

Keep the page call `useHead(usePageSeo('gallery'))`.
Add new identities to `PageName` in `app/types/seo.ts`, then register their unprefixed paths in the explicitly typed `pageSeo` record.
Add title/description keys in FR/EN/JA using [i18n](../i18n/SKILL.md).
Reuse image-description keys when possible.
Update the social image path, alt key, dimensions and MIME type together.
Measure the actual source image; the helper rejects missing social-image dimensions instead of publishing invented values.
Titles should be specific and branded with Keola Kumaneko; preserve `%s` as the title template and never use `|` in translations.
Keep visible page/navigation labels separate from search copy.
Use CollectionPage for a gallery, AboutPage for Keola's information and ContactPage for professional contact.
Preserve relevant page subjects as existing translated `keywordKeys`; the helper emits deduplicated Schema.org keywords, not a meta-keyword list.

Use filenames and existing descriptions to select artwork unless visual analysis is requested.
Previews use original public WebP files; portrait images may be cropped by platforms.
Sitemap artwork must belong to the page or its viewer.
Automatic image discovery requires prerendering; the explicit registry supports SSR.
Preserve `galleryFanartNumbers` as the curated gallery and sitemap sequence; `homeGalleryFanartNumbers` is the home preview.
`fanartNumbers` is the separate full catalogue.
Do not add fictional modification dates, arbitrary priorities, irrelevant keyword lists, blanket article/profile metadata or unsupported structured claims.
Preserve representative artwork choices unless a content change calls for a different preview.
Keep stable application/Apple app names and global app icons in Nuxt configuration; do not override the touch icon with page artwork.
Only add a Safari mask when a suitable public monochrome SVG asset exists.

## Reactive URLs And Schema

The helper derives title, description, topic keywords, image alternative and localized URLs reactively.
The WebSite node reuses `seo.home.description` for site-level copy and points to the localized homepage; it must not override or duplicate the page description.
Use a computed WebPage definition with a resolved keyword array rather than assigning a computed array directly to that schema property.
Direct computed refs in `useSeoMeta()` are supported and reactive; `.value` belongs inside derived getters, not setup-time snapshots.
`inLanguage` inside the computed WebPage node is already reactive.
The helper models page authorship through the public Person identity; Nuxt Schema.org supplies WebSite.publisher.
Keep shared `personIdentity` data in `app/data/site.ts` synchronized through both consumers so the same Person node is available after direct error-page recovery.
The helper's localized WebSite ID and WebPage `isPartOf` reference must agree after locale changes; do not rely on the module's initial-locale snapshot.
This editorial reference does not attribute fanart to Keola; preserve individual artwork credits and permissions.

## Authored Copy And Social Cards

Use [keola-content](../keola-content/SKILL.md) for truthful, specific descriptions and natural FR/EN/JA copy.
Include confirmed activity and page details without keyword stuffing or invented claims.
Aim for concise useful snippets, not a rigid character count.
Use the image's existing informative alternative rather than the whole page description.
Open Graph supplies the sharing title, description, URL and image; `twitter:card` selects `summary_large_image`.
Keep the verified `twitter:site` handle `@KeolaKumaneko`; do not add redundant legacy Twitter title/description/image fields.
Social cropping and public crawler access require post-deployment checks.

## URLs, Identity And Indexing

Keep canonical/alternate generation centralized; no second per-page hreflang list.
Queries/fragments must not become page identities.
Confirm reciprocal localized links and French `x-default`.
Keep root language detection dynamic, not prerendered.

`NUXT_SITE_URL` is set to `https://keola.tv` at build time in Vercel's Production scope only; the fallback remains `https://keola.vercel.app`.
Leave it unset in Preview/Development because Site Config also reads it as a higher-priority override.
Keep Vercel system environment variables enabled for preview detection.
Keep `https://keola.tv` as the production origin and preserve the configured Vercel fallback.
Development uses localhost; preview uses its `VERCEL_URL` origin with indexing disabled.
Production/local production builds are indexable by default.
Keep I18n and Site Config URL consumers aligned and test the actual environment.

Nuxt Schema.org owns WebSite/Person; the helper enriches the existing localized WebSite and extends WebPage and primary image without duplicate nodes.
Preserve reactive navigation, the AboutPage's Person reference and verified profile links.
Use truthful schema types, never invented events or reviews.
Keep `schemaOrg.reactive` and the Unhead treeshake exclusion for `app/composables/usePageSeo.ts` together with the helper's reactive schema URL/path template parameters.
The installed Unhead transform otherwise removes page schema calls on the client.
Recheck hydration and navigation after any dependency upgrade before simplifying this setup.

Nuxt Robots merges `public/_robots.txt`, including its existing content-use policy.
Keep `robotsContent` shared between the root robots options, `usePageSeo` and the error page so HTTP/SSR and client recovery agree.
Let the sitemap module supply its URL.
Do not hardcode a second sitemap host.
Nuxt SEO v6 bundles AI Ready and Skew Protection; both are disabled in `nuxt.config.ts`.
Keep `/llms.txt` and page Markdown absent until an AI publishing policy is chosen.
Production `robots.txt` should keep `Content-Usage: train-ai=n` without the AI Ready default `Content-Signal` line.
Skew Protection needs persistent old-asset storage before it can help across clean Vercel builds.
Fonts already load locally with swap; no Google Fonts link is missing.
Use `/robots.txt?mockProductionEnv` to inspect production-style rules locally; the blocked development output intentionally omits the production group.
The installed Unhead validator deprecates Twitter tags, including the intentional card/account fields; use complete Open Graph metadata and distinguish tooling warnings from application defects.
Keep short and region-specific FR/EN/JA HTML alternates plus `x-default`; sitemaps use the three region-specific alternates and `x-default`.
Preserve the generated OG locale tags.
Only add `worksFor` for a verified employer; `VTuber` is the confirmed job title.
A Person does not have a `logo` property.
Do not split the public character name into legal given/family names or add demographic fields without a content requirement.
Use a registry `indexable: false` for reachable excluded content; `config/routeRules.ts` generates matching localized robots/sitemap rules automatically.
The playful `/nyuh` routes remain outside the public-page registry and are excluded in that same configuration file.

## Error Pages

`app/error.vue` owns the standalone localized error shell and `error.*` messages.
Preserve HTTP status, emit noindex metadata/headers, omit canonical/hreflang and provide complete valid OG metadata.
Do not register error pages in the sitemap. Recovery must clear the error and reach a valid localized route.
Only set response headers on the server under `import.meta.server`; client noindex comes from head metadata.
Verify 404 and generic-error behavior, keyboard/touch recovery and responsive layouts with the review skill.

## Verification

Run required application checks and check edited Markdown/root config formatting.
Inspect SSR HTML for all affected locales: one title/description/canonical, correct alternates, localized social cards, absolute image URLs and consistent JSON-LD.
Switch pages/locales without reloading and ensure metadata and schema update.
Check assets, dimensions, robots headers/meta, sitemap index and child image entries.
Inspect localized WebSite descriptions/home URLs, translated topic keywords, author/publisher references and unique schema nodes after hydration and client navigation.
Check excluded-page entry/exit and error recovery, including restoration of indexability in production.
Use `yarn generate` as an additional static-delivery check when changing routes or image delivery; it is not the Vercel SSR build target.
Verify root language redirects, query/trailing-slash normalization and HTTP 404s.
Test production and non-indexable preview behavior separately.
Check all Unhead console warnings in development, not only hydration errors; distinguish intentional card/account warnings from missing or stale metadata.
Report unavailable deployment, external validator and Search Console coverage rather than claiming it.
