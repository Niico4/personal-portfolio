import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';

import { getPathname } from '@/i18n/navigation';
import { createPageMetadata } from '@/utils/seo/create-page-metadata';

import { ServicesView } from './service-view';

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations('Services'),
  ]);

  return createPageMetadata({
    locale,
    title: t('metadataTitle'),
    description: t('metadataDescription'),
    path: '/services',
    image: {
      url: getPathname({
        href: '/services/opengraph-image',
        locale,
      }),
      alt: t('metadataImageAlt'),
      width: 1200,
      height: 630,
      type: 'image/png',
    },
  });
}

export default function ServicesPage() {
  return <ServicesView />;
}
