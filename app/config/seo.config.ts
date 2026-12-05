import { PublicEnvConfig } from './public-env.config';
import { ServerEnvConfig } from './server-env.config';

export const SEO_CONFIG = {
  siteName: 'Nicolás Garzón',
  applicationName: 'Nicolás Garzón',
  alternateName: 'nicoo',

  defaultTitle: 'Nicolás Garzón — Full Stack Developer',

  titleTemplate: '%s — Nicolás Garzón',

  defaultDescription:
    'Desarrollador full-stack con más de 3 años de experiencia creando aplicaciones web. Me gusta trabajar entre el diseño UI y el código.',

  locale: 'es_CO',
  language: 'es-CO',

  siteUrl: new URL(PublicEnvConfig.site_url),

  indexingEnabled: ServerEnvConfig.seo_indexing_enabled,

  author: {
    name: 'Nicolás Garzón',
    jobTitle: 'Full Stack Developer',
    location: 'Bogotá, Colombia',
  },

  social: {
    title: 'Nicolás Garzón — Full Stack Developer',
    description:
      'Entre Figma y código. Desarrollo aplicaciones web y soy de los que se detienen a ajustar un píxel, aunque nadie más lo note.',
  },

  defaultImage: {
    url: '/opengraph-image',
    width: 1200,
    height: 630,
    alt: 'Portfolio de Nicolás Garzón, desarrollador full stack.',
    type: 'image/png',
  },
} as const;
