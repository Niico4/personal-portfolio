import { getTranslations } from 'next-intl/server';

import { Separator } from '@/components/ui/separator';

import { BackToTopButton } from './back-to-top-button';

export const Footer = async () => {
  const t = await getTranslations('Footer');

  return (
    <footer className="mt-11 space-y-5 pb-6">
      <Separator className="bg-border/50" />

      <div className="space-y-3">
        <p className="text-xs leading-relaxed text-neutral-400">
          {t('designedBy')}
          <br />
          {t('refactor')}
        </p>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="text-xs leading-relaxed">
            <p className="text-neutral-500">{t('again')}</p>

            <p className="font-display font-medium text-neutral-200">
              — nicoo 🐐
            </p>
          </div>

          <BackToTopButton label={t('backToTop')} />
        </div>
      </div>
    </footer>
  );
};
