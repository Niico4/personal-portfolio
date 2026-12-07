import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react';
import { getTranslations } from 'next-intl/server';

import { LoaderGhost } from '@/components/shared/loader-ghost/loader-ghost';
import { Badge } from '@/components/ui/badge';
import { buttonVariants } from '@/components/ui/button';
import { getPathname } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';

interface NotFoundViewProps {
  locale: Locale;
}

export const NotFoundView = async ({ locale }: NotFoundViewProps) => {
  const t = await getTranslations({
    locale,
    namespace: 'NotFound',
  });

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center justify-center px-5 py-16 sm:px-8">
      <div
        aria-hidden="true"
        className="relative mb-8 flex items-center justify-center"
      >
        <span className="font-display text-[clamp(8rem,30vw,16rem)] leading-none font-semibold tracking-tighter text-fg-muted/5 select-none">
          404
        </span>

        <div className="absolute scale-90 sm:scale-110">
          <LoaderGhost />
        </div>
      </div>

      <section className="flex flex-col items-center text-center">
        <Badge variant="outline">{t('badge')}</Badge>

        <h1 className="mt-4 font-display text-3xl font-medium tracking-tight text-fg-strong sm:text-4xl">
          {t('title')}
        </h1>

        <p className="mt-3 max-w-sm text-sm leading-relaxed text-fg-muted sm:text-base">
          {t('description')}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={getPathname({ href: '/', locale })}
            className={buttonVariants({
              variant: 'default',
              radius: 'full',
            })}
          >
            <IconArrowLeft
              aria-hidden="true"
              stroke={1.5}
              className="size-4 button-icon-left"
            />

            {t('backHome')}
          </a>

          <a
            href={getPathname({ href: '/projects', locale })}
            className={buttonVariants({
              variant: 'outline',
              radius: 'full',
            })}
          >
            {t('viewProjects')}

            <IconArrowRight
              aria-hidden="true"
              stroke={1.5}
              className="size-4 button-icon-right"
            />
          </a>
        </div>
      </section>
    </main>
  );
};
