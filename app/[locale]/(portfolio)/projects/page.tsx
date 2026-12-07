import type { Metadata } from 'next';
import { getLocale, getTranslations } from 'next-intl/server';

import { SEO_CONFIG } from '@/config/seo.config';
import { routing } from '@/i18n/routing';
import { getProjectList } from '@/sanity/lib/fetchers/project.fetcher';
import { createPageMetadata } from '@/utils/seo/create-page-metadata';

import { ProjectsView } from './projects-view';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  const [t, metadata, projects] = await Promise.all([
    getTranslations('Projects'),
    getTranslations('Metadata'),
    getProjectList(locale),
  ]);

  const isEnglishComplete = projects.every(
    ({ isEnglishComplete }) => isEnglishComplete,
  );

  return createPageMetadata({
    locale,
    title: t('metadataTitle'),
    description: t('metadataDescription'),
    path: '/projects',
    availableLocales: isEnglishComplete
      ? routing.locales
      : [routing.defaultLocale],
    image: {
      ...SEO_CONFIG.defaultImage,
      alt: metadata('defaultImageAlt'),
    },
  });
}

export default function ProjectsPage() {
  return <ProjectsView />;
}
