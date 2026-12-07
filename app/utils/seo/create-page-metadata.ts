import type { Metadata } from 'next';

import { SEO_CONFIG } from '@/config/seo.config';
import { getPathname } from '@/i18n/navigation';
import { type Locale, routing } from '@/i18n/routing';

import { getAbsoluteUrl } from './get-absolute-url';
import { getPageAlternates } from './get-page-alternates';

type SeoPath = `/${string}`;

export type SeoImage = {
  url: string;
  alt?: string;
  width?: number;
  height?: number;
  type?: string;
};

type CreatePageMetadataParams = {
  locale: Locale;
  title: string;
  description: string;
  path: SeoPath;
  availableLocales?: readonly Locale[];
  socialTitle?: string;
  socialDescription?: string;
  image?: SeoImage;
  absoluteTitle?: boolean;
  noIndex?: boolean;
  openGraphType?: 'article' | 'website';
};

export const createPageMetadata = ({
  locale,
  title,
  description,
  path,
  availableLocales = routing.locales,
  socialTitle = title,
  socialDescription = description,
  image = SEO_CONFIG.defaultImage,
  absoluteTitle = false,
  noIndex = false,
  openGraphType = 'website',
}: CreatePageMetadataParams): Metadata => {
  const isAvailable = availableLocales.includes(locale);
  const shouldIndex = SEO_CONFIG.indexingEnabled && !noIndex && isAvailable;

  const canonicalUrl = getAbsoluteUrl(getPathname({ href: path, locale }));

  const { languages } = getPageAlternates(path, availableLocales);

  const socialImage = {
    ...image,
    url: getAbsoluteUrl(image.url),
    alt: image.alt ?? title,
  };

  const alternateLocales = availableLocales
    .filter((availableLocale) => availableLocale !== locale)
    .map((availableLocale) => SEO_CONFIG.openGraphLocale[availableLocale]);

  return {
    title: absoluteTitle ? { absolute: title } : title,

    description,

    alternates: {
      canonical: canonicalUrl,
      ...(shouldIndex && { languages }),
    },

    robots: {
      index: shouldIndex,
      follow: shouldIndex,
      googleBot: {
        index: shouldIndex,
        follow: shouldIndex,
        ...(shouldIndex && {
          'max-image-preview': 'large',
          'max-snippet': -1,
          'max-video-preview': -1,
        }),
      },
    },

    openGraph: {
      type: openGraphType,
      locale: SEO_CONFIG.openGraphLocale[locale],
      alternateLocale: alternateLocales,
      siteName: SEO_CONFIG.siteName,
      url: canonicalUrl,
      title: socialTitle,
      description: socialDescription,
      images: [socialImage],
    },

    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: socialDescription,
      images: [
        {
          url: socialImage.url,
          alt: socialImage.alt,
        },
      ],
    },
  };
};
