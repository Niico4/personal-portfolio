import type { Locale } from '@/i18n/routing';

import { PublicEnvConfig } from './public-env.config';
import { ServerEnvConfig } from './server-env.config';

export const SEO_CONFIG = {
  siteName: 'Nicolás Garzón',
  applicationName: 'Nicolás Garzón',
  alternateName: 'nicoo',

  titleTemplate: '%s — Nicolás Garzón',

  openGraphLocale: {
    es: 'es_CO',
    en: 'en_US',
  } satisfies Record<Locale, string>,

  siteUrl: new URL(PublicEnvConfig.site_url),

  indexingEnabled: ServerEnvConfig.seo_indexing_enabled,

  author: {
    name: 'Nicolás Garzón',
    jobTitle: 'Full Stack Developer',
    location: 'Bogotá, Colombia',
  },

  defaultImage: {
    url: '/opengraph-image',
    width: 1200,
    height: 630,
    type: 'image/png',
  },
} as const;
