import { getPathname } from '@/i18n/navigation';
import { type Locale, routing } from '@/i18n/routing';

import { getAbsoluteUrl } from './get-absolute-url';

export const getPageAlternates = (path: string, locales: readonly Locale[]) => {
  const entries = locales.map((locale) => ({
    locale,
    url: getAbsoluteUrl(getPathname({ href: path, locale })),
  }));

  const languages = Object.fromEntries(
    entries.map(({ locale, url }) => [locale, url]),
  );

  const defaultUrl = languages[routing.defaultLocale];

  if (defaultUrl) {
    languages['x-default'] = defaultUrl;
  }

  return { entries, languages };
};
