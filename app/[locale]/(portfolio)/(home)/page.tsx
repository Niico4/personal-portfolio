import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';

import { SEO_CONFIG } from '@/config/seo.config';
import { routing } from '@/i18n/routing';
import { getHomeContent } from '@/lib/get-home-content';
import { createPageMetadata } from '@/utils/seo/create-page-metadata';

import { HomeView } from './home-view';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  const [t, { isEnglishComplete }] = await Promise.all([
    getTranslations('Metadata'),
    getHomeContent(locale),
  ]);

  return createPageMetadata({
    locale,
    title: t('defaultTitle'),
    description: t('defaultDescription'),
    socialTitle: t('socialTitle'),
    socialDescription: t('socialDescription'),
    path: '/',
    absoluteTitle: true,
    availableLocales: isEnglishComplete
      ? routing.locales
      : [routing.defaultLocale],
    image: {
      ...SEO_CONFIG.defaultImage,
      alt: t('defaultImageAlt'),
    },
  });
}

export default function HomePage() {
  return <HomeView />;
}
