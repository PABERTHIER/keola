import { galleryFanartNumbers, homeGalleryFanartNumbers } from './site'
import type { PageName, PageSeoDefinition } from '../types/seo'

// Shared by Nuxt Robots (HTTP/SSR), content pages and error recovery (client)
export const robotsContent = {
  indexable:
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  blocked: 'noindex, nofollow',
} as const

// Keep each selected artwork with its existing translated description
// Sitemap images describe content available on the page, including its viewer
export const pageSeo: Record<PageName, PageSeoDefinition> = {
  home: {
    path: '/',
    type: 'WebPage',
    image: '/images/og-images/og-image.webp',
    imageAlt: 'components.home_hero.alts.4',
    keywordKeys: [
      'keola.eyebrow',
      'social.live',
      'social.videos',
      'social.community',
    ],
    images: [
      ...Array.from(
        { length: 11 },
        (_, i) => `/images/slideshows/slideshow-${i + 1}.webp`
      ),
      ...homeGalleryFanartNumbers.map(
        number => `/images/home-gallery/fanart-${number}.webp`
      ),
      '/images/fanarts/fanart-32-home.webp',
      '/images/keola/Keola_left_side_inclined_v1.webp',
      '/images/keola/Keola_Peak.webp',
    ],
  },
  keola: {
    path: '/keola',
    type: 'AboutPage',
    image: '/images/og-images/og-image-keola.webp',
    imageAlt: 'keola.portrait_alt',
    keywordKeys: [
      'keola.eyebrow',
      'keola.nav.lore',
      'keola.nav.beginnings',
      'keola.nav.models',
    ],
    images: [
      '/images/models/Keola_v3_portrait.webp',
      '/images/keola/Keola_left_side_inclined_v2.webp',
      '/images/keola/Keola_chibi_looking.webp',
      '/images/keola/Keola_pirate_sat_heart_eyes.webp',
      '/images/misc/Petits_esprits.webp',
      '/images/debut/Keola_Debut.webp',
      '/images/debut/Keola_Schedule_debut.webp',
      '/images/models/Keola_models_evolution.webp',
      '/images/models/Keola_v3.webp',
      '/images/models/Keola_v4.webp',
      '/images/models/Keola_v5.webp',
      '/images/models/Keola_Refsheet_2025.webp',
      '/images/models/Keola_Ref_model_v5.webp',
      '/images/models/Keola_Refsheet_2026.webp',
    ],
  },
  gallery: {
    path: '/gallery',
    type: 'CollectionPage',
    image: '/images/og-images/og-image-gallery.webp',
    imageAlt: 'gallery.image_descriptions.95',
    keywordKeys: [
      'site.gallery',
      'components.home_hero.slideshow',
      'components.home_gallery.eyebrow',
    ],
    images: galleryFanartNumbers.map(
      number => `/images/fanarts/fanart-${number}.webp`
    ),
  },
  credits: {
    path: '/credits',
    type: 'WebPage',
    image: '/images/og-images/og-image-credits.webp',
    imageAlt: 'keola.more.credits_art_alt',
    keywordKeys: [
      'site.credits',
      'credits.roles.model',
      'credits.roles.animation',
      'credits.roles.emotes',
      'credits.roles.channel_graphics',
    ],
    images: ['/images/emotes/keolaRun.gif'],
  },
  archives: {
    path: '/archives',
    type: 'CollectionPage',
    image: '/images/og-images/og-image-archives.webp',
    imageAlt: 'keola.models.sheet2025_alt',
    keywordKeys: [
      'site.archives',
      'archives.redpandathon',
      'archives.redebut_2023',
      'archives.redebut_2024',
    ],
    images: [
      '/images/redpanda/RedPandathon_2024_goals.webp',
      '/images/redpanda/RedPandathon_2024_impossible_goals.webp',
      ...[2023, 2024].flatMap(year =>
        ['left', 'right'].map(
          side => `/images/debut/Keola_Redebut_${year}_${side}_part.webp`
        )
      ),
    ],
  },
  media: {
    path: '/media-kit',
    type: 'ContactPage',
    image: '/images/og-images/og-image-mediakit.webp',
    imageAlt: 'media.preview_alt',
    keywordKeys: ['site.media', 'media.eyebrow'],
    images: [
      '/images/misc/Mediakit.webp',
      '/images/keola/Keola_pirate_blep.webp',
      '/images/keola/Keola_pirate_blush.webp',
    ],
  },
  vtafr_2026: {
    path: '/vtafr/2026',
    // Comment out this flag to re-enable indexing
    indexable: false,
    type: 'WebPage',
    image: '/images/og-images/og-image-vtafr-2026.webp',
    imageAlt: 'vtafr_2026.about_art_alt',
    keywordKeys: ['vtafr_2026.title', 'vtafr_2026.eyebrow'],
    images: [
      '/images/keola/Keola_surprised.webp',
      '/images/emotes/keolaQueen.png',
      '/images/emotes/keolaLurk.png',
    ],
  },
}
