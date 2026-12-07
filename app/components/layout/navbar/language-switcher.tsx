'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Fragment } from 'react';

import { Link, usePathname } from '@/i18n/navigation';
import { routing } from '@/i18n/routing';
import { cn } from '@/lib/utils';

const localeClassName =
  'inline-flex min-h-11 min-w-8 items-center justify-center font-mono text-xs tracking-wide uppercase';

export const LanguageSwitcher = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('Nav');

  return (
    <div className="inline-flex shrink-0 items-center">
      {routing.locales.map((candidate, index) => (
        <Fragment key={candidate}>
          {index > 0 && (
            <span aria-hidden="true" className="text-xs text-fg-muted">
              /
            </span>
          )}

          {candidate === locale ? (
            <span
              lang={candidate}
              aria-current="true"
              className={cn(localeClassName, 'font-medium text-foreground')}
            >
              {candidate}
            </span>
          ) : (
            <Link
              href={pathname}
              locale={candidate}
              aria-label={
                candidate === 'en' ? t('switchToEnglish') : t('switchToSpanish')
              }
              className={cn(
                localeClassName,
                'text-fg-muted hover:text-foreground',
                'focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring',
                'active:text-primary motion-safe:transition-colors motion-safe:duration-150',
              )}
            >
              <span lang={candidate}>{candidate}</span>
            </Link>
          )}
        </Fragment>
      ))}
    </div>
  );
};
