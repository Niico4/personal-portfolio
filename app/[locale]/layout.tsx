import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

import { RootShell } from '@/components/layout/root-shell';
import { SEO_CONFIG } from '@/config/seo.config';
import { routing } from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([
    getLocale(),
    getTranslations('Metadata'),
  ]);

  return {
    metadataBase: SEO_CONFIG.siteUrl,

    title: {
      default: t('defaultTitle'),
      template: SEO_CONFIG.titleTemplate,
    },

    description: t('defaultDescription'),
    applicationName: SEO_CONFIG.applicationName,

    authors: [
      {
        name: SEO_CONFIG.author.name,
        url: SEO_CONFIG.siteUrl,
      },
    ],

    creator: SEO_CONFIG.author.name,
    publisher: SEO_CONFIG.author.name,

    robots: SEO_CONFIG.indexingEnabled
      ? undefined
      : {
          index: false,
          follow: false,
        },

    openGraph: {
      type: 'website',
      siteName: SEO_CONFIG.siteName,
      locale: SEO_CONFIG.openGraphLocale[locale],
      title: t('socialTitle'),
      description: t('socialDescription'),
      images: [
        {
          ...SEO_CONFIG.defaultImage,
          alt: t('defaultImageAlt'),
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title: t('socialTitle'),
      description: t('socialDescription'),
      images: [
        {
          url: SEO_CONFIG.defaultImage.url,
          alt: t('defaultImageAlt'),
        },
      ],
    },
  };
}

export default async function LocaleLayout({
  children,
}: {
  children: ReactNode;
}) {
  const locale = await getLocale();

  return (
    <RootShell lang={locale === 'es' ? 'es-CO' : 'en'}>
      <NextIntlClientProvider>{children}</NextIntlClientProvider>
    </RootShell>
  );
}
