import type { MetadataRoute } from 'next';

import { routing } from '@/i18n/routing';

import { SEO_CONFIG } from './config/seo.config';
import { getHomeContent } from './lib/get-home-content';
import { getPageAlternates } from './utils/seo/get-page-alternates';

const createEntries = (
  path: string,
  isEnglishComplete: boolean,
): MetadataRoute.Sitemap => {
  const locales = isEnglishComplete ? routing.locales : [routing.defaultLocale];

  const { entries, languages } = getPageAlternates(path, locales);

  return entries.map(({ url }) => ({
    url,
    alternates: { languages },
  }));
};

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  if (!SEO_CONFIG.indexingEnabled) {
    return [];
  }

  const { projects, isEnglishComplete } = await getHomeContent(
    routing.defaultLocale,
  );

  return [
    ...createEntries('/', isEnglishComplete),

    ...createEntries(
      '/projects',
      projects.every(({ isEnglishComplete }) => isEnglishComplete),
    ),

    ...createEntries('/services', true),

    ...projects.flatMap(({ slug, isDetailEnglishComplete }) =>
      createEntries(
        `/projects/${encodeURIComponent(slug)}`,
        isDetailEnglishComplete,
      ),
    ),
  ];
};

export default sitemap;
